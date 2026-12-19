'use strict';
const DATA=[
['Polska','Warszawa',1,'Wars i Sawa budują zamek na polu.'],
['Niemcy','Berlin',1,'Niemy miś macha berłem z liny.'],
['Czechy','Praga',1,'Czech przeskakuje przez próg.'],
['Słowacja','Bratysława',1,'Dwaj bracia zdobywają sławę.'],
['Litwa','Wilno',1,'Wilk z liter mówi: „No!”.'],
['Ukraina','Kijów',1,'W krainie wyrasta las kolorowych kijów.'],
['Białoruś','Mińsk',2,'Biały miś robi śmieszne miny.'],
['Rosja','Moskwa',2,'Most, a na nim kaczka wołająca „kwa”.'],
['Łotwa','Ryga',2,'Łotr łowi rybę wielką jak garaż.'],
['Estonia','Tallinn',2,'Estera ustawia talerze w linię.'],
['Finlandia','Helsinki',2,'Biegacz na finiszu puszcza balony z helem.'],
['Szwecja','Sztokholm',2,'Sweter zjeżdża po stoku do holu.'],
['Norwegia','Oslo',3,'W norze mieszka osioł.'],
['Dania','Kopenhaga',3,'Na danie dostajesz kopę klocków. Haga buduje z nich wieżę.'],
['Islandia','Reykjavík',3,'Na Islandii rekin wkłada wikingowi lodową czapkę.'],
['Wielka Brytania','Londyn',3,'Wielki brytyjski lew ląduje na dyni.'],
['Irlandia','Dublin',3,'W Irlandii dubler aktora robi podwójny skok na linie.'],
['Holandia','Amsterdam',3,'W holu chomik Amster buduje tamę.'],
['Belgia','Bruksela',4,'Belka zamienia się w wielką brukselkę i zaczyna się turlać.'],
['Luksemburg','Luksemburg',4,'Luksusowy zamek ma dwa identyczne szyldy: nazwa państwa i jego stolicy jest taka sama.'],
['Francja','Paryż',4,'Franek gotuje zupę: para unosi ryż.'],
['Szwajcaria','Berno',4,'Szwajcarski zegarek nosi pies bernardyn.'],
['Austria','Wiedeń',4,'W Austrii sowa mówi: „Wiem, jaki dziś dzień!”.'],
['Liechtenstein','Vaduz',4,'Na zamku Liechtenstein stoi waga duszka.'],
['Hiszpania','Madryt',5,'Hiszpański tancerz ma rytm!'],
['Portugalia','Lizbona',5,'W porcie galeria sprzedaje lizaka za bon.'],
['Andora','Andora',5,'Andora patrzy w lustro i widzi swoją nazwę po raz drugi.'],
['Włochy','Rzym',5,'Włochatego kota budzi olbrzymi rzymski budzik.'],
['Watykan','Watykan',5,'W Watykanie dwie watowe chmurki mają ten sam napis: kraj i stolica.'],
['San Marino','San Marino',5,'Sanki Marina jadą między dwoma takimi samymi szyldami: kraj i stolica.'],
['Monako','Monako',5,'Mona i kot trzymają dwa takie same szyldy: kraj i stolica.'],
['Malta','Valletta',6,'Malarz na Malcie maluje walizkę dla Lety.'],
['Grecja','Ateny',6,'Grecka bogini Atena pokazuje swoje miasto.'],
['Cypr','Nikozja',6,'Na cyprysie siedzi Niko z kozą.'],
['Bułgaria','Sofia',6,'Bułka w okularach czyta bajkę o dziewczynce Sofii.'],
['Rumunia','Bukareszt',6,'Rumiany miś zamyka buk w areszcie.'],
['Węgry','Budapeszt',6,'Węgier buduje budę dla psa Peszta.'],
['Słowenia','Lublana',7,'Słowik woła: „Lubię Lanę!”.'],
['Chorwacja','Zagrzeb',7,'Chory smok prosi, żeby zagrzebać go w kocu.'],
['Bośnia i Hercegowina','Sarajewo',7,'Bośnia i Hercegowina zapraszają Sarę i Ewę do miasta.'],
['Serbia','Belgrad',7,'Ser spada na belkę jak grad.'],
['Czarnogóra','Podgorica',7,'Pod czarną górą stoi dom. Szukaj go pod górą!'],
['Albania','Tirana',8,'Alba, bajkowa owca, jedzie tirem Any.'],
['Macedonia Północna','Skopje',8,'Na północy Macedonii piłkarz skopuje piłkę w chmury.'],
['Kosowo','Prisztina',8,'Kos przywozi prezent Tinie.'],
['Mołdawia','Kiszyniów',8,'W Mołdawii miś kisi ogórki.'],
['Turcja','Ankara',9,'W Turcji Anka prowadzi karawanę wielbłądów.'],
["Gruzja","Tbilisi",9,"Na stercie gruzu stoi tablica: „Tu Były LISY”."],
["Armenia","Erywań",9,"Armia zabawek wchodzi na dywan nowej ery."],
["Azerbejdżan","Baku",9,"Azerbejdżański samochód ma w baku kolorowe kulki."],
['Kazachstan','Astana',9,'As z talii kart rozbija namiot i woła: „Tu stanę!”.']
];
const modes=[['memory','▦','Memory','Odkrywaj karty i łącz państwa z ich stolicami.','#e5eecb'],['quiz','✦','Wybierz stolicę','Wybierz poprawną stolicę i ruszaj dalej.','#fce7b9'],['write','✎','Wpisz z pamięci','Przypomnij sobie stolicę i samodzielnie ją zapisz.','#e2e9ff'],['clue','☁','Tajemnicze skojarzenia','Rozszyfruj zabawną wskazówkę z kartki nauki.','#eee2fa']];
const app=document.getElementById('app');let selectedLessons=new Set(),state=null,timer=null;let best={};try{best=JSON.parse(localStorage.getItem('stolice-best')||'{}')}catch{}if(!best||typeof best!=='object')best={};
const shuffle=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const pool=()=>DATA.filter(d=>!selectedLessons.size||selectedLessons.has(d[2]));
const lessonIds=()=>[...selectedLessons].sort((a,b)=>a-b);
const scopeLabel=()=>!selectedLessons.size?'Wszystkie lekcje':(selectedLessons.size===1?'Lekcja ':'Lekcje ')+lessonIds().join(', ');
function goTop(){document.activeElement?.blur();window.scrollTo({top:0,left:0,behavior:'instant'});requestAnimationFrame(()=>window.scrollTo({top:0,left:0,behavior:'instant'}))}
function symbol(kind){const paths={check:'<path d="m6 12 4 4 8-8"/>',retry:'<path d="M5 10a7 7 0 1 1 1 8M5 5v5h5"/>',menu:'<rect x="4" y="4" width="6" height="6" rx="2"/><rect x="14" y="4" width="6" height="6" rx="2"/><rect x="4" y="14" width="6" height="6" rx="2"/><rect x="14" y="14" width="6" height="6" rx="2"/>'};return '<svg class="ui-symbol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[kind]+'</svg>'}

function gameIcon(id){const art={memory:'<rect x="3" y="5" width="8" height="14" rx="2"/><rect x="13" y="5" width="8" height="14" rx="2"/>',quiz:'<circle cx="12" cy="12" r="9"/><path d="m7 12 3 3 7-7"/>',write:'<path d="m5 16-1 4 4-1L20 7l-3-3ZM14 7l3 3"/>',clue:'<path d="M7 18a5 5 0 1 1 0-10 6 6 0 0 1 11-1 5 5 0 0 1 0 11Z"/>',cipher:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',scramble:'<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="8" y="13" width="8" height="8" rx="2"/>',detective:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',logic:'<circle cx="6" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><path d="M6 7v7a5 5 0 0 0 5 5h5M11 5h7v8"/>',search:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>',domino:'<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M5 12h14M9 6h.1M15 18h.1M9 18h.1M15 6h.1"/>',vanish:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',journey:'<path d="M5 21V3m0 1c6-4 8 4 14 0v10c-6 4-8-4-14 0"/>'};if(id==='mapcountry'||id==='mapcapital'||id==='mapoutline'||id==='capitalsfull')return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2Z M9 3v16 M15 5v16"/></svg>';return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+art[id]+'</svg>'}
function toggleLesson(id){if(id===0)selectedLessons.clear();else if(selectedLessons.has(id))selectedLessons.delete(id);else selectedLessons.add(id);if(selectedLessons.size===9)selectedLessons.clear();home(false)}

const normalize=s=>s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').replace(/\s+/g,' ');
function home(resetScroll=true){setWritingLayout(false);clearTimeout(timer);state=null;app.innerHTML=`<section class="hero"><div><div class="eyebrow">Twój trening pamięci</div><h1>Mała gra.<br>Wielka Europa.</h1><p>Wybierz zabawę i ruszaj po stolice! 9 lekcji, 51 par i 16 sposobów na naukę. Wybierz jedną lub kilka lekcji, a potem grę. W całym materiale losujemy krótkie rundy — za każdym razem możesz trafić na inne stolice.</p></div><div class="badge"><strong>51</strong><span>STOLIC DO ODKRYCIA</span></div></section><section class="lesson-picker"><h2>Co dziś ćwiczymy?</h2><p>Dotknij kilku lekcji, aby je połączyć. Ponowne dotknięcie odznacza lekcję.</p><nav class="filters" aria-label="Zakres nauki">${[[0,'Wszystkie lekcje · 51 par'],...Array.from({length:9},(_,i)=>[i+1,'Lekcja '+(i+1)+' · '+DATA.filter(d=>d[2]===i+1).length+' par'])].map(([id,t])=>`<button class="${(id===0?!selectedLessons.size:selectedLessons.has(id))?'active':''}" data-filter="${id}" aria-pressed="${(id===0?!selectedLessons.size:selectedLessons.has(id))}">${(id===0?!selectedLessons.size:selectedLessons.has(id))?symbol('check'):'<span class="selection-space" aria-hidden="true"></span>'}${t}</button>`).join('')}</nav><p class="scope-summary" role="status">${scopeLabel()} · ${pool().length} par do ćwiczeń</p></section><section class="games">${modes.map(([id,icon,name,desc,tone])=>`<article class="game"><span aria-hidden="true" class="icon" style="--tone:${tone}">${gameIcon(id)}</span><h2>${name}</h2><p>${desc}</p><button data-mode="${id}">Zagraj</button><div class="sub">${record(id)}</div></article>`).join('')}</section><details class="study"><summary>Przypomnij sobie państwa i stolice</summary><div class="pairs">${pool().map(d=>`<p>${d[0]}<br><strong>${d[1]}</strong><span class="study-clue">${d[3]}</span></p>`).join('')}</div><p class="sub">Zakres: 47 państw z Twojej listy podręcznikowej oraz Cypr — razem 51 par. Kosowo jest częściowo uznawane. Skojarzenia są wymyślonymi podpowiedziami, nie faktami o krajach.</p><p class="sub">Najpierw przeczytaj pary, potem zamknij tę ściągę i zagraj.</p></details>`;app.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{toggleLesson(+b.dataset.filter)});app.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>start(b.dataset.mode));if(resetScroll)goTop()}
const scoreKey=mode=>mode+'-'+(selectedLessons.size?lessonIds().join('+'):'0-51');
function record(mode){let n=best[scoreKey(mode)];return n===undefined?'Bez pośpiechu — liczy się ćwiczenie.':mode==='memory'?`Najlepszy wynik: ${n} prób`:`Najlepszy wynik: ${n}/${Math.min(12,pool().length)}`}
function start(mode){clearTimeout(timer);state={mode,items:shuffle(pool()).slice(0,12),index:0,score:0,mistakes:[],answered:false,moves:0,found:0,open:[],locked:false};if(mode==='memory')state.cards=shuffle(state.items.flatMap(d=>[{text:d[0],pair:d[0],type:'Państwo'},{text:d[1],pair:d[0],type:'Stolica'}])).map(c=>({...c,matched:false}));render()}
function shell(content){app.innerHTML=`<div class="toolbar"><button class="menu-button" id="home">${symbol('menu')}<span>Powrót do menu</span></button><span class="pill">${scopeLabel()} · ${pool().length} par</span></div><section class="panel">${content}</section>`;document.getElementById('home').onclick=()=>home();goTop()}
function render(){setWritingLayout(state.mode==='write');let s=state,m=modes.find(m=>m[0]===s.mode);if(s.mode==='memory'){renderMemory();return}let d=s.items[s.index];shell(`<div class="eyebrow">${m[2]}</div><div class="progress"><i style="width:${s.index/s.items.length*100}%"></i></div><div class="toolbar"><span>Pytanie ${s.index+1} z ${s.items.length}</span><strong id="score">Punkty: ${s.score}</strong></div>${s.mode==='clue'?`<div class="clue">${d[3]}</div><h2 class="question">Jaka stolica kryje się w skojarzeniu?</h2>`:`<p class="question-intro" style="text-align:center">Jak nazywa się stolica tego państwa?</p><h2 class="question">${d[0]}</h2>`}${s.mode==='write'?'<form class="entry" id="entry"><input id="answer" aria-label="Nazwa stolicy" placeholder="Wpisz stolicę…" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="done" required><button class="primary" type="submit">Sprawdź</button></form><p class="sub">Możesz pisać bez polskich znaków.</p>':'<div class="options" id="options"></div>'}<div class="feedback" id="feedback" aria-live="polite"></div><button id="next" class="primary next" hidden>${s.index+1===s.items.length?'Zobacz wynik':'Następne pytanie'}</button>`);if(s.mode==='write'){document.getElementById('entry').onsubmit=e=>{e.preventDefault();let value=document.getElementById('answer').value;if(value.trim())answer(value)};focusAnswer()}else{let options=shuffle([d[1],...shuffle(pool().filter(x=>x!==d)).slice(0,3).map(x=>x[1])]);document.getElementById('options').innerHTML=options.map(o=>`<button class="option">${o}</button>`).join('');document.querySelectorAll('.option').forEach(b=>b.onclick=()=>answer(b.textContent))}document.getElementById('next').onclick=()=>{if(++s.index>=s.items.length)finish();else{s.answered=false;render()}}}
function answer(value){let s=state;if(!s||s.answered)return;s.answered=true;let d=s.items[s.index],ok=normalize(value)===normalize(d[1]);if(ok)s.score++;else s.mistakes.push(d);document.getElementById('score').textContent='Punkty: '+s.score;document.querySelectorAll('.option').forEach(b=>{b.disabled=true;if(b.textContent===d[1])markAnswer(b,true);else if(b.textContent===value)markAnswer(b,false)});document.querySelectorAll('#entry input,#entry button').forEach(e=>e.disabled=true);const input=document.getElementById('answer');if(input)markAnswer(input,ok);showFeedback(ok,d[0]+' — '+d[1]+'.');let n=document.getElementById('next');n.hidden=false;n.focus({preventScroll:true})}
function renderMemory(){let s=state;shell(`<div class="eyebrow">Memory</div><h2>Znajdź podróżujące pary</h2><p>Odkryj państwo i jego stolicę. Trafiona para zostaje odsłonięta.</p><div class="toolbar"><span id="memscore">Pary: ${s.found}/${s.items.length}</span><strong id="moves">Próby: ${s.moves}</strong></div><div class="memory">${s.cards.map((c,i)=>`<button class="card hidden" data-card="${i}" aria-label="Zakryta karta ${i+1}">✦</button>`).join('')}</div><div class="feedback" id="feedback" aria-live="polite">Odkryj pierwszą kartę.</div>`);document.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>flip(+b.dataset.card))}
function updateCard(i){let c=state.cards[i],b=app.querySelector(`[data-card="${i}"]`),visible=c.matched||state.open.includes(i);b.replaceChildren();if(visible){const label=document.createElement('small');label.textContent=c.type;const name=document.createElement('span');name.textContent=c.text;b.append(label,name)}else b.textContent='✦';b.className='card '+(c.matched?'matched':visible?'revealed':'hidden');b.setAttribute('aria-label',visible?c.type+': '+c.text:'Zakryta karta '+(i+1));b.disabled=c.matched||state.open.includes(i)}
function flip(i){let s=state;if(!s||s.locked||s.cards[i].matched||s.open.includes(i))return;s.open.push(i);updateCard(i);if(s.open.length<2)return;s.moves++;document.getElementById('moves').textContent='Próby: '+s.moves;let[a,b]=s.open,match=s.cards[a].pair===s.cards[b].pair;s.locked=true;if(match){s.cards[a].matched=s.cards[b].matched=true;s.found++;document.getElementById('memscore').textContent=`Pary: ${s.found}/${s.items.length}`;showFeedback(true,'Pasują! '+DATA.find(d=>d[0]===s.cards[a].pair).slice(0,2).join(' — '));s.open=[];updateCard(a);updateCard(b);s.locked=false;if(s.found===s.items.length)timer=setTimeout(finish,900)}else{[a,b].forEach(i=>markAnswer(app.querySelector(`[data-card="${i}"]`),false));showFeedback(false,'Te karty nie tworzą pary. Zapamiętaj ich położenie.');timer=setTimeout(()=>{if(state!==s)return;s.open=[];s.locked=false;updateCard(a);updateCard(b)},1400)}}
function finish(){setWritingLayout(false);let s=state,key=scoreKey(s.mode),n=s.mode==='memory'?s.moves:s.score;if(best[key]===undefined||(s.mode==='memory'?n<best[key]:n>best[key])){best[key]=n;try{localStorage.setItem('stolice-best',JSON.stringify(best))}catch{}}shell(`<div class="result"><div class="medal" aria-hidden="true">✦</div><div class="eyebrow">Runda ukończona</div><h1>${s.mode==='memory'?'Wszystkie pary odnalezione!':s.score===s.items.length?'Znasz je wszystkie!':'Kolejny krok za Tobą!'}</h1><p>${s.mode==='memory'?`${s.found} par w ${s.moves} próbach.`:`Twój wynik: <strong>${s.score} / ${s.items.length}</strong>`}</p>${s.mistakes.length?`<div class="review"><strong>Te pary warto powtórzyć:</strong>${s.mistakes.map(d=>`<p>${d[0]} — <strong>${d[1]}</strong></p>`).join('')}</div>`:'<p>Wróć jutro na krótką powtórkę!</p>'}<div class="actions"><button class="primary" id="again">Zagraj ponownie</button><button class="quiet" id="choose">Wybierz inną grę</button></div></div>`);document.getElementById('again').onclick=()=>start(s.mode);document.getElementById('choose').onclick=home}

