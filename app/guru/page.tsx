"use client";

import { useState } from "react";
import "./guru.css";

export default function GuruPage() {
  const [activeMenu, setActiveMenu] = useState("Beranda");

  const menuItems = [
    { name: "Beranda"},
    { name: "Materi"},
    { name: "Kelas Saya"},
    { name: "Tugas & Kuis"},
    { name: "Nilai"},
  ];

  return (
    <div className="guru-layout">

      {/* ================= SIDEBAR ================= */}
      <aside className="guru-sidebar">

        <div className="guru-logo">
          <div className="logo-cn">CITRA NEGARA</div>
        </div>

        <nav className="guru-menu">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`guru-menu-item ${
                activeMenu === item.name ? "active" : ""
              }`}
              onClick={() => setActiveMenu(item.name)}
            >
              <span>{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button
            className="materi-button"
            onClick={() => setActiveMenu("Materi")}
          >
            <span>＋</span>
            Buat Materi Baru
          </button>

          <button className="logout-button">
            Logout
          </button>
        </div>

      </aside>

      {/* ================= MAIN ================= */}
      <main className="guru-main">

        {/* TOPBAR */}
        <header className="guru-topbar">

          <div className="search-box">
            <span className="search-icon">⌕</span>
            <input
              type="text"
              placeholder="Cari materi atau..."
            />
          </div>

          <div className="guru-profile">
            <div className="profile-avatar">
              A
            </div>

            <div className="profile-info">
              <strong>Ayu Budi Lestari</strong>
            </div>
          </div>

        </header>

        {/* CONTENT */}
        <section className="guru-content">

          <div className="welcome-section">

            <h1>
              Selamat Datang, Ibu Ayu!
            </h1>

            <p className="welcome-text">
              Semoga hari ini menjadi hari yang menyenangkan untuk
              mengajar dan berbagi ilmu.
            </p>
          </div>

          {/* STATISTIK */}
          <div className="stats-grid">

            <div className="stat-card">
              <div className="stat-icon">✦</div>
              <div className="stat-info">
                <span>Jumlah Kelas</span>
                <strong>8 <small>Kelas</small></strong>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">♙</div>
              <div className="stat-info">
                <span>Total Siswa</span>
                <strong>240 <small>Siswa</small></strong>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon">▣</div>
              <div className="stat-info">
                <span>Total Tugas</span>
                <strong>12 <small>Berkas</small></strong>
              </div>
            </div>

          </div>

          {/* JADWAL */}
          <div className="content-card">

            <div className="card-header">
              <div>
                <h3>Jadwal Hari Ini</h3>
                <p>Jadwal pembelajaran yang harus dilakukan hari ini.</p>
              </div>

              <button className="see-all">
                Lihat Semua
              </button>
            </div>

            <div className="schedule-list">

              <div className="schedule-item">
                <div className="schedule-time">
                  <strong>07:00</strong>
                  <span>08:30</span>
                </div>

                <div className="schedule-line"></div>

                <div className="schedule-detail">
                  <h4>Pengembangan Web</h4>
                  <p>Kelas XI PPLG 1</p>
                </div>

                <div className="schedule-room">
                  Lab Komputer 1
                </div>
              </div>

              <div className="schedule-item">
                <div className="schedule-time">
                  <strong>09:00</strong>
                  <span>10:30</span>
                </div>

                <div className="schedule-line"></div>

                <div className="schedule-detail">
                  <h4>Pemrograman Dasar</h4>
                  <p>Kelas X PPLG 2</p>
                </div>

                <div className="schedule-room">
                  Lab Komputer 2
                </div>
              </div>

              <div className="schedule-item">
                <div className="schedule-time">
                  <strong>13:00</strong>
                  <span>14:30</span>
                </div>

                <div className="schedule-line"></div>

                <div className="schedule-detail">
                  <h4>Basis Data</h4>
                  <p>Kelas XII PPLG 1</p>
                </div>

                <div className="schedule-room">
                  Ruang 203
                </div>
              </div>

            </div>

          </div>

          {/* AKTIVITAS */}
          <div className="bottom-grid">

            <div className="content-card">

              <div className="card-header">
                <div>
                  <h3>Aktivitas Terbaru</h3>
                  <p>Aktivitas pembelajaran terbaru.</p>
                </div>
              </div>

              <div className="activity-list">

                <div className="activity-item">
                  <div className="activity-icon">✓</div>
                  <div>
                    <strong>Tugas baru dikumpulkan</strong>
                    <p>12 siswa mengumpulkan tugas HTML.</p>
                    <small>10 menit yang lalu</small>
                  </div>
                </div>

                <div className="activity-item">
                  <div className="activity-icon">▣</div>
                  <div>
                    <strong>Materi baru ditambahkan</strong>
                    <p>Materi CSS Dasar telah dibuat.</p>
                    <small>1 jam yang lalu</small>
                  </div>
                </div>

                <div className="activity-item">
                  <div className="activity-icon">★</div>
                  <div>
                    <strong>Nilai diperbarui</strong>
                    <p>Nilai kelas XI PPLG 1 telah diperbarui.</p>
                    <small>2 jam yang lalu</small>
                  </div>
                </div>

              </div>

            </div>

            <div className="content-card quick-card">

              <div className="card-header">
                <div>
                  <h3>Aksi Cepat</h3>
                  <p>Kelola pembelajaran dengan cepat.</p>
                </div>
              </div>

              <div className="quick-actions">

                <button
                  onClick={() => setActiveMenu("Materi")}
                >
                  <span>＋</span>
                  <div>
                    <strong>Buat Materi</strong>
                    <small>Tambah materi pembelajaran</small>
                  </div>
                </button>

                <button
                  onClick={() => setActiveMenu("Tugas & Kuis")}
                >
                  <span>✓</span>
                  <div>
                    <strong>Buat Tugas</strong>
                    <small>Buat tugas atau kuis baru</small>
                  </div>
                </button>

                <button
                  onClick={() => setActiveMenu("Nilai")}
                >
                  <span>▥</span>
                  <div>
                    <strong>Kelola Nilai</strong>
                    <small>Lihat dan kelola nilai siswa</small>
                  </div>
                </button>

              </div>

            </div>

          </div>

        </section>

      </main>
    </div>
  );
}