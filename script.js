/* ===================== SCROLL THREAD ===================== */
const fill = document.getElementById("thread-fill");
const dot = document.getElementById("thread-dot");
function onScroll() {
  const h = document.documentElement;
  const scrolled = h.scrollTop;
  const max = h.scrollHeight - h.clientHeight;
  const pct = Math.min(100, (scrolled / max) * 100);
  fill.style.height = pct + "%";
  dot.style.top = pct + "%";
}
document.addEventListener("scroll", onScroll);
onScroll();

/* ===================== REVEAL ON SCROLL ===================== */
const revealEls = document.querySelectorAll(".reveal");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("in");
    });
  },
  { threshold: 0.03 },
);
revealEls.forEach((el) => io.observe(el));

/* ===================== HERO REVEAL ===================== */

const hero = document.getElementById("hero");
const heroVibe = document.getElementById("heroVibe");

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

let currentX = mouseX;
let currentY = mouseY;

const radius = 130;

hero.addEventListener("mousemove", (e) => {
  const rect = hero.getBoundingClientRect();

  mouseX = e.clientX - rect.left;

  mouseY = e.clientY - rect.top;
});

hero.addEventListener("mouseleave", () => {
  heroVibe.style.clipPath = "circle(0px at 50% 50%)";
});

hero.addEventListener("mouseenter", () => {});

function animateReveal() {
  currentX += (mouseX - currentX) * 0.09;

  currentY += (mouseY - currentY) * 0.09;

  heroVibe.style.clipPath = `circle(${radius}px at ${currentX}px ${currentY}px)`;

  heroVibe.style.clipPath = `circle(${radius}px at ${currentX}px ${currentY}px)`;

  heroVibe.style.willChange = "clip-path";

  requestAnimationFrame(animateReveal);
}

animateReveal();

/* ===================== QUOTE ROTATOR ===================== */
const quoteItems = document.querySelectorAll(".quote-item");

const quotePositions = [
  { top: "8%", left: "2%" },

  { top: "18%", left: "12%" },

  { top: "30%", left: "5%" },

  { top: "12%", left: "18%" },

  { top: "38%", left: "10%" },

  { top: "22%", left: "0%" },

  { top: "28%", left: "16%" },
];

let qIndex = 0;

function randomPosition() {
  return quotePositions[Math.floor(Math.random() * quotePositions.length)];
}

function showQuote(index) {
  quoteItems.forEach((q) => {
    q.classList.remove("active");
  });

  const pos = randomPosition();

  const q = quoteItems[index];

  q.style.top = pos.top;

  q.style.left = pos.left;

  q.classList.add("active");
}

showQuote(0);

setInterval(() => {
  qIndex++;

  if (qIndex >= quoteItems.length) {
    qIndex = 0;
  }

  showQuote(qIndex);
}, 9500);

/* ===================== WHEEL OF PHOTOS ===================== */

const wheelTrack = document.getElementById("wheelTrack");
const totalPhotos = 8;
const wheelRadius = 170; // px

const photoFiles = [
  "ngunying1.jpeg",
  "ngunying2.jpeg",
  "ngunying3.jpeg",
  "ngunying4.jpeg",
  "ngunying5.jpg",
  "ngunying6.jpg",
  "ngunying7.jpg",
  "ngunying8.jpg",
];

photoFiles.forEach((file, i) => {
  const angle = (360 / photoFiles.length) * i;

  const item = document.createElement("div");
  item.className = "wheel-item";
  item.style.transform = `rotate(${angle}deg) translate(${wheelRadius}px) rotate(${-angle}deg)`;

  item.innerHTML = `
    <div class="wheel-item-inner" data-src="assets/${file}">
      <img src="assets/${file}" alt="Dokumentasi Ngunying ${i + 1}">
    </div>`;

  wheelTrack.appendChild(item);
});

