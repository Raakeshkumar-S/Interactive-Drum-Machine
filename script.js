const drumPad = document.querySelectorAll('.drum-pad')
const display = document.getElementById('display')

for (const button of drumPad){
  button.addEventListener('click',()=>{
    const audio=button.querySelector('audio')
    playAudio(audio,button)})
}
document.addEventListener('keydown',(e)=>{
  const audio=document.getElementById(e.key.toUpperCase())
  if(audio){
    const button=audio.parentElement
    playAudio(audio,button)
  }
})

function playAudio(audio,button){
  if (audio) {
    audio.currentTime = 0;
    audio.play();
  }
  display.innerText=audio.parentElement.id
  if(button) flashButton(button)
}

const padColors={
  'heater-1':  '#1a0a00',
  'heater-2':  '#1a0e00',
  'heater-3':  '#1a1a00',
  'heater-4':  '#001a08',
  'clap':      '#001a1a',
  'open-HH':   '#000d1a',
  'kick-n-hat':'#0d001a',
  'kick':      '#1a0014',
  'closed-HH': '#1a0008',
}

let bgResetTimer=null

function flashButton(button){
  const color=padColors[button.id]||'#1a1200'

  button.classList.add('active')
  button.style.background=color
  document.body.style.transition='background 0.08s ease'
  document.body.style.background=color

  clearTimeout(bgResetTimer)
  bgResetTimer=setTimeout(()=>{
    button.classList.remove('active')
    button.style.background=''
    document.body.style.transition='background 0.6s ease'
    document.body.style.background='#07070f'
  }, 220)
}

const canvas=document.getElementById('bg-canvas')
const ctx=canvas.getContext('2d')
let W,H,mx=window.innerWidth/2,my=window.innerHeight/2

function resize(){
  W=canvas.width=window.innerWidth
  H=canvas.height=window.innerHeight
}
window.addEventListener('resize',resize)
resize()

window.addEventListener('mousemove',e=>{
  mx=e.clientX
  my=e.clientY
})

function drawBg(){
  ctx.clearRect(0,0,W,H)
  const spotlight=ctx.createRadialGradient(mx,my,0,mx,my,320)
  spotlight.addColorStop(0,'rgba(180,130,40,0.13)')
  spotlight.addColorStop(0.4,'rgba(80,60,160,0.08)')
  spotlight.addColorStop(1,'rgba(0,0,0,0)')
  ctx.fillStyle=spotlight
  ctx.fillRect(0,0,W,H)
  const orb=ctx.createRadialGradient(mx,my,0,mx,my,600)
  orb.addColorStop(0,'rgba(60,40,120,0.07)')
  orb.addColorStop(1,'rgba(0,0,0,0)')
  ctx.fillStyle=orb
  ctx.fillRect(0,0,W,H)
  requestAnimationFrame(drawBg)
}
drawBg()