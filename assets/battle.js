/* ALPINE RUSH 친구 대전: 통신만 맡는 파일 (화면은 index.html).
   "친구 대전"을 눌렀을 때만 읽습니다. 서버: 친구 대전 서버.sql, 대전 방 목록 서버.sql 의 battle_* 함수와 비공개 실시간 채널 'battle:<chan>'.
   로그인과 방 정보는 sessionStorage 에 둡니다. 창마다 다른 사람이 되고, 새로고침해도 같은 방으로 돌아옵니다. */
window.BattleNet=(()=>{'use strict';
const KEY='alpinerush.battle',AUTH=KEY+'.auth';
const POLL=6000,       // 방 정보 다시 읽기 (서버에 "아직 있음"도 남김)
  AWAY=5000,            // 상대가 이만큼 안 보이면 끊긴 것으로 표시
  TRACKS=5,TRACK_MS=30000, // 서버 제한: 준비 상태 보내기는 30초에 5번까지
  BACK=[1500,3000,5000,8000,12000];
let sb=null,loading=null,ch=null,chan='',gen=0,tries=0,retryT=0,awayT=0,pollT=0,trackT=0,busyRef=null,again=false,hidAt=0;
const sent=[],subs=[];
const st={room:null,role:'',link:'off',ready:false,peer:false,peerReady:false,col:'red',peerCol:'red'};
const emit=(ev,x)=>{for(const f of subs)try{f(ev,x);}catch(e){console.error(e);}};
const ss=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k);if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v);}catch(e){}return null;};
const other=()=>st.role==='host'?'guest':'host';

/* ---------- 연결 준비 ---------- */
function script(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{s.remove();no(new Error('load '+src));};document.head.append(s);});}
function start(cfg){
  if(sb)return Promise.resolve();
  return loading||(loading=(async()=>{
    if(!window.supabase)await script(cfg.lib);
    // 응답이 없는 요청은 12초 뒤에 그만둡니다
    const slow=(u,o={})=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),12000);if(o.signal)o.signal.addEventListener('abort',()=>c.abort());return fetch(u,{...o,signal:c.signal}).finally(()=>clearTimeout(t));};
    sb=window.supabase.createClient(cfg.url,cfg.key,{global:{fetch:slow},
      auth:{storage:window.sessionStorage,storageKey:AUTH,persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
  })().finally(()=>{loading=null;}));}
const why=e=>{const m=String(e&&e.message||e),c=e&&(e.code||e.status);
  if(c==='PGRST202'||c==='anonymous_provider_disabled')return 'server';
  if(c===429||/rate limit/i.test(m))return 'rate';
  if(c&&c!==0&&!/fetch|network|abort/i.test(m))return 'server';
  return 'net';};
async function login(fresh){
  if(fresh)await sb.auth.signOut({scope:'local'}).catch(()=>{});
  const {data}=await sb.auth.getSession();if(data&&data.session)return;
  const {error}=await sb.auth.signInAnonymously();if(error)throw error;}
// 서버 함수 부르기. 언제나 {ok:true,...} 또는 {ok:false,why}
async function call(fn,args){
  try{
    await login();let q=await sb.rpc(fn,args);
    if(q.error&&(q.status===401||/JWT/i.test(q.error.message)||q.error.message==='login')){await login(true);q=await sb.rpc(fn,args);}
    if(q.error){if(!q.error.code&&q.status)q.error.status=q.status;throw q.error;}
    return q.data||{ok:false,why:'server'};
  }catch(e){return {ok:false,why:why(e)};}}

/* ---------- 방 ---------- */
function adopt(v){
  if(!v||!v.ok)return v;
  if(v.closed){st.last=v;end('closed');return v;} // 닫힌 방의 마지막 결과는 남겨 둡니다
  const old=st.room,fresh=!old||old.id!==v.id;
  if(!fresh&&v.race<old.race)return v; // 늦게 도착한 옛 답
  st.room=v;st.role=v.role;
  if(fresh)ss(KEY,JSON.stringify({id:v.id,course:v.course,wx:v.wx}));
  // 손님이 바뀌었거나 나갔으면 준비를 풉니다
  if(!fresh&&(old.chan!==v.chan||old.guest&&!v.guest)){st.ready=false;}
  // 새 경기가 시작되면 지난 준비 표시는 모두 지웁니다 (다시 하기 때 혼자 출발하지 않게)
  const next=!fresh&&v.race>old.race;if(next){st.ready=st.peerReady=false;if(chan===v.chan){track();look();}}
  if(v.role==='host'&&!v.guest){st.peer=st.peerReady=false;}
  if(chan!==v.chan||!ch)join(v.chan);
  if(!pollT)pollT=setInterval(refresh,POLL);
  emit('room');return v;}
