// =========================================================
// Lihat Belum Tentu Nyata — script.js
// 1. Kuis "Asli atau Palsu?"
// 2. Daftar periksa JAGA
// 3. Persiapan cetak (PDF)
// =========================================================

const $ = (id) => document.getElementById(id);

// ---------- 1. Kuis ----------
// "answer" adalah nomor pilihan yang benar (dimulai dari 0).
const questions = [
  {
    q: "Anda menerima pesan suara dari “Mama”. Suaranya terdengar menangis dan meminta Anda segera mentransfer Rp5&nbsp;juta ke rekening baru. Apa yang sebaiknya Anda lakukan?",
    options: [
      "Langsung mentransfer uang, karena suaranya terdengar persis seperti suara Mama.",
      "Menelepon Mama di nomor yang biasa atau menanyakan kata sandi keluarga.",
      "Meminta pengirim mengirim foto KTP Mama untuk membuktikan identitasnya.",
      "Membalas pesan itu dan meminta Mama menjelaskan masalahnya lebih dulu."
    ],
    answer: 1,
    explain: "AI dapat meniru suara seseorang dari video yang diunggah di media sosial, dan foto KTP juga bisa dicuri. Selalu periksa melalui saluran lain sebelum mentransfer uang."
  },
  {
    q: "Sebuah video menampilkan Presiden yang mengumumkan bantuan uang tunai. Untuk menerimanya, Anda harus membayar biaya administrasi terlebih dahulu. Apa tanda bahaya terbesarnya?",
    options: [
      "Kualitas videonya sangat jernih dan suara Presiden terdengar sangat jelas.",
      "Video itu dibagikan oleh banyak akun di berbagai media sosial sekaligus.",
      "Anda harus membayar terlebih dahulu untuk dapat menerima bantuan tersebut.",
      "Video itu menyebutkan nama program bantuan yang terdengar resmi."
    ],
    answer: 2,
    explain: "Modus ini sama dengan kasus video bantuan palsu pada Januari 2025. Warga diminta membayar biaya administrasi, padahal bantuan itu tidak pernah ada."
  },
  {
    q: "Anda baru sadar telah mentransfer uang kepada penipu 20 menit yang lalu. Apa langkah pertama Anda?",
    options: [
      "Segera melapor ke bank Anda dan melalui situs iasc.ojk.go.id.",
      "Menunggu satu hari untuk melihat apakah uangnya dikembalikan.",
      "Mengunggah bukti transfer di media sosial agar orang lain waspada.",
      "Menghubungi penipu dan meminta uang Anda segera dikembalikan."
    ],
    answer: 0,
    explain: "Uang hasil penipuan dapat dipindahkan dalam waktu kurang dari satu jam. Semakin cepat Anda melapor, semakin besar peluang uang Anda diselamatkan."
  },
  {
    q: "Tiga hari sebelum pemilu, video mengejutkan tentang seorang calon menjadi viral di grup kelas Anda. Apa yang sebaiknya Anda lakukan?",
    options: [
      "Membagikannya ke grup lain agar lebih banyak orang mengetahuinya.",
      "Membalas di grup dengan pendapat pribadi tentang calon tersebut.",
      "Mempercayainya karena video itu sudah ditonton jutaan orang.",
      "Tidak membagikannya dan memeriksanya dulu di cekfakta.com."
    ],
    answer: 3,
    explain: "Menjelang pemilu, <em>deepfake</em> dapat dipakai untuk memengaruhi pilihan masyarakat. Video yang viral belum tentu benar, jadi periksa terlebih dahulu sebelum membagikan."
  },
  {
    q: "Foto seorang teman Anda diubah dengan AI menjadi foto tidak senonoh, lalu dikirim ke grup obrolan. Apa tindakan yang benar?",
    options: [
      "Meneruskannya ke teman-teman lain sebagai peringatan agar mereka waspada.",
      "Tidak menyebarkannya dan segera melapor ke guru atau aduankonten.id.",
      "Menganggapnya sebagai candaan karena foto itu “hanya buatan AI”.",
      "Keluar dari grup diam-diam tanpa memberi tahu siapa pun."
    ],
    answer: 1,
    explain: "Pada 2026, Pengadilan Negeri Semarang menjatuhkan hukuman satu tahun penjara kepada pembuat konten seperti ini. Korbannya adalah orang nyata yang mengalami dampak psikologis."
  }
];