/* lightbox */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxClose = document.getElementById("lightboxClose");
document.querySelectorAll(".wheel-item-inner").forEach((el) => {
  el.addEventListener("click", () => {
    lightboxImg.src = el.dataset.src;
    lightbox.classList.add("open");
    wheelTrack.style.animationPlayState = "paused";
    document
      .querySelectorAll(".wheel-item-inner")
      .forEach((w) => (w.style.animationPlayState = "paused"));
  });
});
function closeLightbox() {
  lightbox.classList.remove("open");
  wheelTrack.style.animationPlayState = "running";
  document
    .querySelectorAll(".wheel-item-inner")
    .forEach((w) => (w.style.animationPlayState = "running"));
}
lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

/* ===================== TAHUKAH KAMU (SECTION 4) ===================== */
const facts = [
  {
    n: "01",
    t: "Berakar dari era kerajaan",
    d: "Tidak ada catatan pasti kapan Ngunying bermula, namun masyarakat meyakini tradisi ini sudah ada sejak zaman kerajaan Bali, awalnya digelar sebagai ungkapan syukur kepada Sang Pencipta.",
  },
  {
    n: "02",
    t: "Bukan soal berani atau tidak.",
    d: "Banyak orang mengira ritual ini bisa diikuti begitu saja asal modal nekat. Kenyataannya, Ngunying bukanlah ajang pamer nyali. ada rangkaian syarat suci, persiapan matang, dan aturan ritual yang wajib dijalani terlebih dahulu sebelum seseorang bisa terlibat.",
  },
  {
    n: "03",
    t: "Dulu, tidak semua orang boleh melakukannya.",
    d: "Pada masanya, Ngunying atau Ngurek hanya boleh dilakukan oleh para pemangku (pemuka agama Hindu). Kini, tradisi ini telah meluas ke berbagai lapisan masyarakat tanpa memandang status sosial dengan catatan, mereka tetap wajib memenuhi standar kesucian dan persiapan spiritual yang sama.",
  },
  {
    n: "04",
    t: "Tidak ada satu versi yang benar.",
    d: "Kalau kamu berkeliling ke beberapa desa di Bali, kamu akan menemukan tata cara yang berbeda-beda. Justru di situlah uniknya tradisi ini, setiap desa memiliki warisannya sendiri.",
  },
  {
    n: "05",
    t: "Objek penelitian akademik",
    d: "Ngunying telah menjadi objek kajian budaya dan etnografi, dibahas dalam berbagai jurnal dan penelitian tentang ritual keagamaan serta dampaknya pada masyarakat adat.",
  },
  {
    n: "06",
    t: "Yang terlihat hanyalah permukaannya.",
    d: "Sekilas mungkin tampak seperti atraksi ekstrem. Tetapi bagi mereka yang memahami tradisi ini, setiap gerakan memiliki makna, doa, dan keyakinan yang sudah diwariskan turun-temurun.",
  },
];
const factsGrid = document.getElementById("factsGrid");
facts.forEach((f) => {
  const card = document.createElement("div");
  card.className = "fact-card";
  card.innerHTML = `<span class="fact-num">${f.n}</span><h4>${f.t}</h4><p>${f.d}</p><span class="fact-hint">Ketuk untuk membaca →</span>`;
  card.addEventListener("click", () => card.classList.toggle("open"));
  factsGrid.appendChild(card);
});

