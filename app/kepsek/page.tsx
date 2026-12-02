
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import "./kepsek.css";

type Menu = "Beranda" | "Kelas" | "Nilai";

const students = [
  { name: "Bambang R.", kelas: "XII IPA 1", nilai: 98.2 },
  { name: "Ani Nuraini", kelas: "XII IPA 3", nilai: 97.8 },
  { name: "Dedi Setiadi", kelas: "XII IPA 2", nilai: 96.5 },
];

const classes = [
  { kelas: "X IPS 4", wali: "Drs. Mulyadi", siswa: 12 },
  { kelas: "XII IPS 2", wali: "Siti Aminah, M.Pd", siswa: 8 },
  { kelas: "XII IPA 5", wali: "Budi Hartono", siswa: 5 },
];

const departments = [
  { name: "MIPA", description: "Mathematics & Science", score: 86.2 },
  { name: "IPS", description: "Social Sciences", score: 81.4 },
  { name: "Bahasa", description: "Language & Arts", score: 89.7 },
  { name: "Agama", description: "Religious Studies", score: 84.3 },
];

export default function KepsekPage() {
  const router = useRouter();
  const [activeMenu, setActiveMenu] = useState<Menu>("Beranda");
  const [search, setSearch] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  const handleDownload = () => {
    const content = [
      "LAPORAN AKADEMIK SEKOLAH - CITRA NEGARA",
      "Tahun Ajaran 2023/2024",
      "",
      "Total Guru: 48",
      "Total Siswa: 1.240",
      "Rata-rata Nilai: 84.5",
      "Kelas Aktif: 36",
      "",
      "TOP PERFORMING STUDENTS",
      ...students.map(
        (s) => `${s.name} | ${s.kelas} | ${s.nilai}`
      ),
    ].join("\n");

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Laporan-Akademik-Kepsek.txt";
    link.click();

    URL.revokeObjectURL(url);
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="kepsek-layout">
      {/* SIDEBAR */}
      <aside className="kepsek-sidebar">
        <div className="kepsek-logo">CITRA NEGARA</div>

        <nav className="kepsek-navigation">
          <button
            className={activeMenu === "Beranda" ? "active" : ""}
            onClick={() => setActiveMenu("Beranda")}
          >
            <span>⌂</span> Beranda
          </button>

          <button
            className={activeMenu === "Kelas" ? "active" : ""}
            onClick={() => setActiveMenu("Kelas")}
          >
            <span>▦</span> Kelas
          </button>

          <button
            className={activeMenu === "Nilai" ? "active" : ""}
            onClick={() => setActiveMenu("Nilai")}
          >
            <span>☆</span> Nilai
          </button>
        </nav>

        <button className="kepsek-logout" onClick={handleLogout}>
          <span>⇥</span> Keluar
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="kepsek-main">
        {/* TOPBAR */}
        <header className="kepsek-topbar">
          <div className="kepsek-school-name">
            Citra Negara
          </div>

          <div className="kepsek-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Cari data nilai..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="kepsek-profile">
            <div>
              <strong>Dr. Ahmad Subarjo</strong>
              <small>PRINCIPAL</small>
            </div>
            <div className="kepsek-avatar">AS</div>
          </div>
        </header>

        <div className="kepsek-content">
          {/* PAGE TITLE */}
          <div className="kepsek-heading">
            <div>
              <h1>
                {activeMenu === "Beranda"
                  ? "Dashboard Ringkasan"
                  : activeMenu === "Kelas"
                  ? "Ringkasan Kelas"
                  : "Laporan Nilai Akademik"}
              </h1>

              <p>
                {activeMenu === "Beranda"
                  ? "Pantau performa akademik sekolah secara keseluruhan."
                  : activeMenu === "Kelas"
                  ? "Pantau perkembangan dan kondisi seluruh kelas."
                  : "Pantau hasil pencapaian akademik seluruh siswa."}
              </p>
            </div>

            <button className="kepsek-download" onClick={handleDownload}>
              ↓ &nbsp; Download Report
            </button>
          </div>

          {/* BERANDA */}
          {activeMenu === "Beranda" && (
            <>
              <section className="kepsek-stats">
                <div className="kepsek-stat-card">
                  <div className="stat-icon blue">♙</div>
                  <span className="stat-growth">↗ +2</span>
                  <small>Total Guru</small>
                  <h2>48</h2>
                </div>

                <div className="kepsek-stat-card">
                  <div className="stat-icon light-blue">♧</div>
                  <span className="stat-growth">↗ +12</span>
                  <small>Total Siswa</small>
                  <h2>1.240</h2>
                </div>

                <div className="kepsek-stat-card">
                  <div className="stat-icon gray">▧</div>
                  <span className="stat-growth">↗ +0.5%</span>
                  <small>Rata-rata Nilai</small>
                  <h2>84.2</h2>
                </div>

                <div className="kepsek-stat-card">
                  <div className="stat-icon red">▦</div>
                  <span className="stat-period">Ganjil</span>
                  <small>Kelas Aktif</small>
                  <h2>36</h2>
                </div>
              </section>

              {/* CHART */}
              <section className="kepsek-chart-section">
                <div className="kepsek-chart-card">
                  <div className="kepsek-card-heading">
                    <h3>Perbandingan Nilai Rata-rata per Jenjang</h3>
                    <div className="chart-legend">
                      <span><i className="legend-ipa" /> IPA</span>
                      <span><i className="legend-ips" /> IPS</span>
                    </div>
                  </div>

                  <div className="kepsek-chart">
                    {[
                      { label: "Kelas X", ipa: 72, ips: 68 },
                      { label: "Kelas XI", ipa: 78, ips: 76 },
                      { label: "Kelas XII", ipa: 85, ips: 82 },
                    ].map((item) => (
                      <div className="chart-group" key={item.label}>
                        <div className="chart-bars">
                          <div
                            className="chart-bar ipa"
                            style={{ height: `${item.ipa}%` }}
                            title={`IPA ${item.ipa}`}
                          />
                          <div
                            className="chart-bar ips"
                            style={{ height: `${item.ips}%` }}
                            title={`IPS ${item.ips}`}
                          />
                        </div>
                        <strong>{item.label}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="kepsek-summary-column">
                  <div className="kepsek-average-card">
                    <small>RATA-RATA SEKOLAH</small>
                    <h2>84.5</h2>
                    <p>↗ +2.4% semester lalu</p>
                    <span>▰</span>
                  </div>

                  <div className="kepsek-graduation-card">
                    <small>Tingkat Kelulusan KKM</small>
                    <h2>92.8%</h2>
                    <div className="progress-track">
                      <div className="progress-fill" />
                    </div>
                  </div>
                </div>
              </section>

              {/* TABLES */}
              <section className="kepsek-tables">
                <div className="kepsek-table-card">
                  <div className="kepsek-card-heading">
                    <h3>♙ Top Performing Students</h3>
                    <button onClick={() => setActiveMenu("Nilai")}>
                      Lihat Semua
                    </button>
                  </div>

                  <table>
                    <thead>
                      <tr>
                        <th>Nama Siswa</th>
                        <th>Kelas</th>
                        <th>Rata-rata</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredStudents.map((student, index) => (
                        <tr key={student.name}>
                          <td>
                            <span className="student-number">
                              {index + 1}
                            </span>
                            {student.name}
                          </td>
                          <td>{student.kelas}</td>
                          <td>
                            <strong className="student-score">
                              {student.nilai}
                            </strong>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {filteredStudents.length === 0 && (
                    <p className="kepsek-empty">Siswa tidak ditemukan.</p>
                  )}
                </div>

                <div className="kepsek-table-card">
                  <div className="kepsek-card-heading">
                    <h3>⚠ Classes Needing Attention</h3>
                    <button className="review-button" onClick={() => setActiveMenu("Kelas")}>
                      Review Detail
                    </button>
                  </div>

                  <table>
                    <thead>
                      <tr>
                        <th>Kelas</th>
                        <th>Wali Kelas</th>
                        <th>Di bawah KKM</th>
                      </tr>
                    </thead>
                    <tbody>
                      {classes.map((item) => (
                        <tr key={item.kelas}>
                          <td>{item.kelas}</td>
                          <td>{item.wali}</td>
                          <td>
                            <span className="attention-badge">
                              {item.siswa} Siswa
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* DEPARTMENT */}
              <section className="kepsek-departments">
                <h3>Departmental Performance Index</h3>

                <div className="department-grid">
                  {departments.map((department) => (
                    <div className="department-card" key={department.name}>
                      <div className="department-icon">▣</div>
                      <strong>{department.score}</strong>
                      <h4>{department.name}</h4>
                      <small>{department.description}</small>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* HALAMAN KELAS */}
          {activeMenu === "Kelas" && (
            <section className="kepsek-detail-card">
              <h3>Daftar Kelas dengan Perhatian Khusus</h3>
              <p className="detail-description">
                Daftar kelas yang memiliki siswa dengan nilai di bawah KKM.
              </p>

              <table>
                <thead>
                  <tr>
                    <th>Kelas</th>
                    <th>Wali Kelas</th>
                    <th>Siswa di bawah KKM</th>
                  </tr>
                </thead>
                <tbody>
                  {classes.map((item) => (
                    <tr key={item.kelas}>
                      <td>{item.kelas}</td>
                      <td>{item.wali}</td>
                      <td>
                        <span className="attention-badge">
                          {item.siswa} Siswa
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          {/* HALAMAN NILAI */}
          {activeMenu === "Nilai" && (
            <section className="kepsek-detail-card">
              <h3>Daftar Nilai Siswa Terbaik</h3>
              <p className="detail-description">
                Ringkasan hasil akademik siswa berdasarkan nilai rata-rata.
              </p>

              <table>
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Nama Siswa</th>
                    <th>Kelas</th>
                    <th>Nilai Rata-rata</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student, index) => (
                    <tr key={student.name}>
                      <td>{index + 1}</td>
                      <td>{student.name}</td>
                      <td>{student.kelas}</td>
                      <td>
                        <strong className="student-score">
                          {student.nilai}
                        </strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