const keys = ["A", "B", "C", "D"];
let current = 0;
let score = 0;

function showQuestion() {
  const item = questions[current];
  $("quiz-progress").textContent = `Soal ${current + 1} dari ${questions.length}`;
  $("quiz-score").textContent = `Skor: ${score}`;
  $("quiz-question").innerHTML = item.q;
  $("quiz-feedback").innerHTML = "";
  $("quiz-next").hidden = true;

  const box = $("quiz-options");
  box.innerHTML = "";
  item.options.forEach((text, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.innerHTML = `<span class="option-key">${keys[i]}</span><span>${text}</span>`;
    button.addEventListener("click", () => choose(i));
    box.appendChild(button);
  });
}

function choose(i) {
  const item = questions[current];
  const correct = i === item.answer;
  if (correct) score++;

  document.querySelectorAll("#quiz-options .option").forEach((button, j) => {
    button.disabled = true;
    if (j === item.answer) button.classList.add("is-correct");
    else if (j === i) button.classList.add("is-wrong");
  });

  $("quiz-score").textContent = `Skor: ${score}`;
  $("quiz-feedback").innerHTML =
    `<p><strong class="${correct ? "ok" : "no"}">${correct ? "Benar." : "Kurang tepat."}</strong> ${item.explain}</p>`;

  const next = $("quiz-next");
  next.textContent = current < questions.length - 1 ? "Soal berikutnya" : "Lihat hasil";
  next.hidden = false;
  next.focus();
}

function showResult() {
  $("quiz-body").hidden = true;
  $("quiz-result").hidden = false;
  $("quiz-progress").textContent = "Selesai";
  $("quiz-result-score").textContent = `Skor Anda: ${score} dari ${questions.length}`;

  let message = "Baca kembali bagian Persiapan dan Respons, lalu coba lagi.";
  if (score === questions.length) message = "Sempurna. Anda siap menjaga diri dan keluarga dari penipuan berbasis AI.";
  else if (score >= 3) message = "Bagus. Baca kembali langkah JAGA untuk soal yang terlewat.";
  $("quiz-result-text").textContent = message;
  $("quiz-result-score").focus();
}

$("quiz-next").addEventListener("click", () => {
  current++;
  if (current < questions.length) {
    showQuestion();
    $("quiz-question").focus();
  } else {
    showResult();
  }
});

$("quiz-restart").addEventListener("click", () => {
  current = 0;
  score = 0;
  $("quiz-result").hidden = true;
  $("quiz-body").hidden = false;
  showQuestion();
  $("quiz-question").focus();
});

showQuestion();

// Versi cetak kuis: semua soal beserta jawabannya (hanya muncul saat dicetak)
questions.forEach((item) => {
  const li = document.createElement("li");
  li.innerHTML =
    `<p><strong>${item.q}</strong></p>` +
    `<p>Jawaban yang tepat: ${item.options[item.answer]}</p>` +
    `<p>${item.explain}</p>`;
  $("quiz-print").appendChild(li);
});

// ---------- 2. Daftar periksa JAGA ----------
const checks = document.querySelectorAll(".jaga-box");

function updateJaga() {
  let done = 0;
  checks.forEach((box) => {
    box.closest(".jaga-card").classList.toggle("is-checked", box.checked);
    if (box.checked) done++;
  });
  $("jaga-bar").style.width = `${(done / checks.length) * 100}%`;
  $("jaga-status").textContent =
    done === checks.length
      ? "Anda siap. JAGA diri, JAGA bangsa."
      : `${done} dari ${checks.length} langkah sudah dipahami.`;
}

checks.forEach((box) => box.addEventListener("change", updateJaga));

// ---------- 3. Persiapan cetak ----------
// Buka semua lini masa dan tabel data agar ikut tercetak.
window.addEventListener("beforeprint", () => {
  document.querySelectorAll("details").forEach((d) => (d.open = true));
});