/* ===================== MYTH & FACT (SECTION 5) — 6 vs 6 ===================== */
const mythFactPairs = [
  {
    title:
      "Orang yang Ngunying pasti 100% kesurupan dan kehilangan kesadaran penuh.",
    text: "Nggak Semua yang Ikut Itu Sadar, Ada fase setengah sadar (Aselem). Pelaku masih tahu sekitar, namun raganya digerakkan energi taksu.",
    type: "Mitos",
  },

  {
    title:
      "Tradisi ekstrem menusuk diri pakai keris ini bersifat patriarki dan cuma boleh dilakukan oleh kaum pria saja.",
    text: "Faktanya, banyak sekali perempuan yang mengikuti ritual Ngunying dengan sangat berani. Bahkan di beberapa desa adat, tarian trans oleh kaum perempuan ini menjadi bagian inti yang tidak boleh dilewatkan untuk menyeimbangkan energi purusha dan pradana (maskulin dan feminin).",
    type: "Mitos",
  },

  {
    title:
      "Aksi menusuk diri ini adalah simbol kekerasan, kemarahan, atau luapan emosi yang haus darah.",
    text: "Pada Faktanya, ini adalah simbol pengorbanan ego guna menetralisir aura negatif agar desa adat terhindar dari bencana nyata.",
    type: "Mitos",
  },

  {
    title: "Rasa menusukkan keris ke kulit itu rasanya mati rasa total.",
    text: "Faktanya, pelaku justru merasakan kulitnya gatal hebat atau sejuk seperti es, sehingga makin kuat menekan keris.",
    type: "Mitos",
  },

  {
    title:
      "Musik gamelan di latar belakang hanya berfungsi sebagai pengiring biasa.",
    text: "Faktanya, Ritme gamelan Batel adalah stimulan spiritual penentu kondisi trans. Jika gamelan berhenti, pelaku bisa langsung tersadar.",
    type: "Mitos",
  },

  {
    title: "Begitu memegang keris suci di pura, otomatis aman dari luka.",
    text: "Pada faktanya, Perlindungan fisik butuh pikiran bersih (sukla). Jika ragu atau sombong, fokus pecah dan bisa terluka.",
    type: "Mitos",
  },
];

const mythList = document.getElementById("mythList");

const factList = document.getElementById("factList");

mythFactPairs.forEach((item, index) => {
  const card = `

<div class="flip-card">

<div class="flip-inner">

<div class="flip-face flip-front">

<span>${item.type.toUpperCase()} ${String(index + 1).padStart(2, "0")}</span>

<h4>${item.title}</h4>

</div>

<div class="flip-face flip-back">

<p>${item.text}</p>

</div>

</div>

</div>

`;

  if (index < 3) {
    mythList.innerHTML += card;
  } else {
    factList.innerHTML += card;
  }
});

/* ===================== MINI QUIZ (SECTION 6) ===================== */
const quiz = [
  {
    q: 'Kata "Ngurek" (nama lain Ngunying) berasal dari kata "urek" yang berarti apa?',
    opts: ["Melubangi atau menusuk", "Menari dengan gembira", "Memohon hujan"],
    correct: 0,
    right:
      'Benar. "Urek" berarti melubangi atau menusuk, sesuai dengan inti prosesinya.',
    wrong:
      'Belum tepat. "Urek" sebenarnya berarti melubangi atau menusuk, sesuai inti prosesi Ngunying.',
  },
  {
    q: "Menurut kepercayaan masyarakat, apa yang membuat pelaku tidak terluka saat menusuk dirinya?",
    opts: [
      "Latihan fisik bertahun-tahun",
      "Obat pereda nyeri tradisional",
      "Kehadiran roh leluhur saat kerauhan",
    ],
    correct: 2,
    right:
      "Tepat. Kondisi kerauhan dipercaya menghadirkan roh leluhur yang menjaga tubuh pelaku.",
    wrong:
      "Kurang tepat. Masyarakat meyakini kekebalan itu datang dari kehadiran roh leluhur saat pelaku dalam kondisi kerauhan.",
  },
  {
    q: "Apa peran keris dalam prosesi Ngunying?",
    opts: [
      "Sekadar properti pertunjukan",
      "Bagian dari ritual persembahan, bukan alat unjuk kekuatan",
      "Alat untuk menakuti penonton",
    ],
    correct: 1,
    right:
      "Benar. Keris dipakai sebagai bagian ritual persembahan yang sarat makna spiritual.",
    wrong:
      "Belum tepat. Keris dalam Ngunying digunakan sebagai bagian dari ritual persembahan, bukan untuk unjuk kekuatan.",
  },
  {
    q: "Benarkah pelaku pemula bisa saja sedikit terluka saat pertama kali ikut Ngunying?",
    opts: [
      "Benar, karena pemula sering kali belum bisa mengontrol energi taksu dan menjaga fokus pikirannya tetap bersih.",
      "Salah, semua orang yang memegang keris suci diyakini tidak akan bisa terluka.",
      "Tidak relevan, luka tidak pernah terjadi",
    ],
    correct: 0,
    right:
      "Tepat sekali. Kekebalan berkembang seiring pengalaman spiritual, bukan didapat instan sejak awal.",
    wrong:
      "Belum tepat. Faktanya, pemula bisa sedikit terluka karena kedalaman kerauhannya belum semantap pelaku berpengalaman.",
  },
  {
    q: "Dulu, siapa yang biasanya melakukan Ngunying?",
    opts: [
      "Wisatawan asing",
      "Pemangku (pemuka agama Hindu)",
      "Anak-anak sekolah",
    ],
    correct: 1,
    right:
      "Benar. Dulu tradisi ini khusus dilakukan oleh pemangku, kini terbuka untuk semua kalangan.",
    wrong:
      "Kurang tepat. Pada masanya, Ngunying hanya dilakukan oleh pemangku, pemuka agama Hindu.",
  },
  {
    q: "Apakah tata cara Ngunying sama persis di setiap desa adat di Bali?",
    opts: [
      "Ya, selalu identik di semua desa",
      "Tidak, bisa berbeda mengikuti tradisi masing-masing desa",
      "Hanya berbeda pada jenis keris yang dipakai",
    ],
    correct: 1,
    right:
      "Tepat. Urutan prosesi dan perlengkapannya bisa berbeda antar desa, meski maknanya tetap sama.",
    wrong:
      "Belum tepat. Tata cara Ngunying sebenarnya bisa berbeda-beda antar desa adat, meski maknanya tetap sama.",
  },
];

