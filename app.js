// Shiritori — Notebook Word Game
// Kamus awal terkurasi (suku kata terverifikasi)
const CURATED_WORDS = [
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
  ["bendera",["ben","de","ra"]],["beranda",["be","ran","da"]],["cerita",["ce","ri","ta"]],["kelapa",["ke","la","pa"]],
  ["keluarga",["ke","lu","ar","ga"]],["sepeda",["se","pe","da"]],["sekolah",["se","ko","lah"]],["semangat",["se","ma","ngat"]],["teman",["te","man"]],
  ["teratai",["te","ra","tai"]],["telepon",["te","le","pon"]],["melati",["me","la","ti"]],["merpati",["mer","pa","ti"]],["pelangi",["pe","la","ngi"]],
  ["perahu",["pe","ra","hu"]],["perut",["pe","rut"]],["petani",["pe","ta","ni"]],["pohon",["po","hon"]],["pulang",["pu","lang"]],
  ["sepatu",["se","pa","tu"]],["senyum",["se","nyum"]],["seragam",["se","ra","gam"]],["sederhana",["se","der","ha","na"]],["kelinci",["ke","lin","ci"]],
  ["kertas",["ker","tas"]],["kereta",["ke","re","ta"]],["keranjang",["ke","ran","jang"]],["kemarin",["ke","ma","rin"]],["kembali",["kem","ba","li"]],
  ["pustaka",["pus","ta","ka"]],["pustakawan",["pus","ta","ka","wan"]],["teknologi",["tek","no","lo","gi"]],["komputer",["kom","pu","ter"]],["informasi",["in","for","ma","si"]],
  ["algoritma",["al","go","rit","ma"]],["bahasa",["ba","ha","sa"]],["indonesia",["in","do","ne","sia"]],["masyarakat",["ma","sya","ra","kat"]],["lingkungan",["ling","kung","an"]]
];

// Pemenggal suku kata otomatis berbasis kaidah EYD / KBBI
function splitSyllablesKBBI(word) {
  const w = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!w) return [];
  const vowels = 'aiueo';
  const digraphs = ['ng', 'ny', 'sy', 'kh'];
  const clusters = ['br','bl','cr','cl','dr','dw','fl','fr','gl','gr','kl','kr','kw','pl','pr','ps','sk','sl','sm','sn','sp','sr','st','sw','tr','tw'];
  const diphthongs = ['ai', 'au', 'oi', 'ei'];

  // Tokenisasi digraf agar ng, ny, sy, kh diperlakukan sebagai 1 unit konsonan
  const units = [];
  for (let i = 0; i < w.length; i++) {
    const pair = w.slice(i, i + 2);
    if (digraphs.includes(pair)) {
      units.push(pair);
      i++;
    } else {
      units.push(w[i]);
    }
  }

  const isVowel = u => u && u.length === 1 && vowels.includes(u);
  const syllables = [];
  let current = '';

  for (let i = 0; i < units.length; i++) {
    const u = units[i];
    current += u;

    if (isVowel(u)) {
      const next1 = units[i + 1];
      const next2 = units[i + 2];
      const next3 = units[i + 3];

      // Pertahankan diftong di akhir kata atau sebelum konsonan
      if (next1 && isVowel(next1) && diphthongs.includes(u + next1)) {
        if (!next2 || !isVowel(next2)) {
          current += next1;
          i++;
          if (!units[i + 1]) {
            syllables.push(current);
            current = '';
          }
          continue;
        }
      }

      if (!next1) {
        syllables.push(current);
        current = '';
      } else if (isVowel(next1)) {
        // Dua vokal berurutan yang bukan diftong (mis. bu-ah, ka-in)
        syllables.push(current);
        current = '';
      } else if (!isVowel(next1) && next2 && isVowel(next2)) {
        // V-K-V -> potong sebelum konsonan (ma-kan, bu-nga)
        syllables.push(current);
        current = '';
      } else if (!isVowel(next1) && next2 && !isVowel(next2)) {
        // V-K-K-V -> cek apakah K-K adalah gugus konsonan (kluster)
        if (next3 && isVowel(next3) && clusters.includes(next1 + next2)) {
          syllables.push(current);
          current = '';
        } else if (!next3) {
          // Konsonan ganda di akhir kata tetap bergabung
        } else {
          current += next1;
          i++;
          syllables.push(current);
          current = '';
        }
      }
    }
  }

  if (current) {
    if (syllables.length > 0 && ![...current].some(isVowel)) {
      syllables[syllables.length - 1] += current;
    } else {
      syllables.push(current);
    }
  }
  return syllables;
}

// Pemeriksa heuristik agar hanya kata dasar (lema KBBI tanpa imbuhan) yang lolos
const KATA_DASAR_PENGECUALIAN = new Set([
  'melati','merpati','pelangi','perahu','perut','petani','sepatu','senyum','seragam','sepeda','sekolah','semangat',
  'kelapa','keluarga','kelinci','kertas','kereta','keranjang','kemarin','kembali','beranda','bendera','cerita',
  'teratai','telepon','pemuda','pemudi','pelita','peluru','peluh','peluk','pelat','pekat','pekan','peka',
  'beras','berat','berani','beruang','beruk','beringas','beringin','bersih','bersin','berita','berkat','berlian',
  'mentah','mentega','menteri','mentimun','menara','menantu','menang','menit','merah','merak','merana','merdeka',
  'terang','teras','terbang','terbit','teriak','terima','terjal','terjun','terkam','terkapar','ternak','teropong',
  'segar','segel','segera','sehat','sejuk','sekam','sekat','sekop','selada','selam','selamat','selang','selat',
  'selatan','selempang','selendang','selera','selesai','selidik','selimut','selisih','selokan','seluruh','semak',
  'sembah','sembilan','sembuh','sembunyi','semen','sementara','semesta','sempit','semprot','sempurna','semua','semut',
  'senam','senang','senapan','sendawa','sendi','sendiri','sendok','sengaja','sengat','sengit','sengsara','seni',
  'senja','senjata','sentuh','sepakat','sepi','serakah','serambi','serang','serangga','serap','serat','serba',
  'serbu','serdadu','seret','serigala','sering','serius','seruling','sesak','sesal','sesat','setan','setia',
  'setiap','setir','setrika','sewa','kelabu','keladi','kelahi','kelak','kelam','kelambu','kelamin','kelana',
  'kelenjar','kelereng','keliling','keliru','kelompok','kelopak','keluar','keluh','kemarau','kemas','kembang',
  'kembar','kemeja','kemenyan','kemudi','kemudian','kemuning','kena','kenal','kenang','kenari','kencang','kencing',
  'kendali','kendang','kendara','kendi','kendur','kening','kental','kentang','kentut','kenyang','kepala','keping',
  'kepiting','kepompong','kepung','kera','kerabat','kerah','kerak','keramat','keramik','keran','kerang','keras',
  'keraton','kerbau','kerdil','keren','kering','keringat','keripik','keris','kerja','kerling','kerongkongan',
  'keropok','keropos','kerucut','kerudung','keruh','kerumun','kerupuk','kerut','kesal','kesan','kesat','ketam',
  'ketan','ketat','ketawa','ketela','ketiak','ketika','ketimun','ketombe','ketoprak','ketua','ketuk','ketumbar','ketupat'
]);

