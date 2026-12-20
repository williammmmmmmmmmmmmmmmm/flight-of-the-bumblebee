const v=document.querySelector('video'),strip=document.querySelector('.strip'),statusLine=document.getElementById('readout'),en=document.documentElement.lang==='en';
const offset=4.33;
function jump(sec){
 const time=Math.max(0,Math.min(82.8,sec));
 if(v.readyState>=1) v.currentTime=time;
 else v.addEventListener('loadedmetadata',()=>v.currentTime=time,{once:true});
 v.play().catch(()=>{v.controls=true;});
 const r=v.getBoundingClientRect();
 if(r.top<0||r.bottom>innerHeight) v.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
}
const bs=[...strip.children];
bs.forEach((b,i)=>{
 b.addEventListener('click',()=>jump(i+offset));
 b.addEventListener('pointerenter',()=>{statusLine.textContent=b.title});
 b.addEventListener('focus',()=>{statusLine.textContent=b.title});
 b.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();bs[Math.max(0,Math.min(bs.length-1,i+(e.key==='ArrowRight'?1:-1)))].focus()}});
});
document.querySelectorAll('[data-t]').forEach(b=>b.addEventListener('click',()=>jump(+b.dataset.t)));
v.addEventListener('timeupdate',()=>{
 let i=Math.floor(v.currentTime-offset);
 bs.forEach((b,j)=>b.classList.toggle('lit',j===i));
 if(bs[i])statusLine.textContent=bs[i].title;
});
const frame=v.closest('.screen'),launch=frame.querySelector('.start');
launch.hidden=false;v.controls=false;
launch.addEventListener('click',()=>{v.controls=true;v.play().catch(()=>{launch.hidden=true;frame.classList.add('playing')})});
v.addEventListener('play',()=>{launch.hidden=true;v.controls=true;frame.classList.add('playing')});
v.addEventListener('ended',()=>{frame.classList.remove('playing');v.controls=false;launch.hidden=false;v.load()});
