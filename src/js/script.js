// ==================== Form Submission ==================== 
document.getElementById('formDaftar')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Ambil data dari form
    const nama = document.getElementById('nama').value;
    const usia = document.getElementById('usia').value;
    const program = document.getElementById('program').value;
    const telp = document.getElementById('telp').value;
    
    // Validasi
    if (nama && usia && program && telp) {
        // Tampilkan alert sukses
        alert(`Terima kasih ${nama}! Pendaftaran Anda telah diterima.\n\nProgram: ${program}\nKami akan menghubungi Anda segera di ${telp}`);
        
        // Reset form
        this.reset();
        
        // Lakukan sesuatu dengan data (bisa dikirim ke server)
        console.log({
            nama: nama,
            usia: usia,
            program: program,
            telp: telp,
            tanggalDaftar: new Date().toLocaleString('id-ID')
        });
    } else {
        alert('Mohon lengkapi semua data');
    }
});

// ==================== Smooth Navigation ==================== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ==================== Animasi pada scroll ==================== 
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
        }
    });
}, observerOptions);

// Amati semua product cards dan team members
document.querySelectorAll('.product-card, .team-member, .benefit-item, .org-box').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ==================== Tombol "Mulai Latihan" ==================== 
document.querySelector('.btn-primary')?.addEventListener('click', function() {
    const registrationSection = document.getElementById('daftar');
    if (registrationSection) {
        registrationSection.scrollIntoView({ behavior: 'smooth' });
    }
});

// ==================== Counter Animation ==================== 
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// ==================== Konsol Log ==================== 
console.log('%cSelamat Datang di Dojo Pondsel!', 'font-size: 20px; color: #e74c3c; font-weight: bold;');
console.log('%cWebsite untuk Memperkenalkan Produk Latihan Karate', 'font-size: 14px; color: #1a1a2e;');
console.log('%cStruktur Organisasi yang Jelas dan Terukur', 'font-size: 12px; color: #666;');

// ==================== Dark Mode Toggle (Opsional) ==================== 
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Cek apakah user sebelumnya menggunakan dark mode
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

// ==================== Mobile Menu Toggle ==================== 
function createMobileMenu() {
    const navbar = document.querySelector('.navbar');
    const navMenu = document.querySelector('.nav-menu');
    
    if (window.innerWidth <= 768 && !document.querySelector('.hamburger')) {
        const hamburger = document.createElement('div');
        hamburger.className = 'hamburger';
        hamburger.innerHTML = '☰';
        hamburger.style.cssText = 'cursor: pointer; font-size: 1.5rem; color: white;';
        
        navMenu.style.display = 'none';
        
        hamburger.addEventListener('click', function() {
            navMenu.style.display = navMenu.style.display === 'none' ? 'flex' : 'none';
            navMenu.style.flexDirection = 'column';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '60px';
            navMenu.style.left = '0';
            navMenu.style.right = '0';
            navMenu.style.backgroundColor = '#1a1a2e';
            navMenu.style.padding = '1rem';
            navMenu.style.gap = '0.5rem';
        });
        
        navbar.querySelector('.container').appendChild(hamburger);
    }
}

// Panggil fungsi saat halaman dimuat
document.addEventListener('DOMContentLoaded', createMobileMenu);

// ==================== Event Logging ==================== 
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Website Dojo Pondsel telah dimuat dengan sukses');
    console.log('📍 Halaman memiliki', document.querySelectorAll('section').length, 'section');
    console.log('💳 Total paket program:', document.querySelectorAll('.product-card').length);
});