function isLikelyRootWord(word) {
  if (!/^[a-z]{3,14}$/.test(word)) return false;
  if (KATA_DASAR_PENGECUALIAN.has(word)) return true;
  // Tolak pola imbuhan produktif bahasa Indonesia
  if (/^(meng|meny|mem|men|me|peng|peny|pem|pen|ber|bel|ter|per|pel|ke|se|di)/.test(word)) return false;
  if (/(kan|an|i|lah|kah|tah|pun|ku|mu|nya)$/.test(word) && word.length > 5) return false;
  return true;
}

// Korpus kosakata dasar KBBI A–Z (dapat ditambah bebas; otomatis difilter & dipenggal)
const RAW_KBBI_ROOTS = `
abad abadi abah abai abang abar abdi abjad abon absah absen abu acak acap acar acara acuh acung adab adat adegan adem adik adil adu aduk agama agar agen agung ahad ahli aib air ajaib ajak ajal ajang ajar aji aju akad akal akar akhir akhlak aki akik akrab aksi aktif aktual aku akurat alam alamat alami alang alap alas alat album alergi algojo alias alibi alih alim alinea alir alis alit alkali alkohol almanak almari alpa alpukat alu alun alur amal aman amanah amanat amandel amarah amat ambang ambil ambisi amblas ambrol ambruk ambu ameba amis ampas amplop ampuh ampun amuk anak ancaman ancang anda andai andal andong aneh aneka angan anggap anggar anggauta angguk anggun anggur angin angka angkasa angkat angker angklung angkot angkuh angkut angsa angsur aniaya anjing anjung anjur antam antar antariksa antena anteng anti antik anting antre anugerah anus anut anyam anyir apa apak apel apes api apik apit apotek apung arah arak arang arca area arena arif arit arloji armada aroma arsip arsitek arti artis arus arwah asa asah asal asam asap asar asas asbak asbes asih asin asing asli asma asmara aspal aspek asrama asri asuh asumsi atap atas atau atlet atom atur aula aum aura aurat aus awak awal awam awan awas awet ayah ayak ayam ayan ayom ayu ayun azab azan
babat babi baca bacok badai badak badan badut bagai bagan bagi bagus bahagia bahak bahan bahas bahasa bahaya bahu baik baja bajak bajing baju bakal bakar bakat bakau baki bakmi bakso bakti baku bakul balai balap balas balerina balet balik baling balok balon balsem balu balut bambu banci bandar bandel banding bandit bando bandul bangau bangga bangkai bangkit bangkrut bangku bangsa bangsal bangun banjir bank bantah bantai bantal banteng banting bantu banyak bapak bara barang barat baring baris baru basah basi baskom basmi basuh bata batak batal batang batas baterai batik batin batok batu batuk bau bawa bawah bawang bayam bayang bayar bayi bebas bebek beban becak beda bedah bedak bedil beduk begal begini begitu bejana bejat bekal bekam bekas beku bela belah belajar belalang belanja belas belati belenggu belerang beli belia belimbing beling belit beliung belok belum belut benah benak benalu benam benar bencana benci benda bendera bendung bengis bengkel bengkok benih bening bensin bentak bentang benteng bentrok bentuk benua berani beras berat beres berhala beri beringin berita berkah berkas berkat berlian bersih bersin beruang beruk besar besi besok betah betina betis beton betot betul biasa biaya bibir bibit bicara bidak bidan bidang bidik biduan bijak biji bikin biksu bila bilah bilang bilik bimbang bimbing bina binasa binatang bincang bingung bintang biola biru bisa bisik bisnis bisu bisul blok bobol bobot bocah bocor bodoh bohong boikot bokong bokor bola boleh bolong bolos bolu bom bon boneka bongkar bongkok bonus bopeng bor borok borong boros bosan botak botol boyong brankas bros buah buai bual buana buang buas buat buaya bubar bubuh bubuk bubung bubur bubut budak budaya budi bugar buih bujang bujur buka bukan bukit bukti buku bulan bulat bulu buluh bumbu bumi buncis bundar bunga bungkam bungkus bunglon bungsu bunuh bunyi buram buru buruh buruk burung busa busuk busur buta butir butuh buyar
cabai cabak cabang cabik cabul cabut cacah cacar cacat caci cacing cadang cadar cadas cahaya cair cakap cakar cakram cakrawala calon camat cambuk campak campur canda candi candu canggih cangkir cangkul cantik capai capek capung cara cari carik cat catat catur cawan cebok cebong cebur cecak cecer cedera cegah cegat cek cekak cekal cekam cekatan cekcok cekik cekung cela celah celaka celana celeng celup cemara cemas cemburu cemerlang cemooh cempaka cendana cendawan cendekia cendol cengeng cengkeram cengkih cepat cerah ceramah cerdas cerdik cerek ceri ceria cerita cermat cermin cerna ceroboh cerobong cerpen ceruk cetak cetek cicak cicil cicip ciduk cincang cincin cinta cipta ciri cita citra cium ciut coak coba cocok cokelat colok comblang comel compang condong congkak congkel contoh copet copot cor corak coret corong cuaca cuci cucu cucuk cucur cuek cuka cukai cukil cukup cukur culas culik cuma cumbu cumi curah curam curang curi curiga cuti
dada dadak dadar dadu daerah daftar dagang daging dagu dahaga dahak dahan dahi dahsyat dahulu dai daki dalam dalang dalih dalil damai damar dampak danau dandan dangdut dangkal dansa dapat dapur dara darah darat darma darurat dasar dasi datang datar daun daya dayung debu debat debur decak dedak dedikasi defisit degup dekam dekap dekat deklamasi dekorasi delegasi delima delman demam demi demikian demo demokrasi dempet denah denda dendam dengar dengki dengkul dengkur dengung denyut depan derajat deras deret derita derma dermaga desa desah desak desas desau desing desir detak detik dewa dewan dewasa dia diagona diagram dialek dialog diam diameter dian diare didik digital dikit diktat dikte dilema dimensi dinamis dinas dinding dingin dini dinosaurus diploma diplomasi direktur dirgahayu diri disiplin diskusi distributor diva doa dobel dobrak dodol dogma dokter dokumen dolan domba dompet donasi donat dongeng dongkol dongkrak donor dorong dosa dosen dosis drama drastis drum dua dubur duda duduk duga duit duka dukuh dukun dukung dulang dulu dunia dupa duplikat durhaka duri durian dusun duta duyung
ebonit edan edar edisi edit edukasi efek efektif efisien ego egois ejek ekor ekonomi ekosistem eksperimen eksplorasi ekspor ekspres ekspresi ekstrak ekstrem elak elang elastis elegan elektrik elektronik elok elus emas ember embun embus emosi empat empedu empuk enak enam encer endap endus energi enggan engsel entah enteng enzim episode era erat erosi erupsi esa esai esok etalase etika etnis evakuasi evaluasi evolusi
faedah fajar fakta faktor fakultas fana fanatik fantasi farmasi fasih fasilitas fatal fatwa fauna favorit februari fenomena feri festival figur fikih fiksi film filsafat filsuf filter final fisik fisika fitnah fitrah flora flu fokus fondasi formal format formulir forum fosfat fosfor fosil foto fotokopi frekuensi frustrasi fungsi fungsional
gabah gabung gabus gada gadai gading gadis gado gaduh gagah gagak gagal gagang gagap gagas gaharu gaib gairah gajah gaji galah galak galaksi galang galau galeri gali galon galur gambar gamblang gamelan gamis gampang ganas ganda gandum gang ganggu ganjal ganjar ganjil ganti gantung gapai gapura garam garang garansi garap garasi garis garong garpu garu garuda garuk gas gasing gatal gaul gaun gawang gawat gaya gayung gebrak gedung gegabah gejala gejolak geladak gelagat gelang gelap gelar gelas gelatik geledah gelegar gelembung geleng geli geliat gelincir gelisah gelombang gelora geluduk gelung gelut gema gemar gemas gembala gembira gembok gembong gembung gembur gemerlap gemetar gempa gempar gempur gemuk gemuruh gen genang genap gencatan gencar gendang gendong gendut generasi geng genggam gengsi genit genius gentar genteng genting gerah geraham gerai gerak geram gerangan gerbang gerbong gerebek gereja gergaji gerhana gerigi gerilya gerimis gering gerit gerobak gerombol gerowong gersang gertak gerutu gesek geser gesit getah getar getas getol giat gigi gigih gigil gigit gila gilas giling gilir gincu ginjal girang gitar gizi global glosarium goa gobak goblok gocoh goda godok gojek golok golongan gombal goncang gondok gondol gondrong gong gonggong goni gontai goreng gores gorila gosip gosok gosong gotong goyah goyang gradasi grafik gram granat gratis gravitasi grosir gua gubah gubernur gubuk guci gudang gudeg gugat gugup gugur gugus gula gulai gulat guling gulung gumam gumpal guna guncang gundah gundik gundul gunting guntur gunung gurau gurih gurindam gurita guru gurun gusar gusi gusti guyon guyub guyur
habis habitat hablur hadang hadap hadiah hadir hafal hai haid hajar hajat haji hak hakikat hakim hal halal halaman halang halau halilintar halte haluan halus halusinasi hama hamba hambar hambur hamil hampa hampar hampir hancur handai handal handuk hangat hangus hantam hantar hantu hanya hanyut hapus hara haram harap hardik harga hari harimau harkat harmoni harmonika harmonis harta harum harus hasil hasrat hasut hati haus hawa hayal hayat hebat heboh hela helai helikopter helm hemat hembus hendak hening hentak henti heran heroik hewan hias hiba hibah hibur hidang hidayah hidrogen hidung hidup hierarki hijau hijrah hikayat hikmah hilang hilir himbau himne himpun hina hindar hinggap hingga hirau hiruk hisap hitam hitung hiu hobi honor hormat hotel hubung hujan hukum hulu huni hunus huruf hutan hutang
iba ibadah ibarat iblis ibu ide ideal identik identitas ideologi idiom idola iga igau ijazah ijuk ikal ikan ikat ikhlas ikhtiar ikhtisar iklan iklim ikrar ikut ilham ilmiah ilmu ilusi ilustrasi imajinasi imam iman imbal imbang imbau imbuh imitasi imlek impas impian impor imun imut inai inang inap incar inci indah indeks indikator individu indra induk industri infeksi inflasi info informasi infrastruktur ingat ingin ingkar ingus ini injak injeksi injil inovasi input insaf insan insang insentif insinyur inspeksi inspirasi instalasi instan instansi insting institusi instruksi instrumen intai intan integral integrasi integritas intelek intelektual intelijen intens intensif interaksi interaktif interior internasional internet interupsi interval intervensi inti intim intimidasi intip intonasi intuisi invasi inventaris investasi izin
jabat jadi jadwal jaga jagad jagal jagat jago jagung jahat jahe jahil jahit jajah jajak jajal jajan jajar jaka jaket jaksa jala jalak jalan jalang jalar jalin jalur jam jamaah jamah jamak jambak jamban jambang jambu jambul jamin jampi jamu jamur janda jangan janggal janggut jangka jangkau jangkit jangkrik jangkung janin janji jantan jantung januari janur jarak jarang jari jaring jarum jasa jasad jasmani jati jatuh jauh jawa jawab jawara jaya jazirah jebak jebol jeda jejak jejal jelas jelata jelatang jelek jeli jelita jelma jembatan jempol jemput jemu jemur jenaka jenazah jendela jenderal jenggot jengkal jengkel jengkol jenguk jenis jenius jenjang jenuh jepit jera jeram jerami jerat jerawat jerih jering jerit jernih jeruk jerumus jet jewer jidat jihad jijik jika jilat jilid jimat jinak jingga jiplak jiwa jodoh joget joki jongkok jorok jua jual juang juara jubah judi judul juga jujur juli juluk julur jumat jumlah jumpa jungkir junjung juragan jurang juri jurnal jurnalis juru jurus justa justru juta
kabar kabel kabin kabinet kabisat kabur kabus kabut kaca kacang kacau kadal kadang kadar kader kado kafan kafe kafilah kafir kaget kagum kail kain kaisar kait kakak kakek kaki kaku kalah kalajengking kalang kalap kalau kalbu kaldu kalem kalender kaleng kali kaliber kalimat kalium kalkulasi kalkulator kalong kalori kalung kamar kambing kambuh kamera kami kamis kampanye kampung kampus kamu kamus kanan kancah kancil kancing kandas kandidat kandung kangen kangkung kanguru kanibal kanker kanopi kantin kantong kantor kantuk kanvas kaos kapak kapal kapas kapasitas kapok kapsul kapten kapuk kapur karam karang karantina karat karate karbohidrat karbon karcis kardus karena karet kargo karib karikatur karir karisma karma karnaval karpet karsa kartu kartun karung karunia karya karyawan kasar kasasi kasat kasau kaset kasih kasino kasir kasta kasti kasur kasus kata katak katalog katalis katarak kategori katolik katrol katun katup kau kaum kaus kawah kawal kawan kawasan kawin kaya kayak kayal kayang kayu kebal kebas kebaya kebiri kebun kebut kecam kecambah kecap kecapi kecewa kecil kecimpung kecoak kecoh kecuali kecubung kecup kecut kedai kedelai kedip kedok kedondong keduduk kedung kehendak kejam kejang kejap kejar keji kejora keju kejujuran kejut kekal kekang kekar kekasih kekeh kelabak kelabang kelabu keladi kelahi kelakar kelam kelambu kelamin kelana kelapa kelas keledai kelelawar kelemahan kelenjar kelereng keliling kelinci keliru kelompok kelopak keluar keluarga keluh kemah kemarau kemarin kemas kembali kembar kembara kembung kemeja kemenyan kemiri kemis kemoceng kempis kemudi kemudian kemuning kena kenal kenang kenari kencana kencang kencing kendala kendali kendang kendara kendi kendur kening kental kentang kentut kenyal kenyang keok keong kepak kepal kepala kepalang kepang kepik keping kepiting kepompong kepung kera kerabat kerah kerak keramat keramik keran kerang keranjang kerap keras keraton kerbau kerdil keren kereta kering keringat keripik keris kerja kerling kerok keroncong kerongkongan keropos kerucut kerudung keruh kerumun kerupuk kerut kesal kesan kesat kesturi ketam ketan ketat ketawa ketela ketiak ketika ketombe ketoprak ketua ketuk ketumbar ketupat khabar khalayak khalifah khas khasiat khatam khatulistiwa khawatir khayal khazanah khianat khidmat khilaf khitan khotbah khusus khusyuk kiai kiamat kian kias kiat kibar kiblat kicau kidal kidung kijang kikir kikis kikuk kilang kilap kilas kilat kilau kilo kilogram kilometer kimia kimono kincir kini kipas kira kirab kirim kiri kisah kisi kismis kisruh kita kitab kiu kiwi klaim klakson klarifikasi klasifikasi klasik klausul klien klik klimaks klinik klise klub knalpot koalisi koboi kocak kocok kode kodok kodrat koefisien koin kokoh kokok kolaborasi kolam kolega koleksi kolektif kolektor kolera kolesterol kolom kolonel kolong koloni kolonial kolonisasi kolor kolot koma komandan kombinasi komedi komentar komersial komet komik komisi komitmen komoditas komodo kompak kompas kompetisi komplain kompleks komplemen komplet komplikasi komplot komponen kompor kompos komposisi komprehensif kompres kompromi komputer komunikasi komunitas konde kondisi kondom konduktor koneksi konferensi konflik kongres kongsi konkrit konon konsekuensi konsensus konsentrasi konsep konser konservasi konsisten konsolidasi konsonan konspirasi konstan konstitusi konstruksi konsultasi konsumen konsumsi kontak kontan kontemporer konten kontes konteks kontinen kontinu kontra kontraksi kontraktor kontras kontribusi kontrol kontroversi konvoi koordinasi koordinat koper koperasi kopi kopiah kopling kopral koran korban korek koreksi korelasi koresponden koridor kornea korporasi korupsi koruptor kosa kosakata kosong kostum kota kotak kotor koyak krayon kreasi kreatif kreativitas kredibilitas kredit krem kremasi kriminal krisis kristal kristen kriteria kritik kritis kronis kronologi kroto krusial kuah kuak kuala kuali kualitas kuantitas kuap kuas kuasa kuat kubah kubang kubik kubis kubu kubur kubus kucing kuda kudis kudung kudus kue kuil kuitansi kuku kukuh kukus kuliah kuliner kulit kulkas kuman kumbang kumis kumpul kumuh kumur kunang kunci kuncup kuning kunjung kuno kuntum kunyah kuota kupas kuping kupon kupu kurang kurap kuras kurban kurikulum kurir kurma kursi kursus kurung kurus kurva kusam kusen kusir kusta kusut kutang kutik kutil kutilang kutip kutu kutub kutuk kutut
laba labah labak label labil laboratorium labrak labu labuh lacak laci lacur lada ladang laden lading lagu laguna lahan lahar lahir laici laik lain lajang laju laknat lakon laksana laku lalai lalang lalap lalat lali lalim lalu lama lamar lambai lamban lambang lambat lambung lampau lampias lampion lampir lampu lamun lancar lancip lancong lancung landa landai landak landas langgam langgan langgar langgeng langit langkah langka langlang langsat langsung lanjur lanjut lantai lantang lantar lantas lentera lantik lantun lantung lap lapak lapang lapar lapis lapor lapuk lara larang laras lari laris larung larut las laskar latihan latar latih lauk laung laut lawak lawan lawas lawat layak layan layang layap layar layat layu lazim lebah lebai lebak lebam lebar lebaran lebat lebih lebur lecek lecet leci ledak ledek ledeng lega legal legenda legiun leher lekas lekat lektur lekuk lelah lelaki lelang lelap lele leleh lelet leluasa lelucon lem lemah lemak lemari lemas lembab lembaga lembah lembap lembar lembayung lembek lembing lembu lembur lembut lempeng lempar lempung lena lencana lencir lendir lengan lengang lengas lenggak lenggok lengkap lengkeng lengket lengking lengkung lengos lenguh lenyap lepas lepuh lerai lereng les lesbi lestari lesu lesung letak letih letnan letup letus lewat lezat liang liar liat libas libat liberal libur licik licin lidah lidi lift liga ligamen lihat liku lila lilin lilit lima limau limbah limpah limpa limun lincah lindung linear linen linggis lingkar lingkup linglung linguistik lini lintah lintang lintas linu lipan lipas lipat lipstik liput lirih lirik liris lisensi listrik lisu liter literasi liturgi liur liwat loba lobak lobi lobster locot lodeh logam logaritma logat logika logis logistik logo loh loji lokal lokasi loket lokomotif lolos lomba lombok lompat loncat lonceng longgar longsor lonjak lonjong lontar lontong loreng lorong losmen loteng lotere lowong loyal loyang luang luap luar luas lubang luber lubuk lucu ludah ludes luhur luka lukis luluh lumat lumbung lumer lumpuh lumpur lumrah lumut lunak lunas luncur lunglai lungsur lunjur luntur lupa luput lurah lurik lurus lusin lusuh lutung lutut luwes
maaf mabuk macam macan macet madah madani madrasah madu maestro mafia magang magma magnet magrib maha mahabintang mahaguru mahakuasa mahal mahar maharaja mahasiswa mahasiswi mahir mahkamah mahkota mahligai main majalah majelis majemuk majikan maju makalah makam makan makar makaroni makcomblang makelar maki makin maklum makmur makna makro maksimal maksimum maksud mala malaikat malam malang malapetaka malaria malas malih maling malu mama mamah mamalia mampir mampu mampus mana manajer manasik mancanegara mancung manda mandala mandi mandiri mandor mandul manfaat mangga manggis manggung mangkat mangkir mangkuk mangsa mani mania manifestasi manik manipulasi manis manja manjur mantap mantel mantan mantra mantri manusia manuskrip map mapan marah marak maraton marga margarin mari marinir maritim markas marmer martabak martabat martil marwah masa masak masalah masam masif masjid maskapai masker maskot massa masuk masyarakat mata matahari matang materi matematika mati matoa matriks mau maulid maung maut mawar mawas maya mayang mayat mayor mayoritas mayur mazhab mebel medali medan media mediasi medis meditasi medium mega megah meja mekar melankolis melar melarat melati melayu meleset melinjo melodi melon melotot melulu memar mempan mempelai menang menantu menara mencret mendung menga mengapa mengerti mengi mengkal mengkudu menit menjangan mentah mentega menteri mentimun mentok mentol mentor menu meong merah merak merana merang mer merbau mercon merdeka merdu merek mereka merem meriah meriam merica merinding merpati mertua mesin meski mesra mestika mesum metafora metal metamorfosis meteor meter metode metrik metropolitan mewah mi migran migrasi mihrab mika mikro mikroba mikrofon mikroskop mil miliar milik militer mimbar mimi mimik mimpi minat mineral minggu minim minimal minimum minor minoritas minta minum minyak mirip miris misai misal miskin misteri misterius mistik mistis mitos mitra mobil modal mode model moderat modern modifikasi modis modul modus moga mogok mohon molekul momen momentum moncong mondok monitor monolog monopoli monoton monster monumen monyet moral morfem morfin mosaik motif motivasi moto motor moyang muai muak mual mualaf muara muat mubah mubazir muda mudah mudarat mudi mudik mufrad mufti muhajirin mujair mujarab mujur muka mukadimah mukena mukim mukjizat mukmin mula mulai mulia mulsa multi multivitamin muluk mulur mulus mulut mumbang mumet mumi mumpung munafik muncul mundur mungil mungkar mungkin mungkir muntah murah murai mural muram murid murka murni murung musang museum mushaf musik musikus musim musisi muslihat muslim musnah mustahil mustajab musuh musyawarah musyrik mutakhir mutasi mutiara mutilasi mutlak mutu
nabati nabi nada nadar nadi nadir nafas nafkah nafsu naga nahas nahwu naik najis nakal nakhoda nalar naluri nama namun nanah nanar nanas nangka nanti napas napi narapidana narasi narasumber narkoba narkotika nasabah nasi nasib nasional nasionalis nasionalisme naskah nasrani natal natrium naung navigasi nawala nazar negara negarawan negasi negatif negeri negosiasi nekad nekat nektar nelayan nenek neon neraca neraka nestapa neto netral neutron nganga ngantuk ngarai ngaung ngeri ngiang ngilu ngomong niaga nian niat nifas nihil nikah nikel nikmat nila nilai nilam nilon ninabobo ningrat nipah nipis nirkabel nirlaba nirmala nirwana nisan nisbi niscaya niskala nista nitrogen noda nol nomaden nominal nominasi nomor nona nonstop norma normal normatif nostalgia not nota notaris notasi novel novelis november nuansa nubuat nugraha nuklir nur nurani nuri nusa nusantara nutrisi nyai nyala nyali nyaman nyamuk nyana nyanyi nyaring nyaris nyata nyawa nyenyak nyeri nyiur nyonya
oase obat obeng objek objektif obligasi obor obral obrol observasi obsesi odong ogah ojek oknum oktaf oktober okultisme olah olahraga olak oleh oles oli olimpiade olok ombak omel omelet omong ompol ompong omzet onak onar oncom onderdil ongkos opah opak opera operasi operator opini opium oposisi optimal optimis optimum oral orang orasi orator orbit orde order ordinat organ organik organisasi organisme orgasme orientasi orisinal orkestra ornamen orok ortodoks otodidak otomatis otonom otonomi otopsi otoritas otoriter otot oval ovulasi
pabean pabrik pacar pacat paceklik pacu pacul pada padahal padam padan padang padat padi padu paduka pagar pagelaran pagi pagoda pagut paha pahala paham pahat pahit pahlawan pailit pajak pajang pakai pakar pakat paket pakis paksa paksi pakta paku pala palang palem paling palsu palu palung paman pamer pameran pamflet pamit pamong pamor panah panas panca pancang pancar panci pancing pancung pancur panda pandai pandak pandan pandang pandemi panduan panen pangan panggang panggil panggul panggung pangkal pangkas pangkat pangku panglima pangsa panik panitia panjang panjat panji pankreas panorama pantai pantang pantas pantat pantau panti pantul pantun papa papan papar papat papaya para parabola parade paradigma paradoks parafin paragraf parah paralel parameter parang paras parasit parasut parau pare parfum pari pariwisata parkir parlemen parodi paron partai partikel partisi partisipasi partner paru paruh parut pasah pasak pasal pasang pasar pasca pasif pasir paskah pasok paspor pasrah pasta pastel pasti pastor pasu pasukan pasung patah paten pati patih patok patologi patroli patron patuh patuk patung patut paus paut pawai pawang paya payah payau payung pecah pecal pecat pecel peci pecut pedal pedang pedas pedati pedih pedoman peduli pegal pegang pegas pegawai pejal pejam peka pekak pekan pekat pekerti pekik pelabuhan pelan pelana pelangi pelat pelatuk pelihara pelik pelikan pelipis pelir pelit pelita pelopor pelor pelosok pelotot peluang peluh peluit peluk pelumas peluru pemadam pemandu pembaca pembantu pembawa pembela pembeli pemberi pembuat pembuka pemula pemuda pemudi pena penat penawar pencak pencari pencuri pendam pendapa pendapat pendek pendekar pendeta pendidik pendingin pendiri penduduk pengacara pengajar pengaman pengantin pengarang pengaruh pengasuh pengawas pengemudi pengeras pengetahuan penggemar penghuni pengrajin pengusaha penguasa penjaga penjara penjuru pensiun pentas penting pentung penuh penyair penyu penyuluh pepatah pepaya perabot peraga perah perahu perak peran perang perangkap perangkai perangkat perangko peras perawan perban perbatasan perbuatan percaya percik percuma perdana perempuan pergaulan pergi perguruan perhati perhiasan peribahasa pribadi perigi perihal periksa perilaku perintah perintis periode perisai peristiwa periuk perjanjian perkara perkasa perkawinan perkiraan perkotaan perkumpulan perlawanan perlu permadani permai permaisuri permainan permata permen permisi permukaan pernyataan pernikahan perompak perpustakaan persada persahabatan persaingan persamaan persatuan persembahan perseroan persetujuan persiapan persoalan personel perspektif pertama pertambangan pertanda pertandingan pertanian pertahanan pertelevisian pertemuan pertolongan pertumbuhan perumahan perubahan perumpamaan perunggu perut perwira pesaing pesan pesawat pesiar pesisir pesona pesta peta petahana petai petak petaka petani peternak peti petik petir petuah petualang petunjuk piagam piala piara piatu piawai picu pidato pihak pijak pijar pijat pikat piket pikir piknik pikul pikun pilar pilih pilin pilu pimpin pinang pincang pindah pindang pinggan pinggang pinggir pinggul pingit pingsan pinjam pinta pintar pintas pintu pipa pipi pipih pipit piramida piring pirsa pisah pisang pisau pita pitam piutang planet plastik pleno plester pojok pokok pola polah polda poles polisi politeknik politik polong polos polusi pompa pondasi pondok ponsel pontang populer porak pori porsi portal porselen pos posisi positif poskamling poster potensi potong potret prabayar praduga prajurit prakarsa praktek praktik praktis pramu pramugari pramuka prangko prasangka prasasti prasejarah prasyarat predikat prediksi prefiks preman premi premium presiden prestasi pretensi pria pribumi prihatin prima primer prinsip prioritas prisma privasi pribadi produk produksi produktif profesi profesional profil program progresif proyek prosedur proses prosesi provinsi provokasi proyektor puas puasa puisi puja puji pukat pukau pukul pula pulang pulas pulau pulih pulpen puluhan pulung pulut punah puncak pundak punggung pungut punuk punya pupuk pupur pupus pura purba purna purnama pusaka pusar pusat pusing puskesmas pustaka putar putih putik putra putri putus puyuh
raba rabu rabun racik racun radang radar radiasi radikal radio radius raga ragam ragi ragu rahang rahasia rahim rahmat rai raih raja rajah rajawali rajin rajuk rajut rak rakaat rakit raksasa rakus rakyat ralat ramah ramai ramal rambah rambu rambut rami rampas ramping rampok rampung ramu ranah rancang rancu randu rangga rangkai rangkak rangkap rangkas rangkul rangkum rangsang ranjang ranjau rantai rantang rantau ranting rapal rapat rapi rapuh rasa rasio rasional rasis rasuk rasul rata ratap ratu raung raut rawa rawan rawat raya rayap rayu razia reaksi reaktor realis realisasi realisme realitas rebah reboisasi rebus rebut receh reda redaksi redam redup referensi refleks refleksi reformasi regang regenerasi regional regu regulasi rehab rehabilitasi reka rekam rekan rekening rekor rekreasi rekrut rektor rel rela relai relaksasi relasi relatif relawan relevan relief religi religius relung remaja remah remang remaja rembuk rembulan rempah remuk renang rencana renda rendah rendam renggang renggut renik rentan rentang rentenir rentet renung repot reproduksi republik reputasi resah resap resep resensi resesi resmi resolusi resonansi resor respon responsif restoran restu resume retak retorika retur reuni revisi revolusi rezeki ria riak riang riba ribu ribut ricuh rida ridho rimba rimbun rinci rindang rindu ringan ringkas ringkik ringkus rintangan rintih rintik rintis risalah risau riset risiko riuh riwayat robek roboh robot roda rogoh roh rohani rohaniwan roket rokok roma roman romantis rombak rombeng rombongan rompi romusa rona ronda rongga rongrong rontok rosot rotan rotasi roti royalti ruam ruang ruap ruas rubah rubrik rubuh rugi ruh rujuk rukun rumah rumit rumpun rumput rumus runcing runding runduk rungkad runtuh runtut rupa rupiah rusa rusak rusuh rusuk rute rutin
saat sabar sabda sabet sambil sabit sablon sabtu sabun sabung sabut sadap sadar sadis safari sagu sah sahabat sahadat saham sahih sahur sahut saing sajak saji sakelar saking sakit saksama saksi sakti saku salah salak salam saldo saleh salib salin saling salju salon saluran salut sama samar sambal sambar sambil sambung sambut samir sampah sampai sampan samping sampo sampul samudra samun sana sandang sandar sandera sandi sanding sandiwara sanga sangat sangga sanggar sanggup sangka sangkal sangkar sangkur sangkut sangsi sanksi santai santan santap santri santun sapa sapi sapu saraf saran sarang sarap sarapan sarat sarden sari saring sarjana sarung sasar sastra sate satria satu satwa saudara saudagar sauh saus sawah sawi saya sayap sayat sayembara sayur sebab sebar sebel sebentar seberang sebut sedan sedang sedap sedekah sederhana sedia sedih sedikit sedot seduh segala segan segar segel segera segi sehat sejahtera sejarah sejuk sekam sekat sekedar sekian sekitar sekolah sekop sekretaris seks seksi sektor sekutu sel sela selada selai selalu selam selamat selang selaput selasa selat selatan selebriti seledri selempang selendang selenggara selera selesai selidik selimut selingkuh selip selir selisih selokan selongsong selop selot selulosa selundup seluncur selurah seluruh semadi semai semak semangat semangka semarak semat sembah sembarang sembelih sembilu semboyan sembuh sembunyi sembur semen sementara semesta semi seminar semir sempat sempit sempoa semprot sempurna semua semut senam senang senapan senar senat senda sendawa sendi sendiri sendok seng sengaja sengal sengat sengau senggang sengit sengketa sengsara seni seniman senja senjata senonoh sensasi sensor sensus sentak sentigram sentimeter sentosa sentral sentuh senyap senyum sepak sepakat sepat sepatu sepele seperti sepi seprai september sepuh sepupu seragam serah serak serakah seram serambi serampang serang serangga serani serap serat serba serbet serbu serdadu seret serial serigala sering serius serobot serombong serong serpih serta sertifikat seru seruling seruni sesak sesal sesat sesuai setan setara setel setem setia setiap setir setrika setuju sewa sial siam siang siap siar siasat sibuk sidang sidik sifat sigap sigung sihir sikap sikat siklus siksa siku sila silam silang silap silat silau silih silikon silinder silsilah siluman simak simbol simpati simpang simpel simpul simulasi simultan sinar sindir singa singgah singgasana singgung singkat singkir singkong sini sinis sinkron sinonim sintaksis sintesis sinyal sipil sipit siput siram sirih sirik sirip sirna sisa sisi sisih sisik sisip sisir sistem siswa sita sitrun situasi skala skandal skenario sketsa skor skripsi slalom slogan smes soal sobat sobek soda sodok sofa sogok sokong solek solidaritas solid soliter solo solusi sombong sop sopan sopir sorak sore sorong sorot sosial sosialis sosialisasi sosialisme sosiologi sosok soto spanduk spasi spesial spesifik spekulasi sperma spidol spion spiritual sponsor spontan spora sport stabil stadion staf stamina standar stasiun statistik status stiker stok stop strategi stres struktur studi studio suaka suam suami suap suara suar suasana suatu subang subjek subuh subur suci sudah sudi sudut sufiks suhu suka sukar sukses suku sulam sulap suling sulit suluh sulung sulur sumbang sumbar sumbat sumber sumbing sumbu sumpah sumpit sumsum sumur sunah sunat sundul sungai sungguh sungkan sungkem sungkur sunting suntik sunyi supaya supir suram surat surau surga suri suruh surut survei surya susah susastra susila susu susuk susul susun susup susur susut sutera sutradara swasta swatantra sweter syahadat syahdu syahid syair syak syal syarah syarat syariat syarif syarikat syiar syukur syurga
taat tabah tabak tabel tabiat tabib tabir tablet tabrak tabu tabuh tabung tabur tadah tadi tafakur tafsir tagih tahan tahap tahi tahil tahniah tahu tahun tajak tajam taji tajuk tajur takar takbir takdir takhta takjub takluk taksir taktik takut talam talang talas tali talk talun tamak tamansari tamasya tamat tambah tambak tambal tambang tambat tampah tampak tampan tampar tampik tampil tampung tamu tanah tanak tanam tanda tandan tandang tandas tanduk tandus tangan tangga tanggal tanggap tangguh tanggul tanggung tangis tangkai tangkal tangkap tangkas tangki tangkis tangkul tangkup tangkur tangsel tani tanjak tanjung tanpa tantangan tanya tapa tapai tapak tapal tapi tapis taplak tara taraf tarah tarak tarekat tari tarik taring taruh taruk tarung tas tasbih tasik tata tatak tatap tatih tating tato tau tauco taufik tauge tauhid taukua tauladan taun taurat taut tawa tawan tawar tawas tawon tayang tayuh tebal tebang tebar tebas tebat tebeng tebing tebu tebus teduh tegak tegal tegang tegap tegar tegas teguh teguk tegur teh teka tekad tekak tekan tekap tekat tekek teken teker teki teknik teknisi teknologi teko tekokak tekong tekpis teks tekstil tekuk tekun tekur tela telaah teladan telaga telah telak telan telanjang telanjur telantar telapak telaten telepon teler telinga teliti telor teluk telungkup telunjuk telur teman tembaga tembak tembakau tembang tembel tembelang tembok tembuni tembus tempa tempah tempayan tempel tempelak temperamen tempik tempo tempoh tempoyak tempuh tempuling tempur tempurung temu tenaga tenang tenar tenda tendang tengadah tengah tenggang tenggara tenggelam tengger tenggorok tengik tengil tengkar tengking tengkleng tengkorak tengku tengkulak tengkurap tengok tengu tenis tenong tentang tentara tenteram tentu tenun tenung tepat tepi tepis tepuk tepung tera terajang teraju terak teral terang teras terasi teratai terawang terbang terbit teriak terigu terima teripang teritih teriyaki terjal terjang terjun terkam terkapar terka terminal termometer termos ternak terobos terompet terong teropong terowongan tertawa tertib terubuk terung terus terwelu tesis tesmak tetap tetas tetek tetes tewas tiada tiang tiap tiarap tiba tidak tidur tiga tikam tikar tiket tikung tikus tilam tilang tilik tim timah timang timba timbal timbang timbul timbun timpa timpang timpal timpuh timur timun tindak tindas tindih tinggal tinggi tingkah tingkap tingkat tingkil tingting tinja tinjau tinju tinta tionghoa tip tipis tipu tirai tiram tiran tiri tiris tirta tiru tisu titah titi titian titik titip titis tiup tobat toboggan togel toh tokek toko tokoh tokok tolak toleh toleransi tolol tolong tombol tombak tomboi tomat tong tonggak tongkang tongkat tongkol tongkrong tong sampah tonton topang topeng topi topografi torak toreh tornado torsi total toto towar tradisi tradisional tragis traktor transaksi transisi transit transmigrasi transparan transportasi trauma trayek trem tren trik trio trip trombon trombosit tropis trotoar tua tuah tuai tuak tualang tuan tuang tuas tuba tubi tubuh tubruk tuduh tudung tugas tugu tuhan tujuan tujuh tukang tukar tukik tulah tulak tulang tular tulas tulen tuli tulis tulus tuma tuman tumbal tumbang tumbuh tumbuk tumis tumor tumpah tumpang tumpas tumpeng tumpu tumpuk tumpul tunai tunak tunang tunas tunda tunduk tungau tunggal tunggang tunggu tunggul tungku tungkus tunjang tunjuk tuntas tuntun tuntut tupai turis turnamen turun turut tusuk tutup tutur tuyul
uang uap uar ubah uban ubar ubi ubin ubun ubur ucap ucus udang udara udel udik uduk udur uforia ugahari ugal ugem uger uget ugut uhui ujar uji ujud ujung ukas ukir uktab ukur ulah ulama ulang ular ulas ulat ulek ulet uli ulik ulin ulir ulit ulu ulung ulur umang umat umbai umbang umbar umbi umbra umbu umbuk umbul umbut umpama umpan umpat umpet umpil umrah umur unak unam uncang uncit uncu undak undan undang undi unduh undur unek unggah unggul unggun unggas ungka ungkai ungkal ungkap ungkil ungkit ungkur ungsi ungu unik uniseks unit universal universitas unjuk unjukan unjur unsri unsur unta untai untal untang unting untir untung untuk untut unyai upah upaya upeti upih upil urai urang urap uras urat urban urea urek urem uretra urgen urgensi uri urik uring urip urita urna urokrom urologi uruk urung urup urus urut usah usaha usai usang usap usia usik usil usir uskup usrek ustad ustaz usul usung usus usut utama utang utara utas utuh utus uyek uyung uzur
vagina vaksin vaksinasi vakum valensi valid validasi valuta vandel vanila vanili variabel variasi varietas vas vaskular vegetarian vegetasi vektor velg vena ventilasi verba verbal verifikasi versi vertikal vespa veteran veto via viabilitas viaduct vibrio video vignet vikariat vila vinil violis viral virga virgo virologi virtual virus visa visi visual vital vitamin vokal vokalis vokasi volfram voli volt voltase volume vonis voting vulkanik vulkanologi vulva
wabah wacana wadag wadah wadam waduk wafat wagelan wah wahai waham wahana wahid wahyu waisak waja wajah wajan wajar wajib wajik wakaf wakil waktu walafiat walah walau walang walet wali walimah waluh wangi wangsit wanita wara warak waranggana waras warga waris warkah warna warok warta wartawan waru warung wasiat wasit waspada wassalam watak watan watas wati wau wawancara wawas wayang wejangan weker welas wenang wening wereng wesel wewangian wibawa wicara widara widuri wigata wijaya wijen wiku wilayah windu wirama wiraswasta wirausaha wirid wisata wisatawan wisma wisuda witir wiyaga wiyata wol wortel wreda wudu wujud wukuf wulang wuluh wuwung
ya yahudi yakin yakni yakuza yamtuan yang yatim yayasan yel yodium yoga yogi yogyakarta yojana yuda yudikatif yudisium yulia yuris yurisdiksi
zabad zabarjad zabib zabur zadah zahid zaitun zakar zakat zalim zaman zamrud zamzam zarah zat zebra zeni zenit zero ziarah zib zigot zikir zina zindik zirah zodiak zohal zona zoofobia zoogeografi zoologi zoonosis zuhud zulhijah zulkaidah zuriat
`;

