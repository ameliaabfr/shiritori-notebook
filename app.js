// Shiritori — Notebook Word Game
// Kamus awal ini merupakan prototipe kosakata terkurasi. Untuk rilis final,
// ganti/tambah dengan dataset KBBI yang penggunaannya telah diizinkan.
const WORDS = [
["buku",["bu","ku"]],["bunga",["bu","nga"]],["bulan",["bu","lan"]],["busa",["bu","sa"]],["bumbu",["bum","bu"]],
["rumah",["ru","mah"]],["rusa",["ru","sa"]],["rukun",["ru","kun"]],["rute",["ru","te"]],["rugi",["ru","gi"]],
["mata",["ma","ta"]],["makan",["ma","kan"]],["malam",["ma","lam"]],["manis",["ma","nis"]],["masa",["ma","sa"]],
["sapi",["sa","pi"]],["sapu",["sa","pu"]],["sakit",["sa","kit"]],["salam",["sa","lam"]],["sawah",["sa","wah"]],
["pintu",["pin","tu"]],["piring",["pi","ring"]],["pisang",["pi","sang"]],["pijar",["pi","jar"]],["pikat",["pi","kat"]],
["taman",["ta","man"]],["tali",["ta","li"]],["tanah",["ta","nah"]],["tangan",["ta","ngan"]],["tari",["ta","ri"]],
["kaki",["ka","ki"]],["kaca",["ka","ca"]],["kamar",["ka","mar"]],["kapal",["ka","pal"]],["kabar",["ka","bar"]],
["langit",["la","ngit"]],["lampu",["lam","pu"]],["laba",["la","ba"]],["laku",["la","ku"]],["lagu",["la","gu"]],
["gula",["gu","la"]],["guru",["gu","ru"]],["gunung",["gu","nung"]],["gudang",["gu","dang"]],["gugur",["gu","gur"]],
["dunia",["du","nia"]],["durian",["du","ri","an"]],["duduk",["du","duk"]],["duri",["du","ri"]],["dusun",["du","sun"]],
["susu",["su","su"]],["suka",["su","ka"]],["sulit",["su","lit"]],["surat",["su","rat"]],["sumber",["sum","ber"]],
["batu",["ba","tu"]],["baju",["ba","ju"]],["badan",["ba","dan"]],["badai",["ba","dai"]],["bakar",["ba","kar"]],
["cari",["ca","ri"]],["cara",["ca","ra"]],["cahaya",["ca","ha","ya"]],["cabai",["ca","bai"]],["cacing",["ca","cing"]],
["rasa",["ra","sa"]],["rajin",["ra","jin"]],["rakit",["ra","kit"]],["rambut",["ram","but"]],["ramai",["ra","mai"]],
["nasi",["na","si"]],["nama",["na","ma"]],["napas",["na","pas"]],["nanas",["na","nas"]],["nalar",["na","lar"]],
["siang",["si","ang"]],["sinar",["si","nar"]],["siram",["si","ram"]],["sisi",["si","si"]],["sikap",["si","kap"]],
["pagi",["pa","gi"]],["papan",["pa","pan"]],["pasar",["pa","sar"]],["padi",["pa","di"]],["paha",["pa","ha"]],
["kota",["ko","ta"]],["kopi",["ko","pi"]],["koran",["ko","ran"]],["kolam",["ko","lam"]],["kompor",["kom","por"]],
["bola",["bo","la"]],["botol",["bo","tol"]],["boneka",["bo","ne","ka"]],["boros",["bo","ros"]],["bobot",["bo","bot"]],
["hutan",["hu","tan"]],["hujan",["hu","jan"]],["hukum",["hu","kum"]],["hubung",["hu","bung"]],["huruf",["hu","ruf"]],
["kuda",["ku","da"]],["kuku",["ku","ku"]],["kunci",["kun","ci"]],["kue",["ku","e"]],["kuman",["ku","man"]],
["warna",["war","na"]],["waktu",["wak","tu"]],["wajah",["wa","jah"]],["warga",["war","ga"]],["warung",["wa","rung"]],
["zaman",["za","man"]],["zat",["zat"]],["zebra",["ze","bra"]],["zona",["zo","na"]],
["indah",["in","dah"]],["ingat",["i","ngat"]],["ikan",["i","kan"]],["iklim",["ik","lim"]],["izin",["i","zin"]],
["apel",["a","pel"]],["awan",["a","wan"]],["akar",["a","kar"]],["ayam",["a","yam"]],["arah",["a","rah"]],
["akhir",["a","khir"]],["alat",["a","lat"]],["asap",["a","sap"]],["asli",["as","li"]],["atas",["a","tas"]],
["ular",["u","lar"]],["udara",["u","da","ra"]],["umur",["u","mur"]],["usaha",["u","sa","ha"]],["untung",["un","tung"]],
["ekor",["e","kor"]],["emas",["e","mas"]],["enak",["e","nak"]],["energi",["e","ner","gi"]],["esok",["e","sok"]],
["obat",["o","bat"]],["oleh",["o","leh"]],["otak",["o","tak"]],["omong",["o","mong"]],["orang",["o","rang"]],
["api",["a","pi"]],["air",["a","ir"]],["asrama",["as","ra","ma"]],["anggota",["ang","go","ta"]],["antena",["an","te","na"]],
["bendera",["ben","de","ra"]],["belajar",["be","la","jar"]],["beranda",["be","ran","da"]],["cerita",["ce","ri","ta"]],["kelapa",["ke","la","pa"]],
["keluarga",["ke","lu","ar","ga"]],["sepeda",["se","pe","da"]],["sekolah",["se","ko","lah"]],["semangat",["se","ma","ngat"]],["teman",["te","man"]],
["teratai",["te","ra","tai"]],["telepon",["te","le","pon"]],["melati",["me","la","ti"]],["merpati",["mer","pa","ti"]],["pelangi",["pe","la","ngi"]],
["perahu",["pe","ra","hu"]],["perut",["pe","rut"]],["petani",["pe","ta","ni"]],["pohon",["po","hon"]],["pulang",["pu","lang"]],
["sepatu",["se","pa","tu"]],["senyum",["se","nyum"]],["seragam",["se","ra","gam"]],["sederhana",["se","der","ha","na"]],["kelinci",["ke","lin","ci"]],
["kertas",["ker","tas"]],["kereta",["ke","re","ta"]],["keranjang",["ke","ran","jang"]],["kemarin",["ke","ma","rin"]],["kembali",["kem","ba","li"]],
["pustaka",["pus","ta","ka"]],["pustakawan",["pus","ta","ka","wan"]],["teknologi",["tek","no","lo","gi"]],["komputer",["kom","pu","ter"]],["informasi",["in","for","ma","si"]],
["algoritma",["al","go","rit","ma"]],["bahasa",["ba","ha","sa"]],["Indonesia",["in","do","ne","sia"]],["masyarakat",["ma","sya","ra","kat"]],["lingkungan",["ling","kung","an"]],
["abadi",["a","ba","di"]],["abjad",["ab","jad"]],["absen",["ab","sen"]],["adab",["a","dab"]],["adat",["a","dat"]],["adil",["a","dil"]],["aduk",["a","duk"]],["agama",["a","ga","ma"]],
["agung",["a","gung"]],["agak",["a","gak"]],["agenda",["a","gen","da"]],["ajaib",["a","ja","ib"]],["ajar",["a","jar"]],["ajang",["a","jang"]],["akasia",["a","ka","si","a"]],["akibat",["a","ki","bat"]],
["aksara",["ak","sa","ra"]],["aksi",["ak","si"]],["aktif",["ak","tif"]],["aktual",["ak","tu","al"]],["akurat",["a","ku","rat"]],["album",["al","bum"]],
["alga",["al","ga"]],["alias",["a","li","as"]],["alibi",["a","li","bi"]],["alkali",["al","ka","li"]],["almari",["al","ma","ri"]],["alpukat",["al","pu","kat"]],["amandel",["a","man","del"]],["amat",["a","mat"]],
["ambruk",["am","bruk"]],["amfibi",["am","fi","bi"]],["ampas",["am","pas"]],["amplop",["am","plop"]],["amunisi",["a","mu","ni","si"]],["aneka",["a","ne","ka"]],["anemia",["a","ne","mi","a"]],["anggrek",["ang","grek"]],["angin",["a","ngin"]],["angka",["ang","ka"]],["angkasa",["ang","ka","sa"]],["angkot",["ang","kot"]],["angkuh",["ang","kuh"]],["anjing",["an","jing"]],
["anjung",["an","jung"]],["anting",["an","ting"]],["antre",["an","tre"]],["anugerah",["a","nu","ge","rah"]],["anyam",["a","nyam"]],["arsip",["ar","sip"]],["asbak",["as","bak"]],["asuh",["a","suh"]],
["asumsi",["a","sum","si"]],["atap",["a","tap"]],["atlas",["at","las"]],["atom",["a","tom"]],["aula",["au","la"]],["aurat",["au","rat"]],["babat",["ba","bat"]],
["bagasi",["ba","ga","si"]],["bagel",["ba","gel"]],["bahana",["ba","ha","na"]],["bahari",["ba","ha","ri"]],["bahas",["ba","has"]],["bahaya",["ba","ha","ya"]],["bahkan",["bah","kan"]],
["baki",["ba","ki"]],["bakmi",["bak","mi"]],["bakul",["ba","kul"]],["balada",["ba","la","da"]],["balai",["ba","lai"]],["balet",["ba","let"]],["balok",["ba","lok"]],["balsam",["bal","sam"]],["bambu",["bam","bu"]],
["banal",["ba","nal"]],["bandit",["ban","dit"]],["bandul",["ban","dul"]],["bangkai",["bang","kai"]],["bangku",["bang","ku"]],
["bangsa",["bang","sa"]],["bangsal",["bang","sal"]],["bangun",["ba","ngun"]],["banjir",["ban","jir"]],["bankir",["ban","kir"]],
["bantah",["ban","tah"]],["banting",["ban","ting"]],["bantuan",["ban","tu","an"]],["baptis",["bap","tis"]],["barak",["ba","rak"]],
["barat",["ba","rat"]],["barbel",["bar","bel"]],["baris",["ba","ris"]],["barter",["bar","ter"]],["basah",["ba","sah"]],["baskom",["bas","kom"]],
["batal",["ba","tal"]],["batin",["ba","tin"]],["batok",["ba","tok"]],["baton",["ba","ton"]],["baterai",["ba","te","rai"]],["batik",["ba","tik"]],
["batil",["ba","til"]],["batiniah",["ba","ti","ni","ah"]],["bauksit",["bauk","sit"]],["bayam",["ba","yam"]],["bayang",["ba","yang"]],
["bayar",["ba","yar"]],["bebek",["be","bek"]],["becak",["be","cak"]],["bedak",["be","dak"]],["bedil",["be","dil"]],["begal",["be","gal"]],
["bekal",["be","kal"]],["bekam",["be","kam"]],["bekas",["be","kas"]],["beku",["be","ku"]],["belah",["be","lah"]],["belang",["be","lang"]],
["belas",["be","las"]],["belati",["be","la","ti"]],["belian",["be","li","an"]],["belimbing",["be","lim","bing"]],["beling",["be","ling"]],
["belut",["be","lut"]],["benih",["be","nih"]],["bensin",["ben","sin"]],["bentang",["ben","tang"]],["benteng",["ben","teng"]],
["bentuk",["ben","tuk"]],["berang",["be","rang"]],["berangus",["be","ra","ngus"]],["berhala",["ber","ha","la"]],["berkas",["ber","kas"]],
["berkat",["ber","kat"]],["berlian",["ber","li","an"]],["beruang",["be","ru","ang"]],["besi",["be","si"]],["beton",["be","ton"]],
["biang",["bi","ang"]],["biara",["bi","a","ra"]],["bidak",["bi","dak"]],["bidang",["bi","dang"]],["bidik",["bi","dik"]],["bijak",["bi","jak"]],
["biji",["bi","ji"]],["bikini",["bi","ki","ni"]],["bilah",["bi","lah"]],["bilang",["bi","lang"]],["bilik",["bi","lik"]],["binar",["bi","nar"]],
["bingkai",["bing","kai"]],["bingung",["bi","ngung"]],["bintik",["bin","tik"]],["biola",["bi","o","la"]],["biotek",["bi","o","tek"]],
["bisu",["bi","su"]],["biskuit",["bis","kuit"]],["bisul",["bi","sul"]],["blok",["blok"]],["blokade",["blo","ka","de"]],["blus",["blus"]],
["bobrok",["bob","rok"]],["bodoh",["bo","doh"]],["bogem",["bo","gem"]],["bohlam",["boh","lam"]],["bohong",["bo","hong"]],["boikot",["boi","kot"]],
["bokor",["bo","kor"]],["bolak",["bo","lak"]],["boling",["bo","ling"]],["bolong",["bo","long"]],["bom",["bom"]],["bon",["bon"]],
["bonus",["bo","nus"]],["bordir",["bor","dir"]],["boraks",["bo","raks"]],["borju",["bor","ju"]],["borong",["bo","rong"]],["bosan",["bo","san"]],
["brankas",["bran","kas"]],["bros",["bros"]],["buana",["bu","a","na"]],["buas",["bu","as"]],["buih",["bu","ih"]],["bujang",["bu","jang"]],
["bujur",["bu","jur"]],["buket",["bu","ket"]],["bukit",["bu","kit"]],["buklet",["buk","let"]],["bukti",["buk","ti"]],["bulir",["bu","lir"]],
["bundar",["bun","dar"]],["bungkus",["bung","kus"]],["buntal",["bun","tal"]],["buntut",["bun","tut"]],["buram",["bu","ram"]],
["burik",["bu","rik"]],["buron",["bu","ron"]],["buruh",["bu","ruh"]],["busur",["bu","sur"]],["butir",["bu","tir"]],["butuh",["bu","tuh"]],
["buyar",["bu","yar"]],["cabang",["ca","bang"]],["cabik",["ca","bik"]],["cabut",["ca","but"]],["cacar",["ca","car"]],["cadas",["ca","das"]],
["cadik",["ca","dik"]],["cakap",["ca","kap"]],["cakra",["cak","ra"]],["cakram",["cak","ram"]],["cakrawala",["cak","ra","wa","la"]],
["calon",["ca","lon"]],["campur",["cam","pur"]],["canang",["ca","nang"]],["candu",["can","du"]],["cangkir",["cang","kir"]],
["cantik",["can","tik"]],["capai",["ca","pai"]],["capung",["ca","pung"]],["carik",["ca","rik"]],["catat",["ca","tat"]],
["cekak",["ce","kak"]],["cekal",["ce","kal"]],["cekat",["ce","kat"]],["cekung",["ce","kung"]],["celah",["ce","lah"]],["celana",["ce","la","na"]],
["celinguk",["ce","ling","uk"]],["celup",["ce","lup"]],["cemara",["ce","ma","ra"]],["cemas",["ce","mas"]],["cemil",["ce","mil"]],
["cendana",["cen","da","na"]],["cendol",["cen","dol"]],["cengkih",["ceng","kih"]],["cepak",["ce","pak"]],["cepat",["ce","pat"]],
["cerdas",["cer","das"]],["cerdik",["cer","dik"]],["cerita",["ce","ri","ta"]],["ceruk",["ce","ruk"]],["cetak",["ce","tak"]],
["dapur",["da","pur"]],["delima",["de","li","ma"]],["domba",["dom","ba"]],["dahan",["da","han"]]
].map(([word, syllables]) => ({word, syllables, first:syllables[0], last:syllables[syllables.length-1], count:syllables.length}));

