
// ==========================================
// DATA PERTANYAAN KUIS PELITA
// ==========================================

const quizQuestions = [
    {
        topic: "Mengenal Posyandu",
        question: "Apa tujuan utama kegiatan Posyandu bagi balita?",
        options: [
            "Tempat bermain anak",
            "Memantau pertumbuhan dan kesehatan balita",
            "Tempat membeli makanan anak",
            "Tempat penitipan anak"
        ],
        answer: 1,
        explanation: "Posyandu membantu memantau pertumbuhan dan kesehatan balita melalui kegiatan seperti penimbangan, pengukuran, imunisasi, dan edukasi kesehatan."
    },
    {
        topic: "Mengenal Posyandu",
        question: "Seberapa sering ibu dianjurkan membawa balita ke Posyandu untuk pemantauan rutin?",
        options: [
            "Setiap hari",
            "Setiap minggu",
            "Setiap bulan",
            "Setiap tahun"
        ],
        answer: 2,
        explanation: "Pemantauan pertumbuhan balita dilakukan secara rutin setiap bulan melalui kegiatan Posyandu."
    },
    {
        topic: "Gizi Seimbang",
        question: "Apa yang sebaiknya diberikan kepada balita untuk mendukung kebutuhan gizinya?",
        options: [
            "Makanan yang bervariasi dan bergizi",
            "Makanan manis setiap hari",
            "Satu jenis makanan saja",
            "Makanan tanpa memperhatikan kebutuhan anak"
        ],
        answer: 0,
        explanation: "Balita membutuhkan makanan yang bervariasi dan bergizi untuk membantu memenuhi kebutuhan gizinya."
    },
    {
        topic: "Tumbuh Kembang Anak",
        question: "Manakah contoh kemampuan yang umumnya mulai ditunjukkan anak usia 6–12 bulan?",
        options: [
            "Membuat kalimat panjang",
            "Membaca buku sendiri",
            "Duduk, merangkak, dan mengoceh",
            "Menulis huruf"
        ],
        answer: 2,
        explanation: "Pada usia 6–12 bulan, anak umumnya mulai menunjukkan kemampuan seperti duduk, merangkak, dan mengoceh. Setiap anak dapat memiliki perkembangan yang berbeda."
    },
    {
        topic: "Mencegah Stunting",
        question: "Berapa lama bayi dianjurkan mendapatkan ASI eksklusif?",
        options: [
            "1 bulan",
            "3 bulan",
            "6 bulan",
            "12 bulan"
        ],
        answer: 2,
        explanation: "ASI eksklusif diberikan selama 6 bulan pertama kehidupan bayi sebagai salah satu upaya mendukung pertumbuhan dan mencegah stunting."
    },
    {
        topic: "Mencegah Stunting",
        question: "Kapan MPASI mulai diberikan kepada bayi?",
        options: [
            "Sejak lahir",
            "Saat berusia 2 bulan",
            "Saat berusia 4 bulan",
            "Saat berusia 6 bulan"
        ],
        answer: 3,
        explanation: "MPASI mulai diberikan ketika bayi berusia 6 bulan, dengan tetap melanjutkan pemberian ASI."
    },
    {
        topic: "Pentingnya Imunisasi",
        question: "Apa manfaat utama imunisasi bagi balita?",
        options: [
            "Membuat anak tidak perlu makan",
            "Membantu melindungi anak dari penyakit tertentu",
            "Menggantikan kebutuhan istirahat",
            "Membuat anak cepat bisa berjalan"
        ],
        answer: 1,
        explanation: "Imunisasi membantu melindungi anak dari penyakit tertentu. Ibu perlu mengikuti jadwal imunisasi sesuai anjuran tenaga kesehatan."
    },
    {
        topic: "Pentingnya Imunisasi",
        question: "Apa yang sebaiknya dibawa ibu saat membawa anak untuk mendapatkan imunisasi?",
        options: [
            "Buku KIA",
            "Mainan saja",
            "Peralatan sekolah",
            "Buku cerita"
        ],
        answer: 0,
        explanation: "Buku KIA dapat dibawa untuk membantu tenaga kesehatan melihat catatan kesehatan dan riwayat imunisasi anak."
    },
    {
        topic: "Pola Asuh dan Perawatan",
        question: "Manakah contoh pola asuh yang baik untuk mendukung perkembangan balita?",
        options: [
            "Membiarkan anak tanpa perhatian",
            "Memberikan hukuman fisik",
            "Memberikan kasih sayang dan mengajak anak bermain",
            "Melarang anak berinteraksi"
        ],
        answer: 2,
        explanation: "Pola asuh yang baik mencakup pemberian kasih sayang, mengajak anak bermain dan belajar, menjaga kebersihan, serta memberikan waktu istirahat yang cukup."
    },
    {
        topic: "1.000 HPK",
        question: "Periode 1.000 Hari Pertama Kehidupan dimulai sejak kapan?",
        options: [
            "Saat anak mulai sekolah",
            "Sejak masa kehamilan hingga anak berusia 2 tahun",
            "Saat anak berusia 1 tahun",
            "Saat anak mulai berjalan"
        ],
        answer: 1,
        explanation: "1.000 HPK dimulai sejak masa kehamilan hingga anak berusia 2 tahun. Periode ini penting untuk mendukung pertumbuhan dan perkembangan anak."
    }
];


