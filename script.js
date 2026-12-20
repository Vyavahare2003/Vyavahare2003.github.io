const menuToggle=document.getElementById('menuToggle');
const nav=document.getElementById('nav');
menuToggle.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

const progress=document.getElementById('progress');
function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%'}
window.addEventListener('scroll',updateProgress,{passive:true});updateProgress();

document.getElementById('year').textContent=new Date().getFullYear();
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const projects={
 code:{type:"MASTER'S DISSERTATION · UNIVERSITY OF BIRMINGHAM · 2026",title:"Offline Polyglot Multi-Agent Code Review Platform",description:"Developed a privacy-conscious, locally hosted code-review platform using Python and FastAPI, with Qwen2.5-Coder and DeepSeek-Coder through Ollama. The platform combines OWASP security auditing, SOLID/OOP design-smell detection, Tree-Sitter syntax analysis for Python, JavaScript and Java, automated patch refactoring, and isolated sandbox validation. The dissertation reported a 100% regression-free pass rate across tested patches, with an average latency of 16.63 seconds.",tags:["Python","FastAPI","Qwen2.5-Coder","DeepSeek-Coder","Ollama","Tree-Sitter","OWASP"]},
 boxing:{type:"AGILE TEAM PROJECT · UNIVERSITY OF BIRMINGHAM · 2026",title:"Boxing Analytics Wearable",description:"Built as part of an Agile team project, this wearable concept uses the Arduino Nano 33 BLE Sense accelerometer and gyroscope with on-device machine learning to detect, count and classify punches (jab, hook and uppercut). A React Native mobile application communicates with the device over Bluetooth Low Energy.",tags:["Arduino Nano 33 BLE Sense","Accelerometer","Gyroscope","On-device ML","React Native","Bluetooth LE"]},
 sensorium:{type:"UNIVERSITY PROJECT · D.Y. PATIL INTERNATIONAL UNIVERSITY · 2024–25",title:"Sensorium Nexus",description:"Designed an environmental monitoring system around Raspberry Pi and sensors to capture live environmental readings. The project included automated control logic and live monitoring to demonstrate an integrated connected-device workflow.",tags:["Raspberry Pi","Sensors","Python","IoT","Live Monitoring"]},
 stock:{type:"RESEARCH INTERNSHIP · FORTUNEE BULLS PVT. LTD. · 2024",title:"Stock Prediction Model",description:"Explored financial time-series forecasting using recurrent neural network architectures including RNN, LSTM and GRU. Work included preparing datasets from Yahoo Finance and employer-provided sources, and applying time-series analysis to support model development.",tags:["Python","RNN","LSTM","GRU","Time-Series Analysis","Data Preparation"]}
};
const modal=document.getElementById('projectModal');
function openProject(key){const p=projects[key];if(!p)return;document.getElementById('modalType').textContent=p.type;document.getElementById('modalTitle').textContent=p.title;document.getElementById('modalDescription').textContent=p.description;document.getElementById('modalTags').innerHTML=p.tags.map(t=>`<span>${t}</span>`).join('');modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
function closeProject(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''}
document.querySelectorAll('[data-open]').forEach(btn=>btn.addEventListener('click',()=>openProject(btn.dataset.open)));
modal.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',closeProject));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeProject()});

// Project category filters
const filterButtons=[...document.querySelectorAll('.filter-button')];
const projectCards=[...document.querySelectorAll('.project-card')];
filterButtons.forEach(button=>button.addEventListener('click',()=>{
  const filter=button.dataset.filter;
  filterButtons.forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));});
  projectCards.forEach(card=>{const categories=(card.dataset.categories||'').split(' ');const show=filter==='all'||categories.includes(filter);card.classList.toggle('is-hidden',!show);});
}));