function end(reason){
  const had=!!st.room;drop();clearInterval(pollT);pollT=0;clearTimeout(retryT);clearTimeout(awayT);clearTimeout(trackT);trackT=0;
  st.room=null;st.role='';st.link='off';st.ready=st.peer=st.peerReady=false;chan='';ss(KEY,null);samp.length=0;st.off=null;
  if(had)emit('end',reason);}
async function refresh(){
  if(!st.room)return;if(busyRef){again=true;return busyRef;}
  if(st.role==='guest'&&st.link==='on'&&Date.now()-lastPing>30000)pingBurst();
  const id=st.room.id;
  busyRef=(async()=>{const v=await call('battle_room',{p_id:id});
    if(!st.room||st.room.id!==id)return;
    if(v.ok)adopt(v);else if(v.why==='none')end('gone');})();
  try{await busyRef;}finally{busyRef=null;if(again){again=false;refresh();}}}
async function create(nick,car,course,wx,open){return adopt(await call('battle_make2',{p_gen:7,p_nick:nick,p_car:car,p_course:course,p_wx:wx,p_open:!!open}));}
// 방 목록에서 고른 방으로
async function enter(id,nick,car){return adopt(await call('battle_enter2',{p_gen:7,p_id:id,p_nick:nick,p_car:car}));}
async function joinRoom(code,nick,car){return adopt(await call('battle_join2',{p_gen:7,p_code:code,p_nick:nick,p_car:car}));}
// 새로고침한 뒤 같은 방으로. 방이 없으면 {ok:false,why:'none'}
async function resume(){let o=null;try{o=JSON.parse(ss(KEY)||'null');}catch(e){}if(!o||!o.id)return {ok:false,why:'none'};
  const v=await call('battle_room',{p_id:o.id});if(v.ok&&!v.closed&&(v.gen||6)===7)return adopt(v);if(v.ok||v.why==='none'){ss(KEY,null);return {ok:false,why:'none'};}return v;}
async function setCar(car){if(!st.room)return {ok:false,why:'none'};const v=await call('battle_car',{p_id:st.room.id,p_car:car});if(v.ok){adopt(v);say('room');}else if(v.why==='none')refresh();return v;}
async function leave(){const r=st.room;if(!r)return;
  // 서버에서 먼저 나간 뒤 상대에게 알립니다. 인터넷이 끊겨 있어도 이 창에서는 바로 나갑니다
  const c=ch;st.room=null;ss(KEY,null);clearInterval(pollT);pollT=0;
  await Promise.race([call('battle_leave',{p_id:r.id}),new Promise(k=>setTimeout(k,4000))]);
  if(c&&st.link==='on'){try{await Promise.race([c.send({type:'broadcast',event:'room',payload:{}}),new Promise(k=>setTimeout(k,800))]);}catch(e){}}
  end();}

/* ---------- 실시간 채널 ---------- */
function drop(){gen++;const c=ch;ch=null;if(c)try{sb.removeChannel(c);}catch(e){}}
function link(v){if(st.link!==v){st.link=v;emit('link');}}
async function join(to){
  drop();const g=gen;chan=to;clearTimeout(retryT);link('wait');
  try{await login();await sb.realtime.setAuth();}catch(e){if(g===gen)retry();return;}
  if(g!==gen||!st.room)return;
  const c=sb.channel('battle:'+to,{config:{private:true,broadcast:{self:false,ack:false},presence:{key:st.role}}});ch=c;
  c.on('presence',{event:'sync'},()=>{if(g===gen)look();});
  c.on('broadcast',{event:'room'},()=>{if(g===gen)refresh();});
  // the message body is in .payload (the envelope also carries type and event)
  c.on('broadcast',{event:'ping'},m=>{if(g===gen)say('pong',{t0:m.payload.t0,t1:Date.now()});});
  c.on('broadcast',{event:'pong'},m=>{if(g===gen)clock(m.payload);});
  c.on('broadcast',{event:'pos'},m=>{if(g===gen)emit('pos',{...m.payload,t:performance.now()});});
  c.on('broadcast',{event:'go'},m=>{if(g===gen){emit('go',m.payload);refresh();}});
  c.subscribe(s=>{if(g!==gen)return;
    if(s==='SUBSCRIBED'){tries=0;clearTimeout(retryT);retryT=0;link('on');track(true);if(st.role==='guest')pingBurst();}
    else{link('wait');peerGone();retry();}});}