// Keep the country and answer above the on-screen keyboard, including iOS Safari.
let answerFrame = 0;
function setWritingLayout(active) {
  document.body.classList.toggle('writing-mode', active);
  document.body.classList.remove('answer-focused');
}
function keepAnswerVisible() {
  cancelAnimationFrame(answerFrame);
  answerFrame = requestAnimationFrame(() => {
    const input = document.getElementById('answer');
    if (!input || input.disabled || document.activeElement !== input ||
        !window.matchMedia('(max-width: 650px), (pointer: coarse)').matches) return;
    const viewport = window.visualViewport;
    const top = (viewport ? viewport.offsetTop : 0) + 12;
    const bottom = top + (viewport ? viewport.height : window.innerHeight) - 24;
    const question = app.querySelector('.question').getBoundingClientRect();
    const entry = document.getElementById('entry').getBoundingClientRect();
    // On very short screens prioritize the field itself; normal portrait shows both.
    const field = input.getBoundingClientRect();
    const start = entry.bottom - question.top <= bottom - top ? question.top : field.top;
    const end = entry.bottom - start <= bottom - top ? entry.bottom : field.bottom;
    const delta = start < top ? start - top : end > bottom ? end - bottom : 0;
    if (Math.abs(delta) > 1) window.scrollBy({top: delta, behavior: 'instant'});
  });
}
function focusAnswer() {
  const input = document.getElementById('answer');
  input.addEventListener('focus', () => {
    document.body.classList.add('answer-focused');
    keepAnswerVisible();
  });
  input.addEventListener('blur', () => document.body.classList.remove('answer-focused'));
  // The child taps the field when ready, so opening a game starts at the top.

}
window.visualViewport?.addEventListener('resize', keepAnswerVisible);
window.addEventListener('resize', keepAnswerVisible);

document.getElementById('brand').onclick=e=>{e.preventDefault();home()};home();