// ==========================================
// MENGAMBIL ELEMEN HTML
// ==========================================

const quizStart = document.getElementById("quizStart");
const participantName = document.getElementById("participantName");
const startQuiz = document.getElementById("startQuiz");

const quizQuestion = document.getElementById("quizQuestion");
const questionNumber = document.getElementById("questionNumber");
const questionProgress = document.getElementById("questionProgress");
const progressFill = document.getElementById("progressFill");
const questionTopic = document.getElementById("questionTopic");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const nextQuestion = document.getElementById("nextQuestion");

const quizResult = document.getElementById("quizResult");
const resultName = document.getElementById("resultName");
const finalScore = document.getElementById("finalScore");
const correctAnswers = document.getElementById("correctAnswers");
const wrongAnswers = document.getElementById("wrongAnswers");
const totalAnswers = document.getElementById("totalAnswers");
const resultMessage = document.getElementById("resultMessage");
const answerReview = document.getElementById("answerReview");
const restartQuiz = document.getElementById("restartQuiz");

// PEMUTAR MUSIK
const quizMusic = document.getElementById("quizMusic");


// ==========================================
// VARIABEL KUIS
// ==========================================

let currentQuestion = 0;
let selectedAnswer = null;
let userAnswers = [];
let userName = "";


// ==========================================
// FUNGSI MEMUTAR MUSIK
// ==========================================

function playQuizMusic() {
    if (quizMusic) {
        quizMusic.volume = 0.25;

        quizMusic.play().catch(function (error) {
            console.log("Musik tidak dapat diputar:", error);
        });
    }
}


// ==========================================
// FUNGSI MENGHENTIKAN MUSIK
// ==========================================

function stopQuizMusic() {
    if (quizMusic) {
        quizMusic.pause();
        quizMusic.currentTime = 0;
    }
}


// ==========================================
// MEMULAI KUIS
// ==========================================

if (startQuiz) {
    startQuiz.addEventListener("click", function () {

        userName = participantName.value.trim();

        if (userName === "") {
            alert("Silakan masukkan nama terlebih dahulu.");
            participantName.focus();
            return;
        }

        currentQuestion = 0;
        selectedAnswer = null;
        userAnswers = [];

        quizStart.style.display = "none";
        quizResult.style.display = "none";
        quizQuestion.style.display = "block";

        // MULAI MUSIK SAAT KUIS DIMULAI
        playQuizMusic();

        showQuestion();
    });
}


// ==========================================
// MENAMPILKAN PERTANYAAN
// ==========================================

