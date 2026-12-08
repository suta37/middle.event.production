// === KONFIGURASI KONTEN (Silakan ubah sesuai keinginan) ===
const namaDia = "Sayang"; // Ubah nama panggilan
const nomorWA = "6281234567890"; // Awali dengan 62 tanpa tanda + atau 0
const pesanBalasanWA = "Iya aku mau! Web-nya lucu banget ❤️";
const teksUtama = `Hai ${namaDia}, makasih ya udah hadir dan bikin hari-hari aku jauh lebih berwarna. Aku cuma mau bilang satu hal penting...`;

// === ELEMEN DOM ===
const screenIntro = document.getElementById('screen-intro');
const screenMain = document.getElementById('screen-main');
const screenFinal = document.getElementById('screen-final');
const btnOpen = document.getElementById('btn-open');
const btnYes = document.getElementById('btn-yes');
const btnNo = document.getElementById('btn-no');
const btnWa = document.getElementById('btn-wa');
const typingText = document.getElementById('typing-text');
const questionBox = document.getElementById('question-box');
const bgMusic = document.getElementById('bg-music');

// Set Link WhatsApp
btnWa.href = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesanBalasanWA)}`;

// 1. Klik Tombol Buka Amplop
btnOpen.addEventListener('click', () => {
    // Putar musik jika file musik.mp3 tersedia
    bgMusic.play().catch(() => {
        console.log("File audio tidak ditemukan atau diblokir browser.");
    });

    screenIntro.classList.remove('active');
    screenMain.classList.add('active');
    mulaiMengetik(teksUtama, 0);
});

// 2. Fungsi Efek Mengetik
function mulaiMengetik(teks, index) {
    if (index < teks.length) {
        typingText.innerHTML += teks.charAt(index);
        setTimeout(() => mulaiMengetik(teks, index + 1), 45);
    } else {
        // Tampilkan pertanyaan setelah teks selesai diketik
        questionBox.classList.remove('hidden');
    }
}

// 3. Tombol "Nggak" Menghindar (Desktop & Mobile)
function pindahkanTombol() {
    const maxX = window.innerWidth - btnNo.offsetWidth - 30;
    const maxY = window.innerHeight - btnNo.offsetHeight - 30;
    
    const randomX = Math.max(15, Math.floor(Math.random() * maxX));
    const randomY = Math.max(15, Math.floor(Math.random() * maxY));

    btnNo.style.position = 'fixed';
    btnNo.style.left = randomX + 'px';
    btnNo.style.top = randomY + 'px';
}

btnNo.addEventListener('mouseover', pindahkanTombol);
btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Mencegah klik tidak sengaja di layar sentuh
    pindahkanTombol();
});

// 4. Klik Tombol "Mau"
btnYes.addEventListener('click', () => {
    screenMain.classList.remove('active');
    screenFinal.classList.add('active');
    setInterval(buatHati, 300); // Hujan hati terus-menerus
});

// 5. Generator Animasi Hati
function buatHati() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    const emojis = ['❤️', '💖', '💕', '💗', '🌸'];
    heart.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
    
    document.getElementById('hearts-container').appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 5000);
}