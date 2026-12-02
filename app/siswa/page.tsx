
"use client";

import { useState } from "react";
import "../admin/admin.css";
import "./siswa.css";

type Menu =
  | "dashboard"
  | "materi"
  | "kuis"
  | "asesmen"
  | "tugas"
  | "aktivitas";

const menuItems: {
  id: Menu;
  label: string;
  icon: string;
}[] = [
  { id: "dashboard", label: "Dashboard", icon: "▦" },
  { id: "materi", label: "Materi Pembelajaran", icon: "▤" },
  { id: "kuis", label: "Kuis", icon: "✎" },
  { id: "asesmen", label: "Asesmen", icon: "▣" },
  { id: "tugas", label: "Pengumpulan Tugas", icon: "⇧" },
  { id: "aktivitas", label: "Aktivitas Saya", icon: "◷" },
];

const activities = [
  {
    icon: "✓",
    title: "Kuis Matematika",
    description: "Kamu telah menyelesaikan kuis Matematika",
    time: "Hari ini",
    status: "Selesai",
  },
  {
    icon: "⇧",
    title: "Tugas Bahasa Indonesia",
    description: "File tugas berhasil dikirim",
    time: "Kemarin",
    status: "Menunggu Penilaian",
  },
  {
    icon: "▤",
    title: "Materi Pemrograman Web",
    description: "Kamu telah membuka materi pembelajaran",
    time: "2 hari yang lalu",
    status: "Dibaca",
  },
];

export default function SiswaPage() {
  const [activeMenu, setActiveMenu] =
    useState<Menu>("dashboard");

  const [search, setSearch] = useState("");

  const filteredActivities = activities.filter((item) =>
    `${item.title} ${item.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const pageTitles: Record<Menu, string> = {
    dashboard: "SELAMAT DATANG, SISWA!",
    materi: "Materi Pembelajaran",
    kuis: "Kuis",
    asesmen: "Asesmen",
    tugas: "Pengumpulan Tugas",
    aktivitas: "Aktivitas Saya",
  };

  const pageSubtitles: Record<Menu, string> = {
    dashboard: "Selamat belajar di E-Learning Citra Negara.",
    materi: "Lihat materi pembelajaran yang diberikan oleh guru.",
    kuis: "Kerjakan kuis yang telah diberikan oleh guru.",
    asesmen: "Lihat dan kerjakan asesmen pembelajaran.",
    tugas: "Kumpulkan tugas sesuai instruksi guru.",
    aktivitas: "Pantau riwayat dan bukti aktivitas belajar kamu.",
  };

  return (
    <div className="admin-layout">

      {/* SIDEBAR */}
      <aside className="admin-sidebar">

        <div className="brand">
          <div className="brand-title">
            CITRA NEGARA
          </div>

          <div className="brand-subtitle">
            E-Learning System
          </div>
        </div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`sidebar-item ${
                activeMenu === item.id ? "active" : ""
              }`}
              onClick={() => {
                setActiveMenu(item.id);
                setSearch("");
              }}
            >
              <span className="admin-menu-icon">
                {item.icon}
              </span>

              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <button
          className="logout-button"
          onClick={() => {
            window.location.href = "/login";
          }}
        >
          <span className="sidebar-icon">⇥</span>
          Logout
        </button>

      </aside>

      {/* MAIN */}
      <main className="admin-main">

        {/* TOPBAR */}
        <header className="admin-topbar">

          <div className="search-box">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Cari..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="topbar-right">
            <div className="admin-profile">

              <div className="profile-avatar">
                S
              </div>

              <div>
                <strong>Siswa</strong>
                <small>Peserta Didik</small>
              </div>

            </div>
          </div>

        </header>

        {/* CONTENT */}
        <section className="content">

          <div className="page-heading">
            <div>
              <h1>{pageTitles[activeMenu]}</h1>
              <p>{pageSubtitles[activeMenu]}</p>
            </div>
          </div>

          {/* DASHBOARD */}
          {activeMenu === "dashboard" && (
            <>
              <div className="stats-grid">

                <StatCard
                  icon="▤"
                  title="Materi Tersedia"
                  value="12"
                />

                <StatCard
                  icon="✎"
                  title="Kuis Tersedia"
                  value="5"
                />

                <StatCard
                  icon="▣"
                  title="Tugas Belum Dikumpulkan"
                  value="3"
                />

                <StatCard
                  icon="✓"
                  title="Aktivitas Selesai"
                  value="8"
                />

              </div>

              <div className="panel dashboard-data-panel">

                <div className="panel-header">
                  <div>
                    <h3>Aktivitas Terbaru</h3>
                    <p>
                      Riwayat aktivitas pembelajaran kamu.
                    </p>
                  </div>

                  <span className="live">
                    ● Terbaru
                  </span>
                </div>

                <div className="dashboard-data-list">

                  {filteredActivities.map((item, index) => (
                    <div
                      className="activity-item"
                      key={index}
                    >
                      <div className="activity-icon">
                        {item.icon}
                      </div>

                      <div className="activity-text">
                        <div>
                          <strong>{item.title}</strong>{" "}
                          <span>{item.description}</span>
                        </div>

                        <small>{item.time}</small>
                      </div>

                      <span className="student-status">
                        {item.status}
                      </span>

                    </div>
                  ))}

                </div>
              </div>

              <div className="panel student-info-panel">
                <h3>Informasi Pembelajaran</h3>
                <p>
                  Jangan lupa periksa materi, kuis, asesmen,
                  dan tugas yang diberikan oleh guru.
                </p>
              </div>
            </>
          )}

         {/* HALAMAN LAIN */}
{activeMenu !== "dashboard" && (
  <div className="panel student-empty-panel">
    <div className="student-empty-icon">
      {menuItems.find(
        (item) => item.id === activeMenu
      )?.icon}
    </div>

    <h3>{pageTitles[activeMenu]}</h3>

    <p>
      Halaman {pageTitles[activeMenu].toLowerCase()} akan dibuat pada tahap berikutnya.
    </p>
  </div>
       )}

        </section>

      </main>
    </div>
  );
}

function StatCard({
  icon,
  title,
  value,
}: {
  icon: string;
  title: string;
  value: string;
}) {
  return (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>

      <div>
        <span>{title}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}
