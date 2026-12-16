const el=id=>document.getElementById(id)
let sent,held=false,mode=false,last='',motion,trial=false
function say(a,b){el('prompt').textContent=a;el('note').textContent=b}
function status(value,send){
 sent=send
 el('controls').hidden=!send
 el('retry').hidden=!!send||value==='invalid'
 el('state').textContent=send?'● 舞台已连接':'未连接'
 if(send)say('点名试音','轻点一次，再到电脑上开始演出')
 else {
  motion?.abort()
  say('请重新扫码',value==='invalid'?'打开电脑游戏，选择手机扫码':'请在电脑刷新二维码，检查网络后重新扫码')
 }
}
function emit(l){
 if(!sent)return
 held=l==='H'
 el('face').classList.toggle('up',held)
 el('hold').classList.toggle('down',held)
 sent(l)
 el('state').textContent='● 已发送 · '+({H:'渐强',X:'收声',C:'点名',L:'恢复力度'})[l]
 if(!trial&&l==='C')say('看电脑舞台','等待试音确认')
}
function update(raw){
 let d
 try{d=JSON.parse(raw)}catch{return}
 if(d.type!=='cue')return
 trial=true;last=d
 const tap=mode?'向下轻顿':'轻点下方点名'
 const txt={C:[d.name+'进场',tap],H:[d.window==='hold'?'保持渐强':'开始渐强',mode?'抬腕保持':'按住渐强键'],X:[d.window==='prepare'?'准备齐收':'现在齐收',mode?'向侧面轻挥':'点全体收声'],W:[d.name||'看舞台','跟随电脑上的节拍提示']}
 say(...(txt[d.action]||txt.W))
}
el('tap').onclick=()=>emit('C')
el('cut').onclick=()=>emit('X')
el('hold').onpointerdown=e=>{el('hold').setPointerCapture(e.pointerId);emit('H')}
el('hold').onlostpointercapture=()=>{if(held)emit('L')}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&held)emit('L')})
function touch(msg){
 motion?.abort();mode=false
 if(held)emit('L')
 el('mode').textContent='切换到体感指挥'
 el('touch').hidden=false;el('info').textContent=msg
 if(last)update(JSON.stringify(last));else say('点名试音','轻点一次，再到电脑上开始演出')
}
el('mode').onclick=async()=>{
 if(mode)return touch('已切换触控')
 try{
  if(!window.DeviceMotionEvent)throw Error()
  if(DeviceMotionEvent.requestPermission&&await DeviceMotionEvent.requestPermission()!=='granted')throw Error()
 }catch{return touch('没有动作权限，仍可触控指挥')}
 if(!sent)return
 motion=new AbortController();mode=true
 if(held)emit('L')
 el('touch').hidden=true;el('mode').textContent='切换到触控指挥'
 say('握稳手机','保持静止完成校准')
 el('info').textContent='下顿点名 · 抬腕渐强 · 横挥齐收'
 const current=motion
 let calibrated=false,locked=0,gravity,still=0,tilt=0
 setTimeout(()=>{if(motion===current&&mode&&!calibrated)touch('未能校准，已恢复触控')},5500)
 window.addEventListener('devicemotion',e=>{
  const a=e.accelerationIncludingGravity
  if(!a||a.x==null)return
  const v=[a.x,a.y,a.z],norm=x=>Math.hypot(...x),t=performance.now()
  if(!gravity)gravity=v
  const delta=v.map((x,i)=>x-gravity[i])
  const unit=gravity.map(x=>x/(norm(gravity)||1))
  const dot=(x,y)=>x.reduce((n,m,i)=>n+m*y[i],0)
  const down=dot(delta,unit),side=Math.sqrt(Math.max(0,norm(delta)**2-down**2))
  gravity=gravity.map((x,i)=>x+.08*delta[i])
  if(!calibrated){
   if(norm(delta)>1.8||norm(v)<7)still=0
   else if(!still)still=t
   else if(t-still>600){calibrated=unit;say('向下轻顿','看电脑确认试音')}
   return
  }
  if(t<locked)return
  if(side>11&&side>down*1.25){emit('X');locked=t+600}
  else if(down>6.9&&side<8.5){emit('C');locked=t+400}
  else if(!held&&dot(unit,calibrated)<.88){if(!tilt)tilt=t;else if(t-tilt>160)emit('H')}
  else {tilt=0;if(held&&dot(unit,calibrated)>.96)emit('L')}
 },{signal:motion.signal})
}
window.ChoirLink.phone(status,update)