const $ = id => document.getElementById(id);
const state = {
  rp: Number(localStorage.getItem('sn_rp') || 0),
  inventory: JSON.parse(localStorage.getItem('sn_inventory') || '{"random":0,"choice":0,"skip":0}'),
  bgm: localStorage.getItem('sn_bgm') !== 'false',
  sfx: localStorage.getItem('sn_sfx') !== 'false',
  mode:'normal', used:new Set(), current:null, requiredStart:null, botRequiredStart:null,
  score:0, turn:0, timeLeft:25, timerId:null, paused:false, ended:false, skipArmed:false
};
const CARD_INFO = [
  {id:'random',name:'Kartu Ganti Acak',price:25,desc:'Ganti kata bot dengan satu alternatif acak.'},
  {id:'choice',name:'Kartu Ganti Pilihan',price:75,desc:'Pilih satu dari tiga alternatif kata bot.'},
  {id:'skip',name:'Kartu Lewati',price:100,desc:'Lewati aturan sambungan suku kata untuk satu jawaban.'}
];
function save(){localStorage.setItem('sn_rp',state.rp);localStorage.setItem('sn_inventory',JSON.stringify(state.inventory));localStorage.setItem('sn_bgm',state.bgm);localStorage.setItem('sn_sfx',state.sfx);updateBalance();}
function updateBalance(){$('rpBalance').textContent=state.rp;}
function toast(msg){const el=$('toast');el.textContent=msg;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2200);}
function showScreen(id){['lobby','game','gameover'].forEach(x=>$(x).classList.toggle('hidden',x!==id));}
function openModal(content){$('modalContent').innerHTML=content;$('modalBackdrop').classList.remove('hidden');}
function closeModal(){$('modalBackdrop').classList.add('hidden');}
function addBubble(type,word,detail=''){const d=document.createElement('div');d.className='bubble '+type;d.innerHTML=`<span class="who">${type==='bot'?'NOTEBOOK BOT':'YOU'}</span><strong></strong>${detail?`<span class="detail">${detail}</span>`:''}`;d.querySelector('strong').textContent=word;$('chatLog').appendChild(d);$('chatLog').scrollTop=$('chatLog').scrollHeight;}
function notice(msg){const d=document.createElement('div');d.className='bubble notice';d.textContent=msg;$('chatLog').appendChild(d);$('chatLog').scrollTop=$('chatLog').scrollHeight;}
function addUsed(word){state.used.add(word.toLowerCase());$('usedCount').textContent=state.used.size+' kata';}
function candidates(required,excludeCurrent=true,forPlayer=false){
  return WORDS.filter(w=>(!required||w.first===required)&&!state.used.has(w.word)&&(!excludeCurrent||!state.current||w.word!==state.current.word)&&
    (!forPlayer||state.mode!=='advanced'||w.count>=3));
}
function pickRandom(arr){return arr[Math.floor(Math.random()*arr.length)]}
function updateTimerUI(){const max=state.mode==='normal'?25:15;$('timerText').textContent=state.timeLeft;$('timerFill').style.width=(state.timeLeft/max*100)+'%';$('timerFill').style.background=state.timeLeft<=5?'#bd6550':'#8a9b66';}
function stopTimer(){if(state.timerId){clearInterval(state.timerId);state.timerId=null;}if(state.deadline)state.timeLeft=Math.max(0,Math.ceil((state.deadline-Date.now())/1000));state.deadline=null;}
function startTimer(){stopTimer();if(state.mode==='practice'||state.paused||state.ended)return;const max=state.mode==='normal'?25:15;if(state.timeLeft<=0)state.timeLeft=max;state.deadline=Date.now()+state.timeLeft*1000;updateTimerUI();state.timerId=setInterval(()=>{state.timeLeft=Math.max(0,Math.ceil((state.deadline-Date.now())/1000));updateTimerUI();if(state.timeLeft<=0){stopTimer();finishGame(false,'Waktu habis!');}},200);}
function setHint(){const text=state.requiredStart?`Kata berikutnya harus diawali suku kata “${state.requiredStart.toUpperCase()}”.`:'Kirim kata dasar bahasa Indonesia untuk memulai.';$('hintLine').textContent=state.skipArmed?'Kartu Lewati aktif — aturan sambungan suku kata dilewati satu kali.':text;}
function sendBotWord(w, mustStartWith=null){state.current=w;state.botRequiredStart=mustStartWith;state.requiredStart=w.last;addUsed(w.word);state.turn++;$('turnLabel').textContent='TURN '+String(state.turn).padStart(2,'0');addBubble('bot',w.word,`${w.count} suku kata`);state.timeLeft=state.mode==='normal'?25:15;startTimer();setHint();}
function startGame(mode){closeModal();state.mode=mode;state.used=new Set();state.score=0;state.turn=0;state.current=null;state.requiredStart=null;state.botRequiredStart=null;state.paused=false;state.ended=false;state.skipArmed=false;state.timeLeft=mode==='normal'?25:15;
  $('chatLog').innerHTML='';$('modeLabel').textContent=({practice:'LATIHAN',normal:'NORMAL',advanced:'LANJUTAN'})[mode];$('timerWrap').classList.toggle('hidden',mode==='practice');$('wordInput').value='';showScreen('game');
  const first=pickRandom(WORDS.filter(w=>mode!=='advanced'||w.count>=3));if(!first){finishGame(false,'Kamus belum memiliki kata pembuka.');return;}notice('Bot memulai permainan. Sambungkan suku katanya!');sendBotWord(first);
}
function normalize(s){return s.trim().toLocaleLowerCase('id-ID').replace(/\s+/g,' ');}
function validateWord(raw){
  const word=normalize(raw);if(!word)return {ok:false,msg:'Tulis kata terlebih dahulu.'};
  if(word.includes(' '))return {ok:false,msg:'Gunakan satu kata dasar saja.'};
  const w=WORDS.find(x=>x.word===word);if(!w)return {ok:false,msg:'Kata belum tersedia di kamus permainan.'};
  if(state.used.has(word))return {ok:false,msg:'kata sudah digunakan.'};
  if(!state.skipArmed&&state.requiredStart&&w.first!==state.requiredStart)return {ok:false,msg:`Kata harus diawali suku kata “${state.requiredStart}”.`};
  if(state.mode==='advanced'&&w.count<3)return {ok:false,msg:'Kata yang digunakan kurang dari 3 suku kata'};
  return {ok:true,word,w};
}
function submitWord(){if(state.ended||state.paused)return;const result=validateWord($('wordInput').value);if(!result.ok){notice(result.msg);toast(result.msg);$('wordInput').select();return;}
  stopTimer();const {word,w}=result;addBubble('player',word,`${w.count} suku kata`);addUsed(word);if(state.mode!=='practice'){const pts=w.count<=2?1:w.count===3?2:3;state.score+=pts;notice(`+${pts} RP · jawaban valid`);}
  if(state.skipArmed){state.inventory.skip=Math.max(0,state.inventory.skip-1);state.skipArmed=false;save();}
  $('wordInput').value='';state.requiredStart=w.last;setHint();
  const botStart=w.last;const options=candidates(botStart,false,false);if(!options.length){finishGame(true,'Bot kehabisan kata yang cocok. Kamu menang!');return;}
  sendBotWord(pickRandom(options),botStart);
}
function finishGame(won,reason){if(state.ended)return;state.ended=true;state.paused=false;stopTimer();let awarded=0;if(state.mode!=='practice'&&state.score>0){awarded=state.score;state.rp+=awarded;save();}
  $('overTitle').textContent=won?'Kamu Menang!':'Game Selesai!';$('overReason').textContent=reason;$('sessionScore').textContent=awarded;showScreen('gameover');}