function showQuestion() {
    const question = quizQuestions[currentQuestion];

    selectedAnswer = null;

    questionNumber.textContent =
        `Pertanyaan ${currentQuestion + 1} dari ${quizQuestions.length}`;

    questionProgress.textContent =
        `${currentQuestion + 1}/${quizQuestions.length}`;

    progressFill.style.width =
        `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;

    questionTopic.textContent = question.topic;
    questionText.textContent = question.question;

    answerOptions.innerHTML = "";

    const letters = ["A", "B", "C", "D"];

    question.options.forEach(function (option, index) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "quiz-option";
        button.textContent = `${letters[index]}. ${option}`;

        button.addEventListener("click", function () {
            selectAnswer(index);
        });

        answerOptions.appendChild(button);
    });

    nextQuestion.disabled = true;
    nextQuestion.style.opacity = "0.5";
    nextQuestion.style.cursor = "not-allowed";

    nextQuestion.textContent =
        currentQuestion === quizQuestions.length - 1
            ? "Lihat Hasil"
            : "Pertanyaan Selanjutnya";
}


// ==========================================
// MEMILIH JAWABAN
// ==========================================

function selectAnswer(index) {
    selectedAnswer = index;

    const options = answerOptions.querySelectorAll(".quiz-option");

    options.forEach(function (option, optionIndex) {
        option.classList.toggle("selected", optionIndex === index);
    });

    nextQuestion.disabled = false;
    nextQuestion.style.opacity = "1";
    nextQuestion.style.cursor = "pointer";
}


// ==========================================
// PINDAH KE PERTANYAAN BERIKUTNYA
// ==========================================

if (nextQuestion) {
    nextQuestion.addEventListener("click", function () {

        if (selectedAnswer === null) {
            alert("Silakan pilih salah satu jawaban terlebih dahulu.");
            return;
        }

        userAnswers.push(selectedAnswer);

        if (currentQuestion < quizQuestions.length - 1) {
            currentQuestion++;
            showQuestion();
        } else {
            showResult();
        }
    });
}


// ==========================================
// MENAMPILKAN HASIL KUIS
// ==========================================

function showResult() {

    let correct = 0;

    quizQuestions.forEach(function (question, index) {
        if (userAnswers[index] === question.answer) {
            correct++;
        }
    });

    const wrong = quizQuestions.length - correct;
    const score = correct * 10;

    quizQuestion.style.display = "none";
    quizResult.style.display = "block";

    // HENTIKAN MUSIK SAAT KUIS SELESAI
    stopQuizMusic();

    resultName.textContent = userName;
    finalScore.textContent = score;
    correctAnswers.textContent = correct;
    wrongAnswers.textContent = wrong;
    totalAnswers.textContent = quizQuestions.length;

    if (score === 100) {
        resultMessage.textContent =
            "Luar biasa! Semua jawaban kamu benar. Terus semangat belajar tentang kesehatan dan gizi balita!";
    } else if (score >= 70) {
        resultMessage.textContent =
            "Bagus! Kamu sudah memahami sebagian besar materi PELITA. Terus tingkatkan pengetahuanmu!";
    } else if (score >= 50) {
        resultMessage.textContent =
            "Tetap semangat! Yuk, pelajari kembali materi PELITA agar pemahamanmu semakin baik.";
    } else {
        resultMessage.textContent =
            "Jangan menyerah! Kamu bisa membaca kembali materi edukasi PELITA dan mencoba kuis sekali lagi.";
    }

    showAnswerReview();
}


// ==========================================
// PEMBAHASAN JAWABAN
// ==========================================

function showAnswerReview() {

    answerReview.innerHTML = "";

    const letters = ["A", "B", "C", "D"];

    quizQuestions.forEach(function (question, index) {

        const isCorrect = userAnswers[index] === question.answer;

        const reviewItem = document.createElement("div");

        reviewItem.className = isCorrect
            ? "review-item correct"
            : "review-item wrong";

        const title = document.createElement("strong");
        title.textContent =
            `${index + 1}. ${question.question}`;

        const userAnswer = document.createElement("p");
        userAnswer.textContent =
            `Jawaban kamu: ${letters[userAnswers[index]]}. ${question.options[userAnswers[index]]}`;

        const correctAnswer = document.createElement("p");
        correctAnswer.textContent =
            `Jawaban benar: ${letters[question.answer]}. ${question.options[question.answer]}`;

        const explanation = document.createElement("p");
        explanation.textContent =
            `Pembahasan: ${question.explanation}`;

        const status = document.createElement("p");
        status.textContent = isCorrect
            ? "✓ Jawaban benar"
            : "✗ Jawaban belum tepat";

        reviewItem.appendChild(title);
        reviewItem.appendChild(status);
        reviewItem.appendChild(userAnswer);
        reviewItem.appendChild(correctAnswer);
        reviewItem.appendChild(explanation);

        answerReview.appendChild(reviewItem);
    });
}


// ==========================================
// MENGULANG KUIS
// ==========================================

if (restartQuiz) {
    restartQuiz.addEventListener("click", function () {

        // PASTIKAN MUSIK BERHENTI
        stopQuizMusic();

        currentQuestion = 0;
        selectedAnswer = null;
        userAnswers = [];
        userName = "";

        participantName.value = "";

        quizResult.style.display = "none";
        quizQuestion.style.display = "none";
        quizStart.style.display = "block";

        progressFill.style.width = "0%";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
