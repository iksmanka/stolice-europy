'use strict';
function markAnswer(element,ok){
 if(!element)return;
 element.classList.remove('is-correct','is-wrong','correct','wrong');
 element.classList.add(ok?'is-correct':'is-wrong');
 if(element.matches('button')){
  element.querySelector('.verdict-mark')?.remove();
  const badge=document.createElement('small');badge.className='verdict-mark';badge.innerHTML=symbol(ok?'check':'retry')+'<span>'+(ok?'Dobrze':'Spróbuj ponownie')+'</span>';element.append(badge);
 }
}
function paintChoices(){
 document.querySelectorAll('.answer-choice').forEach(b=>{
  if(b.dataset.correct==='true')markAnswer(b,true);
  else if(b===state.selectedButton)markAnswer(b,false);
 });
}
function showFeedback(ok,text,id='feedback'){
 const box=document.getElementById(id);if(!box)return;
 box.className='feedback '+(ok?'feedback-good':'feedback-bad');
 const title=document.createElement('strong');title.className='feedback-title';title.innerHTML=symbol(ok?'check':'retry')+'<span>'+(ok?'Dobrze!':'Spokojnie, spróbuj jeszcze raz')+'</span>';
 const detail=document.createElement('span');detail.textContent=text;
 box.replaceChildren(title,detail);
}
function showNotice(text){const box=document.getElementById('feedback');if(box){box.className='feedback';box.textContent=text}}
let soundOn=true;
try{soundOn=localStorage.getItem('stolice-sound')!=='off'}catch{}
let soundContext=null;
function prepareSound(){
 if(!soundOn)return;
 try{const Audio=window.AudioContext||window.webkitAudioContext;if(Audio){soundContext ||= new Audio();soundContext.resume().catch(()=>{})}}catch{}
}
function playFanfare(){
 if(!soundOn)return;
 prepareSound();if(!soundContext)return;
 const ctx=soundContext;
 // A short original celebratory melody, generated locally with no audio downloads.
 const notes=[[523.25,0,.14],[659.25,.16,.14],[783.99,.32,.14],[1046.5,.50,.4],[783.99,.96,.18],[1046.5,1.18,.6]];
 const base=ctx.currentTime+.04;
 for(const[freq,offset,duration]of notes){const voice=ctx.createOscillator(),volume=ctx.createGain();voice.type='triangle';voice.frequency.value=freq;volume.gain.setValueAtTime(0,base+offset);volume.gain.linearRampToValueAtTime(.12,base+offset+.025);volume.gain.exponentialRampToValueAtTime(.001,base+offset+duration);voice.connect(volume);volume.connect(ctx.destination);voice.start(base+offset);voice.stop(base+offset+duration+.03);voice.onended=()=>{voice.disconnect();volume.disconnect()}}
}
const soundButton=document.createElement('button');soundButton.id='sound-toggle';soundButton.className='sound-toggle';
function updateSound(){soundButton.textContent=soundOn?'♫ Dźwięk: włączony':'♫ Dźwięk: wyłączony';soundButton.setAttribute('aria-pressed',String(soundOn))}
soundButton.onclick=()=>{soundOn=!soundOn;try{localStorage.setItem('stolice-sound',soundOn?'on':'off')}catch{}if(soundOn)prepareSound();else soundContext?.suspend().catch(()=>{});updateSound()};updateSound();document.querySelector('header').append(soundButton);
const startWithFeedback=start;
start=function(mode){document.querySelector('.confetti')?.remove();if(mode==='journey')prepareSound();startWithFeedback(mode)};
function celebrateJourney(){
 const result=document.querySelector('.result');if(!result)return;
 result.classList.add('journey-victory');result.querySelector('h2').textContent='HURRA! Wyprawa ukończona!';result.querySelector('.medal').textContent='🏆';
 const congrats=document.createElement('p');congrats.className='victory-message';congrats.textContent='Wszystkie pola zdobyte. Brawo za wytrwałość!';result.querySelector('h2').after(congrats);
 const replay=document.createElement('button');replay.className='quiet';replay.textContent='♫ Zagraj fanfary';replay.onclick=()=>{if(!soundOn){soundOn=true;try{localStorage.setItem('stolice-sound','on')}catch{}updateSound()}playFanfare()};result.querySelector('.actions').append(replay);
 if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){const confetti=document.createElement('div');confetti.className='confetti';confetti.setAttribute('aria-hidden','true');for(let i=0;i<36;i++){const piece=document.createElement('i');piece.style.cssText=`left:${Math.random()*100}%;--delay:${Math.random()*.8}s;--color:${['#247b48','#ffcf55','#6f63d9','#f391a6','#52b8c7'][i%5]};--turn:${Math.random()*720}deg`;confetti.append(piece)}result.append(confetti);setTimeout(()=>confetti.remove(),4000)}
 playFanfare();
}