function pauseGame(){if(state.ended)return;state.paused=true;stopTimer();const content=`<h2>Permainan dijeda</h2><p>Ambil napas dulu, halaman bukumu nggak ke mana-mana.</p><div class="mode-options"><button class="option-card" id="resumeGame"><b>▶ Lanjutkan</b><small>Lanjut dari sisa waktu.</small></button><button class="option-card" id="restartGame"><b>↻ Ulangi</b><small>Mulai sesi baru. RP dan kartu tetap tersimpan.</small></button><button class="option-card" id="endGame"><b>⌂ Selesai</b><small>Akhiri permainan sekarang.</small></button></div>`;openModal(content);
  $('resumeGame').onclick=()=>{closeModal();state.paused=false;startTimer();};
  $('restartGame').onclick=()=>{const m=state.mode;startGame(m);};
  $('endGame').onclick=()=>{closeModal();finishGame(false,'Kamu mengakhiri permainan.');};
}
function tutorial(){openModal(`<h2>How to play ✎</h2><p><b>Shiritori</b> adalah permainan menyambungkan kata berdasarkan suku kata, bukan huruf terakhir.</p><ol><li>Bot mengirim kata pembuka.</li><li>Ambil suku kata terakhirnya untuk awal kata berikutnya. Contoh: <b>RAMBU → BUKU → KUD A</b> (BU → BU).</li><li>Gunakan kata dasar yang tersedia dan jangan mengulang kata dalam satu sesi.</li><li>Jawaban yang ditolak tidak masuk Used Words.</li></ol><p><b>Mode permainan</b><br>Latihan: tanpa timer dan tanpa RP.<br>Normal: 25 detik per jawaban, RP aktif.<br>Lanjutan: 15 detik, minimal 3 suku kata untuk jawabanmu.</p><p><b>RP:</b> 1–2 suku kata = 1 RP, 3 suku kata = 2 RP, lebih dari 3 = 3 RP.</p><p><b>Kartu:</b> Ganti Acak (25 RP), Ganti Pilihan (75 RP), Lewati (100 RP).</p>`);}
function shop(){const cards=CARD_INFO.map(c=>`<div class="shop-card"><div><b>${c.name}</b><small>${c.desc}</small><div><strong>📚 ${c.price} RP</strong></div></div><button data-buy="${c.id}" ${state.rp<c.price?'disabled':''}>Beli</button></div>`).join('');openModal(`<h2>Little Shop ✿</h2><p>Tukar Reading Point-mu dengan kartu bantuan.</p><div class="shop-list">${cards}</div><p>Saldo saat ini: <b>📚 ${state.rp} RP</b></p>`);document.querySelectorAll('[data-buy]').forEach(btn=>btn.onclick=()=>buyCard(btn.dataset.buy));}
function buyCard(id){const c=CARD_INFO.find(x=>x.id===id);if(state.rp<c.price){toast('RP kamu belum cukup.');return;}state.rp-=c.price;state.inventory[id]=(state.inventory[id]||0)+1;save();toast(c.name+' berhasil dibeli!');shop();}
function inventory(){const rows=CARD_INFO.map(c=>`<div class="inventory-card"><span>★ ${c.name}</span><b>${state.inventory[c.id]||0}x</b></div>`).join('');openModal(`<h2>My Bookshelf 📚</h2><p>Koleksi kartu kemampuanmu.</p><div class="inventory-list">${rows}</div>`);}
function skillMenu(){const cards=CARD_INFO.map(c=>`<button class="option-card" data-skill="${c.id}" ${!state.inventory[c.id]?'disabled':''}><b>${c.name} · ${state.inventory[c.id]||0}x</b><small>${c.desc}</small></button>`).join('');openModal(`<h2>Skill Cards ★</h2><p>Pilih kartu yang ingin digunakan.</p><div class="card-options">${cards}</div>`);document.querySelectorAll('[data-skill]').forEach(b=>b.onclick=()=>useCard(b.dataset.skill));}
function useCard(id){if(!state.inventory[id])return toast('Kartu tidak tersedia.');if(id==='skip'){state.skipArmed=true;closeModal();setHint();toast('Kartu Lewati aktif. Kartu dikonsumsi setelah jawaban valid.');return;}
  const options=candidates(state.botRequiredStart,false,false);if(!options.length){closeModal();toast('Tidak ada kata pengganti yang tersedia.');return;}
  if(id==='random'){replaceBotWord(pickRandom(options),id);return;}
  const choices=options.slice().sort(()=>Math.random()-.5).slice(0,3);openModal(`<h2>Pilih kata pengganti</h2><p>Pilih salah satu kata yang tersedia.</p><div class="candidate-list">${choices.map((w,i)=>`<button class="candidate" data-candidate="${w.word}">${w.word.toUpperCase()} · ${w.count} suku kata</button>`).join('')}</div>`);document.querySelectorAll('[data-candidate]').forEach(b=>b.onclick=()=>{const w=WORDS.find(x=>x.word===b.dataset.candidate);replaceBotWord(w,id);});
}
function replaceBotWord(w,id){if(!w||state.used.has(w.word)){toast('Kata pengganti tidak tersedia.');return;}state.inventory[id]--;save();closeModal();notice('Kartu digunakan — kata bot diganti.');sendBotWord(w,state.botRequiredStart);}
function exitGame(){toast('Untuk keluar, tutup tab browser ini.');}
$('startBtn').onclick=()=>openModal(`<h2>Pilih mode permainan</h2><p>Pilih tantangan yang ingin kamu mainkan.</p><div class="mode-options"><button class="option-card" data-mode="practice"><b>✎ Latihan</b><small>Tanpa timer, tanpa RP.</small></button><button class="option-card" data-mode="normal"><b>☀ Normal</b><small>25 detik · RP aktif.</small></button><button class="option-card" data-mode="advanced"><b>✦ Lanjutan</b><small>15 detik · minimal 3 suku kata.</small></button></div>`);
$('modalClose').onclick=closeModal;$('modalBackdrop').onclick=e=>{if(e.target===$('modalBackdrop'))closeModal();};
$('tutorialBtn').onclick=tutorial;$('shopBtn').onclick=shop;$('inventoryBtn').onclick=inventory;$('pauseBtn').onclick=pauseGame;$('skillBtn').onclick=skillMenu;$('sendBtn').onclick=submitWord;$('wordInput').addEventListener('keydown',e=>{if(e.key==='Enter')submitWord();});
$('exitBtn').onclick=exitGame;$('playAgainBtn').onclick=()=>openModal(`<h2>Main lagi?</h2><div class="mode-options"><button class="option-card" data-mode="practice"><b>Latihan</b></button><button class="option-card" data-mode="normal"><b>Normal</b></button><button class="option-card" data-mode="advanced"><b>Lanjutan</b></button></div>`);
$('lobbyBtn').onclick=()=>showScreen('lobby');
$('bgmBtn').onclick=()=>{state.bgm=!state.bgm;$('bgmBtn').classList.toggle('muted',!state.bgm);save();toast(state.bgm?'Musik diaktifkan.':'Musik dimatikan.');};
$('sfxBtn').onclick=()=>{state.sfx=!state.sfx;$('sfxBtn').classList.toggle('muted',!state.sfx);save();toast(state.sfx?'Efek suara diaktifkan.':'Efek suara dimatikan.');};
document.addEventListener('click',e=>{const m=e.target.closest('[data-mode]');if(m)startGame(m.dataset.mode);});
$('bgmBtn').classList.toggle('muted',!state.bgm);$('sfxBtn').classList.toggle('muted',!state.sfx);updateBalance();
