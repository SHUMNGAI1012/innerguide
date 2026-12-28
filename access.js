// Accessibility choices are device-local. No route history or voice input is stored.
const elById = id => document.getElementById(id);
const preferences = {audio:true, large:false,contrast:false,reader:false,vibration:false,rate:'0.95'};
try {
  const saved=JSON.parse(localStorage.getItem('innerguide.access.v4')||'{}');
  for(const key of Object.keys(preferences)) if(typeof saved[key]===typeof preferences[key]) preferences[key]=saved[key];
} catch {}
const optionIds=['large','contrast','reader','vibration'];
function applyPreferences(){
  for(const id of optionIds) elById(id).setAttribute('aria-pressed',String(preferences[id]));
  document.documentElement.classList.toggle('large',preferences.large);
  document.body.classList.toggle('contrast',preferences.contrast);
  elById('rate').value=preferences.rate;
  const quick=elById('reader-direct');
  quick.setAttribute('aria-pressed',String(preferences.reader));
  quick.querySelector('span').textContent=preferences.reader?'On':'Off';
  audioEnabled=preferences.audio && !preferences.reader;
  if(!audioEnabled){ stopSpeech();elById('speech-note').hidden=true; }
  syncAudioButtons();
  try {localStorage.setItem('innerguide.access.v4',JSON.stringify(preferences))}catch{}
}
function audioProblem(){
  if(!audioEnabled) return;
  const note=elById('speech-note');
  note.textContent='App speech unavailable. Directions are shown in text and announced to screen readers.';
  note.hidden=false;
}
function routeSummary(i){
  const route=getActiveRoute(getVenue().cards[i].name);
  return stepCount(route.totalSteps)+' · '+(i===0?(route.rerouted?'Detour · ':'')+getVenue().hazardNoun+' ahead':i===1?'One right turn':'Step-free');
}
function syncRouteCards(){
  const v=getVenue();
  const train='<rect x="5" y="2" width="14" height="17" rx="4"/><path d="M5 12h14M8 16h1m6 0h1M9 19l-3 3m9-3 3 3"/>';
  const building='<path d="M2 21h20M4 17V7l8-4 8 4v10M8 17V9m8 8V9m-4 8V9"/>';
  document.querySelectorAll('.dest-item-btn').forEach((button,i)=>{
    const svg=button.querySelector('.dest-item-icon svg');
    if(!svg.dataset.original) svg.dataset.original=svg.innerHTML;
    const shape=currentVenue==='qeh'||i===2?'normal':'mall';
    if(svg.dataset.shape!==shape){
      svg.innerHTML=shape==='normal'?svg.dataset.original:i===0?train:building;
      svg.dataset.shape=shape;
    }
    const meta=button.querySelector('.description');
    const label=routeSummary(i);
    if(meta.textContent!==label) meta.textContent=label;
    const quick=document.querySelectorAll('.q-steps')[i];
    if(quick.textContent!==label) quick.textContent=label;
  });
}
function showPrefs(open){
  elById('preferences').hidden=!open;
  elById('access-toggle').setAttribute('aria-expanded',String(open));
  if(open) elById('large').focus();
  else elById('access-toggle').focus();
}
window.addEventListener('DOMContentLoaded',()=>{
  const walk=document.querySelector('.walk-option');
  walk.open=matchMedia('(min-width: 941px)').matches;
  walk.addEventListener('toggle',()=>{if(walk.open && inLobby()) request3DRender(true)});
  elById('reader-direct').onclick=()=>elById('reader').click();
  const vib=elById('vibration');
  if(typeof navigator.vibrate!=='function'){
    preferences.vibration=false;
    vib.disabled=true;vib.textContent='Vibration unavailable';
  }
  applyPreferences();
  for(const id of optionIds) elById(id).onclick=()=>{
    preferences[id]=!preferences[id];
    
    
    applyPreferences();
    if(id==='vibration' && preferences[id]) triggerVibrate([70,55,70]);
    if(id==='reader') announcePolite(preferences.reader?'App voice muted. Screen reader announcements remain active.':audioEnabled?'App voice enabled.':'App voice remains off.');
  };
  elById('rate').onchange=e=>{preferences.rate=e.target.value;applyPreferences();speakText('Speech speed selected.');};
  elById('access-toggle').onclick=()=>showPrefs(elById('preferences').hidden);
  elById('close-prefs').onclick=()=>showPrefs(false);
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape' && !elById('preferences').hidden) {event.stopImmediatePropagation();showPrefs(false);}
  },true);
  elById('hear-options').onclick=()=>{
    const v=getVenue();
    const text='Practice only. '+v.fullName+'. '+v.cards.map((c,i)=>c.name+'. '+routeSummary(i)+'.').join(' ');
    if(preferences.reader) {announcePolite(text);return;}
    if(!audioEnabled){preferences.audio=true;applyPreferences();}
    speakText(text);
    announcePolite(text);
  };
  if(new URLSearchParams(location.search).get('view')==='3d') tryCorridor(true);
  else mountCorridor('home');
  new ResizeObserver(()=>{
    if(inLobby()) request3DRender(true);
  }).observe(elById('walk-stage'));
});
