document.addEventListener('DOMContentLoaded', function() {
    
    // ... (Kode AOS, Dark Mode, Hamburger, dan Form Kontak Anda yang sudah ada) ...


    // --- FUNGSI MODAL PORTOFOLIO ---

    // 1. Dapatkan semua tombol yang membuka modal
    const openModalButtons = document.querySelectorAll('[data-modal-target]');
    
    // 2. Dapatkan semua tombol close
    const closeModalButtons = document.querySelectorAll('.close-btn');
    
    // 3. Tambahkan event listener untuk setiap tombol "Lihat Detail"
    openModalButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            event.preventDefault(); // Mencegah link '#' melakukan refresh
            const modal = document.querySelector(button.dataset.modalTarget);
            openModal(modal);
        });
    });

    // 4. Tambahkan event listener untuk setiap tombol close (X)
    closeModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal');
            closeModal(modal);
        });
    });

    // 5. Tambahkan event listener untuk menutup modal jika klik di luar konten
    window.addEventListener('click', (event) => {
        if (event.target.classList.contains('modal')) {
            closeModal(event.target);
        }
    });

    // 6. Fungsi untuk membuka modal
    function openModal(modal) {
        if (modal == null) return;
        modal.style.display = 'block';
        document.body.classList.add('modal-open'); // Mencegah scroll
    }

    // 7. Fungsi untuk menutup modal
    function closeModal(modal) {
        if (modal == null) return;
        modal.style.display = 'none';
        document.body.classList.remove('modal-open'); // Mengaktifkan scroll kembali
    }

});
    
    // -- 1. INISIALISASI ANIMASI SCROLL (AOS) --
    // Dokumentasi: https://github.com/michalsnik/aos
    AOS.init({
        duration: 800, // Durasi animasi dalam milidetik
        once: true,    // Apakah animasi hanya terjadi sekali
        offset: 50,    // Memicu animasi sedikit sebelum elemen terlihat
    });

    // -- 2. FUNGSI DARK/LIGHT MODE TOGGLE --
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;
    const themeIcon = darkModeToggle.querySelector('i');

    // Fungsi untuk menerapkan tema
    const applyTheme = (theme) => {
        if (theme === 'dark') {
            body.classList.add('dark-mode');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            body.classList.remove('dark-mode');
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    };

    // Cek tema yang tersimpan di localStorage saat halaman dimuat
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);

    // Event listener untuk tombol toggle
    darkModeToggle.addEventListener('click', () => {
        const currentTheme = body.classList.contains('dark-mode') ? 'dark' : 'light';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        applyTheme(newTheme);
        localStorage.setItem('theme', newTheme); // Simpan pilihan pengguna
    });

    // -- 3. FUNGSI MENU HAMBURGER --
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileNav = document.getElementById('mobileNav');
    const mobileNavLinks = mobileNav.querySelectorAll('a');

    hamburgerBtn.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
    });

    // Fungsi untuk menutup menu mobile saat link diklik
    const closeMobileNav = () => {
        mobileNav.classList.remove('active');
    };

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', closeMobileNav);
    });
    
    // -- 4. FUNGSI FORM KONTAK (TETAP SAMA) --
    // const contactForm = document.getElementById('contactForm');
    // contactForm.addEventListener('submit', function(event) {
    //     event.preventDefault();
    //     const nama = document.getElementById('nama').value;
    //     alert(`Halo ${nama}! Pesan Anda telah "dikirim". (Ini hanya simulasi)`);
    //     contactForm.reset();
    // });