// Gabungkan kamus manual + korpus kata dasar otomatis tanpa duplikasi
const WORDS = (() => {
  const seen = new Set();
  const list = [];

  // 1. Masukkan daftar terkurasi terlebih dahulu
  for (const [word, syllables] of CURATED_WORDS) {
    const clean = word.trim().toLowerCase();
    if (!seen.has(clean)) {
      seen.add(clean);
      list.push([clean, syllables]);
    }
  }

  // 2. Masukkan kata dasar dari korpus KBBI
  const tokens = RAW_KBBI_ROOTS.split(/\s+/);
  for (const raw of tokens) {
    const clean = raw.trim().toLowerCase();
    if (!clean || seen.has(clean) || !isLikelyRootWord(clean)) continue;
    const syllables = splitSyllablesKBBI(clean);
    if (syllables.length > 0) {
      seen.add(clean);
      list.push([clean, syllables]);
    }
  }

  return list.map(([word, syllables]) => ({
    word,
    syllables,
    first: syllables[0],
    last: syllables[syllables.length - 1],
    count: syllables.length
  }));
})();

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
function tutorial(){openModal(`<h2>How to play ✎</h2><p><b>Shiritori</b> adalah permainan menyambungkan kata berdasarkan suku kata, bukan huruf terakhir.</p><ol><li>Bot mengirim kata pembuka.</li><li>Ambil suku kata terakhirnya untuk awal kata berikutnya. Contoh: <b>RAMBU → BUKU → KUDA</b> (BU → BU).</li><li>Gunakan kata dasar yang tersedia dan jangan mengulang kata dalam satu sesi.</li><li>Jawaban yang ditolak tidak masuk Used Words.</li></ol><p><b>Mode permainan</b><br>Latihan: tanpa timer dan tanpa RP.<br>Normal: 25 detik per jawaban, RP aktif.<br>Lanjutan: 15 detik, minimal 3 suku kata untuk jawabanmu.</p><p><b>RP:</b> 1–2 suku kata = 1 RP, 3 suku kata = 2 RP, lebih dari 3 = 3 RP.</p><p><b>Kartu:</b> Ganti Acak (25 RP), Ganti Pilihan (75 RP), Lewati (100 RP).</p>`);}
function shop(){const cards=CARD_INFO.map(c=>`<div class="shop-card"><div><b>${c.name}</b><small>${c.desc}</small><div><strong>📚 ${c.price} RP</strong></div></div><button data-buy="${c.id}" ${state.rp<c.price?'disabled':''}>Beli</button></div>`).join('');openModal(`<h2>Little Shop ✿</h2><p>Tukar Reading Point-mu dengan kartu bantuan.</p><div class="shop-list">${cards}</div><p>Saldo saat ini: <b>📚 ${state.rp} RP</b></p>`);document.querySelectorAll('[data-buy]').forEach(btn=>btn.onclick=()=>buyCard(btn.dataset.buy));}
function buyCard(id){const c=CARD_INFO.find(x=>x.id===id);if(state.rp<c.price){toast('RP kamu belum cukup.');return;}state.rp-=c.price;state.inventory[id]=(state.inventory[id]||0)+1;save();toast(c.name+' berhasil dibeli!');shop();}
function inventory(){const rows=CARD_INFO.map(c=>`<div class="inventory-card"><span>★ ${c.name}</span><b>${state.inventory[c.id]||0}x</b></div>`).join('');openModal(`<h2>My Bookshelf 📚</h2><p>Koleksi kartu kemampuanmu.</p><div class="inventory-list">${rows}</div>`);}
function skillMenu(){const cards=CARD_INFO.map(c=>`<button class="option-card" data-skill="${c.id}" ${!state.inventory[c.id]?'disabled':''}><b>${c.name} · ${state.inventory[c.id]||0}x</b><small>${c.desc}</small></button>`).join('');openModal(`<h2>Skill Cards ★</h2><p>Pilih kartu yang ingin digunakan.</p><div class="card-options">${cards}</div>`);document.querySelectorAll('[data-skill]').forEach(b=>b.onclick=()=>useCard(b.dataset.skill));}
function useCard(id){if(!state.inventory[id])return toast('Kartu tidak tersedia.');if(id==='skip'){state.skipArmed=true;closeModal();setHint();toast('Kartu Lewati aktif. Kartu dikonsumsi setelah jawaban valid.');return;}
  const options=candidates(state.botRequiredStart,false,false);if(!options.length){closeModal();toast('Tidak ada kata pengganti yang tersedia.');return;}
  if(id==='random'){replaceBotWord(pickRandom(options),id);return;}
  const choices=options.slice().sort(()=>Math.random()-.5).slice(0,3);openModal(`<h2>Pilih kata pengganti</h2><p>Pilih salah satu kata yang tersedia.</p><div class="candidate-list">${choices.map((w)=>`<button class="candidate" data-candidate="${w.word}">${w.word.toUpperCase()} · ${w.count} suku kata</button>`).join('')}</div>`);document.querySelectorAll('[data-candidate]').forEach(b=>b.onclick=()=>{const w=WORDS.find(x=>x.word===b.dataset.candidate);replaceBotWord(w,id);});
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