let qi = 0,
  score = 0;
const qProgress = document.getElementById("qProgress");
const qText = document.getElementById("qText");
const qOptions = document.getElementById("qOptions");
const qFeedback = document.getElementById("qFeedback");
const qNext = document.getElementById("qNext");
const quizActive = document.getElementById("quizActive");
const quizResult = document.getElementById("quizResult");

function renderQuiz() {
  const item = quiz[qi];
  qProgress.textContent = `SOAL ${qi + 1} / ${quiz.length}`;
  const progressFill = document.getElementById("quizProgressFill");

  progressFill.style.width = `${((qi + 1) / quiz.length) * 100}%`;

  qText.textContent = item.q;
  qOptions.innerHTML = "";
  qFeedback.textContent = "";
  qNext.style.display = "none";
  item.opts.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "q-opt";
    btn.textContent = opt;
    btn.addEventListener("click", () => {
      const allBtns = qOptions.querySelectorAll(".q-opt");
      allBtns.forEach((b) => (b.disabled = true));
      if (idx === item.correct) {
        btn.classList.add("correct");
        qFeedback.textContent = item.right;
        score++;
      } else {
        btn.classList.add("wrong");
        allBtns[item.correct].classList.add("correct");
        qFeedback.textContent = item.wrong;
      }
      qNext.style.display = "inline-block";
    });
    qOptions.appendChild(btn);
  });
}

qNext.addEventListener("click", () => {
  qi++;
  if (qi < quiz.length) {
    renderQuiz();
  } else {
    quizActive.style.display = "none";
    quizResult.style.display = "block";
    document.getElementById("qScore").textContent = `${score}/${quiz.length}`;
    let msg = "";
    if (score === quiz.length)
      msg = "Sempurna! Kamu benar-benar memahami makna di balik Ngunying.";
    else if (score >= quiz.length / 2)
      msg = "Lumayan! Kamu sudah menangkap sebagian besar makna Ngunying.";
    else msg = "Yuk, gulir ulang ke atas untuk mengenal Ngunying lebih dalam.";
    document.getElementById("qResultText").textContent = msg;
  }
});

document.getElementById("qRestart").addEventListener("click", () => {
  qi = 0;
  score = 0;
  quizResult.style.display = "none";
  quizActive.style.display = "block";
  renderQuiz();
});

renderQuiz();