// 접속이 안 되면 채널을 새로 만들어 다시 접속합니다 (끊김, 막 켜진 서버)
function retry(){if(!st.room)return;clearTimeout(retryT);retryT=setTimeout(()=>{retryT=0;if(st.room&&st.link!=='on')join(st.room.chan);},BACK[Math.min(tries++,BACK.length-1)]);}
function say(event,payload={}){if(ch&&st.link==='on')ch.send({type:'broadcast',event,payload});}
// 내 준비 상태 알리기. 제한을 넘으면 잠시 뒤 마지막 상태만 보냅니다
function track(){
  if(!ch||st.link!=='on')return;clearTimeout(trackT);trackT=0;const now=Date.now();while(sent.length&&now-sent[0]>TRACK_MS)sent.shift();
  if(sent.length>=TRACKS){trackT=setTimeout(track,sent[0]+TRACK_MS-now+50);return;}
  sent.push(now);ch.track({ready:st.ready,col:st.col,race:st.room?st.room.race:0,at:now}).catch(()=>{});}
function look(){
  const L=ch?(ch.presenceState()[other()]||[]):[];
  if(!L.length){peerGone();return;}
  clearTimeout(awayT);awayT=0;const p=L.reduce((a,b)=>b.at>a.at?b:a),was=st.peer;
  st.peer=true;st.peerCol=/^[a-z]{3,10}$/.test(p.col||'')?p.col:'red';st.peerReady=!!p.ready&&p.race===(st.room?st.room.race:0);
  if(!was){refresh();if(st.role==='guest')pingBurst();}emit('peer');}
function peerGone(){if(!st.peer&&!st.peerReady)return;
  if(st.peerReady){st.peerReady=false;emit('peer');}
  if(!awayT)awayT=setTimeout(()=>{awayT=0;st.peer=false;emit('peer');},AWAY);}
// 기본 차량(다온)의 색. 준비 상태와 함께 상대에게 보냅니다
function setCol(c){if(st.col===c)return;st.col=c;track();}
function setReady(on){if(!st.room||!st.room.guest&&on)return;st.ready=!!on;track();emit('peer');}

/* ---------- 시간 맞추기 (손님이 방장 시계와 차이를 잽니다. 신호가 오간 시간의 절반을 빼서 계산) ---------- */
const samp=[];let lastPing=0;
function clock(p){const t2=Date.now(),rtt=t2-p.t0;if(!(rtt>=0&&rtt<2000))return;
  samp.push({rtt,off:p.t1-(p.t0+t2)/2});if(samp.length>40)samp.shift();
  st.off=samp.reduce((a,b)=>b.rtt<a.rtt?b:a).off;st.rtt=Math.min(...samp.map(s=>s.rtt));}
function pingBurst(){lastPing=Date.now();for(let i=0;i<12;i++)setTimeout(()=>{if(st.room&&st.link==='on')say('ping',{t0:Date.now()});},i*250);}
// 방장이 경기를 시작합니다. 서버에 새 경기 번호를 적고, 두 사람이 같은 시각에 출발하도록 시각을 보냅니다
async function begin(){const R=st.room;if(!R)return{ok:false,why:'none'};const v=await call('battle_start',{p_id:R.id,p_race:R.race+1});if(v.ok)adopt(v);return v;}
function go(race,at,wait){say('go',{race,at,wait});}
// 내 완주 기록 보내기 (경기마다 한 번). 승패는 서버가 두 기록을 보고 정하므로 두 화면이 같습니다
async function finish(race,ms){const R=st.room;if(!R)return{ok:false,why:'none'};
  const v=await call('battle_finish',{p_id:R.id,p_race:race,p_ms:ms});if(v.ok){adopt(v);say('room');}return v;}
// 결과를 기다리는 동안: 친구가 10초 넘게 소식이 없으면 서버가 나간 것으로 정합니다
async function gone(race){const R=st.room;if(!R)return{ok:false,why:'none'};
  const v=await call('battle_gone',{p_id:R.id,p_race:race});if(v.ok){adopt(v);say('room');}return v;}
// 이번 경기만 포기 (새로고침 등으로 이어 달릴 수 없을 때)
async function giveup(race){const R=st.room;if(!R)return{ok:false,why:'none'};
  const v=await call('battle_giveup',{p_id:R.id,p_race:race});if(v.ok){adopt(v);say('room');}return v;}
function pos(p){say('pos',p);}

// 다른 앱에 다녀오면 (코드를 메신저로 보낼 때) 접속이 끊겨 있을 수 있어 새로 접속합니다
document.addEventListener('visibilitychange',()=>{if(document.hidden){hidAt=Date.now();return;}
  if(!st.room)return;refresh();if(st.link!=='on'||Date.now()-hidAt>20000){tries=0;join(st.room.chan);}});
addEventListener('online',()=>{if(st.room&&st.link!=='on'){tries=0;join(st.room.chan);refresh();}});
return {st,start,create,enter,join:joinRoom,resume,setCar,setCol,setReady,leave,refresh,begin,go,pos,finish,gone,giveup,on:f=>subs.push(f)};
})();
