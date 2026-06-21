const scenes={
 farm:{title:'Farm',emoji:'🐄',img:'assets/scenes/farm.png',words:[
  ['cow','วัว','🐄',14,44],['horse','ม้า','🐴',37,35],['barn','ยุ้งฉาง','🏠',57,41],['tractor','รถแทรกเตอร์','🚜',75,49],['apple tree','ต้นแอปเปิล','🌳',92,40],['sheep','แกะ','🐑',10,63],['dog','สุนัข','🐶',32,63],['cat','แมว','🐱',45,64],['pig','หมู','🐷',88,64],['duck','เป็ด','🦆',9,82],['milk','นม','🥛',37,89],['carrot','แครอท','🥕',52,91],['rooster','ไก่ตัวผู้','🐓',64,86],['chick','ลูกเจี๊ยบ','🐥',75,91],['dog house','บ้านสุนัข','🏚️',91,87]]},
 sea:{title:'Sea',emoji:'🌊',img:'assets/scenes/sea.png',words:[
  ['dolphin','โลมา','🐬',11,35],['seagull','นกนางนวล','🕊️',32,32],['boat','เรือ','⛵',56,36],['sun','พระอาทิตย์','☀️',82,18],['lighthouse','ประภาคาร','🗼',87,34],['fish','ปลา','🐠',13,52],['clown fish','ปลาการ์ตูน','🐟',40,56],['whale','วาฬ','🐋',73,55],['coral','ปะการัง','🪸',92,63],['crab','ปู','🦀',12,72],['shell','เปลือกหอย','🐚',34,72],['starfish','ปลาดาว','⭐',49,72],['seahorse','ม้าน้ำ','🐴',64,73],['turtle','เต่า','🐢',79,69],['island','เกาะ','🏝️',88,32]]},
 forest:{title:'Forest',emoji:'🌳',img:'assets/scenes/forest.png',words:[
  ['owl','นกฮูก','🦉',12,28],['monkey','ลิง','🐒',24,33],['bear','หมี','🐻',62,44],['sun','พระอาทิตย์','☀️',84,19],['squirrel','กระรอก','🐿️',87,31],['deer','กวาง','🦌',17,54],['flower','ดอกไม้','🌸',34,59],['rabbit','กระต่าย','🐰',80,58],['fox','สุนัขจิ้งจอก','🦊',90,74],['river','แม่น้ำ','🏞️',10,73],['rock','ก้อนหิน','🪨',36,73],['mushroom','เห็ด','🍄',53,66],['butterfly','ผีเสื้อ','🦋',68,74],['leaf','ใบไม้','🍃',90,42],['tree','ต้นไม้','🌲',91,52]]},
 sky:{title:'Sky',emoji:'☁️',img:'assets/scenes/sky.png',words:[
  ['airplane','เครื่องบิน','✈️',17,18],['helicopter','เฮลิคอปเตอร์','🚁',10,43],['hot air balloon','บอลลูน','🎈',45,35],['bird','นก','🐦',65,30],['kite','ว่าว','🪁',88,34],['rocket','จรวด','🚀',14,71],['rainbow','สายรุ้ง','🌈',32,63],['cloud','เมฆ','☁️',55,52],['sun','พระอาทิตย์','☀️',73,50],['parachute','ร่มชูชีพ','🪂',93,59],['moon','พระจันทร์','🌙',56,78],['star','ดาว','⭐',70,79],['wind','ลม','💨',82,75],['cloud','เมฆ','☁️',92,82],['pilot','นักบิน','👨‍✈️',86,73]]},
 road:{title:'Road',emoji:'🚗',img:'assets/scenes/road.png',words:[
  ['traffic light','ไฟจราจร','🚦',10,18],['bus','รถบัส','🚌',30,42],['truck','รถบรรทุก','🚚',58,45],['bridge','สะพาน','🌉',52,25],['bus stop','ป้ายรถเมล์','🚏',80,26],['gas station','ปั๊มน้ำมัน','⛽',88,34],['car','รถยนต์','🚗',10,45],['fire truck','รถดับเพลิง','🚒',14,67],['ambulance','รถพยาบาล','🚑',54,58],['police car','รถตำรวจ','🚓',88,58],['motorcycle','มอเตอร์ไซค์','🏍️',34,78],['bicycle','จักรยาน','🚲',61,79],['crosswalk','ทางม้าลาย','🚸',76,71],['stop sign','ป้ายหยุด','🛑',80,62],['helmet','หมวกกันน็อก','🪖',91,78]]}
};
const modeNames={read:'Point & Read',quiz:'Quiz Mode',listen:'Listen & Point',review:'Review Words'};
let selectedMode='read',selectedScene='farm',score=0,current=null,found=new Set();
const $=id=>document.getElementById(id);
function speak(text){ try{ speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(text); u.lang='en-US'; u.rate=.78; speechSynthesis.speak(u);}catch(e){} }
function showMenu(){ $('menu').classList.add('active'); $('game').classList.remove('active'); }
function showGame(){ $('menu').classList.remove('active'); $('game').classList.add('active'); loadScene(); }
function buildMenu(){
 document.querySelectorAll('.mode-card').forEach(b=>b.onclick=()=>{selectedMode=b.dataset.mode;document.querySelectorAll('.mode-card').forEach(x=>x.classList.remove('selected'));b.classList.add('selected')});
 document.querySelector('[data-mode="read"]').classList.add('selected');
 $('sceneMenu').innerHTML=Object.entries(scenes).map(([id,s])=>`<button class="scene-card ${id==='farm'?'selected':''}" data-scene="${id}">${s.emoji}<b>${s.title}</b></button>`).join('');
 document.querySelectorAll('.scene-card').forEach(b=>b.onclick=()=>{selectedScene=b.dataset.scene;document.querySelectorAll('.scene-card').forEach(x=>x.classList.remove('selected'));b.classList.add('selected')});
 $('startBtn').onclick=showGame; $('backBtn').onclick=showMenu; $('resetBtn').onclick=loadScene; $('closePanel').onclick=()=>$('wordPanel').classList.add('hidden'); $('speakBtn').onclick=()=>current&&speak(current[0]); $('nextQuestion').onclick=askQuestion;
}
function loadScene(){
 const s=scenes[selectedScene]; score=0; found=new Set(); $('score').textContent=score; $('sceneTitle').textContent=s.title; $('modeTitle').textContent=modeNames[selectedMode]; $('sceneImg').src=s.img; $('wordPanel').classList.add('hidden'); $('review').classList.add('hidden'); $('nextQuestion').classList.add('hidden');
 renderHotspots();
 if(selectedMode==='quiz'||selectedMode==='listen'){ $('nextQuestion').classList.remove('hidden'); askQuestion(); }
 else if(selectedMode==='review'){ showReview(); $('prompt').textContent='แตะคำศัพท์เพื่อฟังเสียง'; }
 else $('prompt').textContent='แตะจุด ? เพื่อฟังคำศัพท์';
}
function renderHotspots(){ const s=scenes[selectedScene]; $('hotspots').innerHTML=s.words.map((w,i)=>`<button class="hotspot" style="left:${w[3]}%;top:${w[4]}%" data-i="${i}">?</button>`).join(''); document.querySelectorAll('.hotspot').forEach(b=>b.onclick=()=>tapWord(+b.dataset.i,b)); }
function tapWord(i,btn){ const w=scenes[selectedScene].words[i];
 if(selectedMode==='quiz'||selectedMode==='listen'){
   if(current && w[0]===current[0]){ btn.classList.add('found'); score+=2; $('score').textContent=score; showWord(w); $('prompt').textContent='✅ Correct!'; }
   else { btn.classList.add('wrong'); setTimeout(()=>btn.classList.remove('wrong'),500); $('prompt').textContent='❌ Try again'; }
   return;
 }
 btn.classList.add('found'); if(!found.has(i)){found.add(i);score++;$('score').textContent=score} showWord(w);
}
function showWord(w){ current=w; $('emoji').textContent=w[2]; $('word').textContent=w[0]; $('thai').textContent=w[1]; $('sentence').textContent=`This is a ${w[0]}.`; $('wordPanel').classList.remove('hidden'); speak(w[0]); }
function askQuestion(){ const arr=scenes[selectedScene].words; current=arr[Math.floor(Math.random()*arr.length)]; $('wordPanel').classList.add('hidden'); document.querySelectorAll('.hotspot').forEach(b=>b.classList.remove('found','wrong')); if(selectedMode==='listen'){ $('prompt').textContent='🔊 ฟังแล้วกดรูปให้ถูก'; speak(current[0]); } else { $('prompt').textContent=`Where is the ${current[0]}?`; } }
function showReview(){ const s=scenes[selectedScene]; $('review').innerHTML=s.words.map((w,i)=>`<button class="word-chip" data-i="${i}">${w[2]}<br>${w[0]}<br><small>${w[1]}</small></button>`).join(''); $('review').classList.remove('hidden'); document.querySelectorAll('.word-chip').forEach(b=>b.onclick=()=>showWord(s.words[+b.dataset.i])); }
buildMenu();
