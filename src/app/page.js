'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className="navbar">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <div className="font-display" style={{ fontSize: '1.4rem' }}>
            Ferdi Wahyu<span style={{ color: 'var(--accent-blue)' }}>.</span>
          </div>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <Link href="#home" onClick={closeMenu}>Beranda</Link>
            <Link href="#about" onClick={closeMenu}>Tentang</Link>
            <Link href="#experience" onClick={closeMenu}>Pengalaman</Link>
            <Link href="#projects" onClick={closeMenu}>Proyek</Link>
            <Link href="#skills" onClick={closeMenu}>Keahlian</Link>
            <Link href="#contact" onClick={closeMenu}>Kontak</Link>
          </div>
          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      <main>
        {/* HERO SECTION */}
        <section id="home" className="hero">
          <div className="hero-bg"></div>
          <div className="container hero-content">
            <h1 className="hero-title animate-fade-in delay-1 font-display">
              Membangun produk digital <br />
              dengan <span className="gradient-text">elegan & presisi</span>.
            </h1>
            <p className="hero-subtitle animate-fade-in delay-2">
              Halo, saya Ferdi Wahyu. Seorang <i>Fullstack Web Developer</i> yang fokus membangun aplikasi web modern yang cepat, rapi, dan scalable.
            </p>
            <div className="hero-actions animate-fade-in delay-3">
              <Link href="/CV Ferdi Wahyu Prasetiyo.pdf" className="btn btn-primary">
                Lihat Portofolio
              </Link>
              <a href="/CV Ferdi Wahyu Prasetiyo.pdf" className="btn btn-secondary">
                Download CV
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="container">
          <h2 className="section-title font-display">Tentang <span className="gradient-text">Saya</span></h2>
          <div className="about-grid">
            <div className="about-image">
              <img src="/profile-avatar.jpg" alt="Ferdi Wahyu" />
            </div>
            <div>
              <p className="about-text">
                Saya adalah <i>Fullstack Developer</i> yang terbiasa bekerja dengan ekosistem modern seperti React, Next.js, PHP, dan Laravel. Fokus utama saya adalah menggabungkan UI yang nyaman dipakai dengan <i>backend</i> yang stabil dan aman.
              </p>
              <p className="about-text">
                Di luar penulisan kode, saya suka mengeksplorasi pendekatan baru dalam arsitektur aplikasi dan optimasi performa agar proses pengembangan lebih efisien dari awal hingga produksi.
              </p>
              
              <div className="tech-stack">
                <span className="tech-tag">Next.js</span>
                <span className="tech-tag">React</span>
                <span className="tech-tag">JavaScript</span>
                <span className="tech-tag">TypeScript</span>
                <span className="tech-tag">PHP</span>
                <span className="tech-tag">Laravel</span>
                <span className="tech-tag">Flutter</span>
                <span className="tech-tag">Node.js</span>
                <span className="tech-tag">MySQL</span>
                <span className="tech-tag">Linux</span>
                <span className="tech-tag">Ubuntu</span>
              </div>
            </div>
          </div>

          <div className="values-grid">
            <div className="value-card">
              <h4 className="value-title">Clean Structure</h4>
              <p className="value-desc">Menyusun <i>codebase</i> agar mudah dipelihara, dikembangkan, dan dipahami tim dalam jangka panjang.</p>
            </div>
            <div className="value-card">
              <h4 className="value-title">Problem Solving</h4>
              <p className="value-desc">Menerjemahkan kebutuhan bisnis menjadi solusi teknis yang realistis dan dapat diandalkan.</p>
            </div>
            <div className="value-card">
              <h4 className="value-title">Collaboration</h4>
              <p className="value-desc">Aktif berkolaborasi dalam tim untuk mencapai hasil akhir produk yang tepat guna.</p>
            </div>
            <div className="value-card">
              <h4 className="value-title">Performance</h4>
              <p className="value-desc">Mengoptimalkan kecepatan muat, <i>rendering</i>, dan akses data demi kenyamanan pengguna.</p>
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="container">
          <h2 className="section-title font-display">Pengalaman <span className="gradient-text">Kerja</span></h2>
          <div className="projects-grid">
            <div className="project-card">
              <h3 className="project-title font-display">Fullstack Web Developer</h3>
              <p className="project-desc" style={{ marginBottom: '0.5rem', color: 'var(--accent-blue)', fontWeight: '500' }}>Freelance & Product Collaboration</p>
              <p className="project-desc">
                Mengembangkan aplikasi web <i>end-to-end</i> dari tahap desain sistem, implementasi, hingga produksi. Membangun modul backend dengan PHP/Laravel dan merancang UI interaktif dengan Next.js dan React.
              </p>
            </div>
            <div className="project-card">
              <h3 className="project-title font-display">System Integrator</h3>
              <p className="project-desc" style={{ marginBottom: '0.5rem', color: 'var(--accent-blue)', fontWeight: '500' }}>Project Development</p>
              <p className="project-desc">
                Berfokus pada pengembangan sistem khusus seperti platform manajemen layanan, sistem pemesanan, dan portal registrasi turnamen yang terhubung dengan <i>database</i> dinamis.
              </p>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="container">
          <h2 className="section-title font-display">Proyek <span className="gradient-text">Unggulan</span></h2>
          <div className="projects-grid">

            {/* Project 1 - Barbershop */}
            <div className="project-card">
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                <span className="tech-tag">PHP</span>
                <span className="tech-tag">MySQL</span>
                <span className="tech-tag">Bootstrap</span>
              </div>
              <h3 className="project-title font-display">Sistem Booking Barbershop</h3>
              <p className="project-desc">
                Aplikasi manajemen pemesanan untuk barbershop "Chapster". Pelanggan dapat booking jadwal secara langsung, manajemen bisa memantau laporan keuangan dan jadwal barber secara real-time.
              </p>
              <a href="https://github.com/ferdiwahyu1922/Sistem_Booking-chapster-barbershop" target="_blank" rel="noreferrer" className="project-link">Lihat Code →</a>
            </div>

            {/* Project 2 - Tournament */}
            <div className="project-card">
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                <span className="tech-tag">Laravel</span>
                <span className="tech-tag">Blade</span>
                <span className="tech-tag">MySQL</span>
              </div>
              <h3 className="project-title font-display">Pendaftaran Event</h3>
              <p className="project-desc">
                Portal pendaftaran event olahraga yang mendukung manajemen tim, data pemain, kategori usia, serta pembayaran dan verifikasi dokumen peserta secara otomatis.
              </p>
              <a href="https://github.com/ferdiwahyu1922/pendaftaran-event-voly" target="_blank" rel="noreferrer" className="project-link">Lihat Code →</a>
            </div>

            {/* Project 3 - Hospital */}
            <div className="project-card">
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                <span className="tech-tag">PHP</span>
                <span className="tech-tag">MySQL</span>
              </div>
              <h3 className="project-title font-display">Sistem Informasi Rumah Sakit</h3>
              <p className="project-desc">
                Sistem manajemen rumah sakit yang mencakup pendaftaran pasien, manajemen data dokter dan antrian poli, serta pencatatan rekam medis pasien secara terstruktur.
              </p>
              <a href="https://github.com/ferdiwahyu1922/Sistem_Rumahsakit" target="_blank" rel="noreferrer" className="project-link">Lihat Code →</a>
            </div>

            {/* Project 4 - Landing Page */}
            <div className="project-card">
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                <span className="tech-tag">HTML</span>
                <span className="tech-tag">CSS</span>
                <span className="tech-tag">JavaScript</span>
              </div>
              <h3 className="project-title font-display">Landing Page Web</h3>
              <p className="project-desc">
                Halaman landing page modern yang responsif dengan desain clean, animasi scroll yang menarik, dan layout yang dioptimalkan untuk konversi pengunjung menjadi pelanggan.
              </p>
              <a href="https://github.com/ferdiwahyu1922/Landing-page-web" target="_blank" rel="noreferrer" className="project-link">Lihat Code →</a>
            </div>


            {/* Project 6 - MahasiswaCoding */}
            <div className="project-card">
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                <span className="tech-tag">HTML</span>
                <span className="tech-tag">CSS</span>
                <span className="tech-tag">Bootstrap</span>
              </div>
              <h3 className="project-title font-display">MahasiswaCoding Platform</h3>
              <p className="project-desc">
                Platform web berbasis komunitas yang dirancang untuk mahasiswa yang belajar coding. Menampilkan konten belajar terstruktur, forum diskusi, dan antarmuka yang ramah pemula.
              </p>
              <a href="https://github.com/ferdiwahyu1922/Mahasiswacoding." target="_blank" rel="noreferrer" className="project-link">Lihat Code →</a>
            </div>

            {/* Project 7 - Flutter Hospital App */}
            <div className="project-card">
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                <span className="tech-tag">Flutter</span>
                <span className="tech-tag">Dart</span>
                <span className="tech-tag">Mobile App</span>
              </div>
              <h3 className="project-title font-display">Mobile App Rumah Sakit</h3>
              <p className="project-desc">
                Aplikasi mobile berbasis Flutter yang merupakan gabungan dari sistem informasi rumah sakit. Pasien dapat melihat jadwal dokter, mendaftar antrian, dan mengakses rekam medis langsung dari smartphone.
              </p>
              <a href="https://github.com/ferdiwahyu1922" target="_blank" rel="noreferrer" className="project-link">Lihat di GitHub →</a>
            </div>

          </div>

          {/* View All GitHub */}
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <a href="https://github.com/ferdiwahyu1922" target="_blank" rel="noreferrer" className="btn btn-secondary">
              🐙 Lihat Semua Proyek di GitHub
            </a>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="container">
          <h2 className="section-title font-display">Fokus <span className="gradient-text">Keahlian</span></h2>
          <p className="contact-text" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            Pembelajaran saya berfokus pada penguatan fondasi engineering, pengembangan produk, dan implementasi teknologi yang relevan untuk kebutuhan industri.
          </p>
          <div className="skills-grid">
            <div className="project-card">
              <h3 className="project-title font-display">Laravel & API Development</h3>
              <p className="project-desc">
                Praktik pembuatan <i>backend</i> yang solid, perancangan REST API, autentikasi aman, dan integrasi <i>database</i> yang efisien untuk aplikasi berskala produksi.
              </p>
            </div>
            <div className="project-card">
              <h3 className="project-title font-display">Frontend Engineering</h3>
              <p className="project-desc">
                Pengembangan antarmuka modern menggunakan Next.js dan React dengan fokus pada struktur komponen cerdas, responsivitas, dan <i>User Experience</i> (UX) maksimal.
              </p>
            </div>
            <div className="project-card">
              <h3 className="project-title font-display">Database & Architecture</h3>
              <p className="project-desc">
                Perancangan skema <i>database</i> relasional yang terstruktur dengan MySQL, optimasi kueri data, dan pendekatan <i>clean architecture</i> dalam pengembangan perangkat lunak.
              </p>
            </div>
            <div className="project-card">
              <h3 className="project-title font-display">Linux & Server Configuration</h3>
              <p className="project-desc">
                Penggunaan dan konfigurasi sistem operasi <i>Ubuntu/Linux</i> untuk kebutuhan server dan pengembangan. Meliputi manajemen paket, pengaturan jaringan, konfigurasi <i>web server</i>, dan pengelolaan layanan sistem.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="container">
          <h2 className="section-title font-display" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>Mari <span className="gradient-text">Terhubung</span></h2>
          <p className="contact-text" style={{ textAlign: 'left' }}>
            Saya terbuka untuk proyek baru, kerja sama, atau pengembangan produk digital jangka panjang. Punya ide proyek atau ingin diskusi teknologi? Jangan ragu untuk menghubungi saya!
          </p>
          
          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-item">
                <h4>✉️ Email</h4>
                <a href="mailto:ferdiwahyup5@gmail.com">ferdiwahyup5@gmail.com</a>
              </div>
              <div className="contact-item">
                <h4>📍 Lokasi</h4>
                <p>Kabupaten Tulungagung, Jawa Timur, Indonesia</p>
              </div>
              <div className="contact-item">
                <h4>💼 LinkedIn</h4>
                <a href="https://www.linkedin.com/in/ferdi-wahyu-b3466240a/" target="_blank" rel="noreferrer">ferdi-wahyu</a>
              </div>
              <div className="contact-item">
                <h4>🐙 GitHub</h4>
                <a href="https://github.com/ferdiwahyu1922" target="_blank" rel="noreferrer">github.com/ferdiwahyu1922</a>
              </div>
            </div>
            <div className="contact-wrapper">
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Kirim Pesan</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.5' }}>
                Pesan akan langsung diarahkan ke email atau Telegram saya. Saya biasanya merespons dalam waktu kurang dari 24 jam.
              </p>
              <a href="mailto:ferdiwahyup5@gmail.com" className="btn btn-primary" style={{ width: '100%', textAlign: 'center' }}>
                Hubungi via Email
              </a>
            </div>
          </div>
        </section>
      </main>
      
      <footer style={{ textAlign: 'center', padding: '3rem', borderTop: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4rem' }}>
        <p>© {new Date().getFullYear()} Ferdi Wahyu. Dibuat dengan elegan.</p>
      </footer>
    </>
  );
}
