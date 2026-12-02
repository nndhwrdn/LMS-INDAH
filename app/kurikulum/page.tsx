
"use client";

import { useMemo, useState } from "react";
import "./kurikulum.css";

type Menu =
  | "Dashboard"
  | "Student Management"
  | "Teacher Management"
  | "Academic Reports";

const students = [
  { name: "Aditya Nugraha", nis: "210450912", cls: "X - Science 1", attendance: 98, grade: 89.5 },
  { name: "Bambang Pamungkas", nis: "210450877", cls: "XI - Social 1", attendance: 64, grade: 58.2 },
  { name: "Citra Sari", nis: "210450955", cls: "XII - Arts", attendance: 92, grade: 81.0 },
  { name: "Dedi Firmansyah", nis: "210450912", cls: "X - Science 2", attendance: 88, grade: 75.5 },
  { name: "Nadia Putri", nis: "210450963", cls: "XI - Science 2", attendance: 96, grade: 91.0 },
  { name: "Rizky Ramadhan", nis: "210450981", cls: "XII - Social 1", attendance: 85, grade: 78.5 },
  { name: "Salsa Amelia", nis: "210450992", cls: "X - Arts", attendance: 94, grade: 86.0 },
  { name: "Fajar Maulana", nis: "210451002", cls: "XI - Science 1", attendance: 72, grade: 69.0 },
];

const teachers = [
  { initials: "SA", name: "Siti Aminah, M.Pd.", id: "CN-23001", subject: "Mathematics", classes: "X IPA 1, XII IPA 3", rating: "4.9", status: "Active" },
  { initials: "AW", name: "Anton Wijaya, S.T.", id: "CN-23012", subject: "Computer Science", classes: "XII RPL 1, XII RPL 2", rating: "4.7", status: "Active" },
  { initials: "RL", name: "Rina Larasati, M.Hum.", id: "CN-23045", subject: "English Literature", classes: "XI Bahasa 1", rating: "4.8", status: "On Leave" },
  { initials: "BS", name: "Budi Santoso, S.Kom.", id: "CN-23056", subject: "Information Technology", classes: "X RPL 1, XI RPL 2", rating: "4.8", status: "Active" },
  { initials: "DW", name: "Dewi Wulandari, S.Pd.", id: "CN-23063", subject: "Physics", classes: "X IPA 2, XI IPA 1", rating: "4.6", status: "Active" },
];

const reports = [
  { name: "Final Semester Performance - Grade 10", level: "10th Grade (SMA)", date: "Dec 14, 2023", status: "Completed" },
  { name: "Mid-Term Academic Summary - Grade 11", level: "11th Grade (SMA)", date: "Nov 28, 2023", status: "Completed" },
  { name: "Teacher KPI & Feedback Report", level: "All Faculty", date: "Nov 20, 2023", status: "Processing" },
  { name: "Annual Enrollment & Retention Report", level: "Institutional", date: "Oct 15, 2023", status: "Completed" },
];

export default function KurikulumPage() {
  const [active, setActive] = useState<Menu>("Dashboard");
  const [search, setSearch] = useState("");
  const [studentClass, setStudentClass] = useState("All Classes");
  const [studentStatus, setStudentStatus] = useState("All Status");
  const [teacherDepartment, setTeacherDepartment] = useState("All Departments");
  const [showFilters, setShowFilters] = useState(false);
  const [notice, setNotice] = useState("");

  const filteredStudents = useMemo(
    () =>
      students.filter((student) => {
        const matchesSearch = `${student.name} ${student.nis} ${student.cls}`
          .toLowerCase()
          .includes(search.toLowerCase());

        const matchesClass =
          studentClass === "All Classes" ||
          student.cls.includes(studentClass);

        const matchesStatus =
          studentStatus === "All Status" ||
          (studentStatus === "Needs Attention"
            ? student.attendance < 75 || student.grade < 70
            : student.attendance >= 75 && student.grade >= 70);

        return matchesSearch && matchesClass && matchesStatus;
      }),
    [search, studentClass, studentStatus]
  );

  const filteredTeachers = useMemo(
    () =>
      teachers.filter(
        (teacher) =>
          `${teacher.name} ${teacher.subject} ${teacher.id}`
            .toLowerCase()
            .includes(search.toLowerCase()) &&
          (teacherDepartment === "All Departments" ||
            teacher.subject === teacherDepartment)
      ),
    [search, teacherDepartment]
  );

  function notify(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2800);
  }

  function downloadCSV(filename: string, header: string[], rows: (string | number)[][]) {
    const csv = [header, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replaceAll('"', '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;
    link.click();

    URL.revokeObjectURL(url);
  }

  function exportStudents() {
    const header = [
      "Student Name",
      "NIS",
      "Class",
      "Attendance",
      "Average Grade",
    ];

    const rows = filteredStudents.map((s) => [
      s.name,
      s.nis,
      s.cls,
      `${s.attendance}%`,
      s.grade,
    ]);

    downloadCSV("student-report.csv", header, rows);
  }

  function exportTeachers() {
    const header = [
      "Teacher",
      "ID",
      "Subject",
      "Managed Classes",
      "Rating",
      "Status",
    ];

    const rows = filteredTeachers.map((t) => [
      t.name,
      t.id,
      t.subject,
      t.classes,
      t.rating,
      t.status,
    ]);

    downloadCSV("teacher-report.csv", header, rows);
  }

  const navItems: { label: Menu; icon: string }[] = [
    { label: "Dashboard", icon: "▦" },
    { label: "Teacher Management", icon: "♙" },
    { label: "Student Management", icon: "♧" },
    { label: "Academic Reports", icon: "▤" },
  ];

  return (
    <div className="kur-layout">
      <aside className="kur-sidebar">
        <div className="kur-brand">
          <div className="brand-name">Citra Negara</div>
          <div className="brand-subtitle">Academic Excellence</div>
        </div>

        <nav className="kur-nav">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`kur-nav-item ${
                active === item.label ? "active" : ""
              }`}
              onClick={() => {
                setActive(item.label);
                setSearch("");
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <button
          className="kur-logout"
          onClick={() => (window.location.href = "/login")}
        >
          <span>⇥</span> Logout
        </button>
      </aside>

      <main className="kur-main">
        <header className="kur-topbar">
          <div className="top-search">
            <span>⌕</span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                active === "Teacher Management"
                  ? "Search teacher by name or ID..."
                  : active === "Student Management"
                  ? "Search students, NIS, or classes..."
                  : "Search resources, teachers, or students..."
              }
            />
          </div>

          <div className="top-actions">
            <button
              className="top-icon"
              aria-label="Notifications"
              onClick={() => notify("You are all caught up!")}
            >
              ♧<i />
            </button>

            <button
              className="top-icon"
              aria-label="Settings"
              onClick={() => notify("Settings will be available soon.")}
            >
              ⚙
            </button>

            <div className="profile">
              <div className="profile-text">
                <strong>Admin Kurikulum</strong>
                <small>ACADEMIC OVERSEER</small>
              </div>
              <div className="profile-avatar">AK</div>
            </div>
          </div>
        </header>

        <div className="kur-content">
          {active === "Dashboard" && (
            <Dashboard onNavigate={setActive} notify={notify} />
          )}

          {active === "Student Management" && (
            <StudentManagement
              data={filteredStudents}
              studentClass={studentClass}
              setStudentClass={setStudentClass}
              studentStatus={studentStatus}
              setStudentStatus={setStudentStatus}
              showFilters={showFilters}
              setShowFilters={setShowFilters}
              onExport={exportStudents}
              notify={notify}
            />
          )}

          {active === "Teacher Management" && (
            <TeacherManagement
              data={filteredTeachers}
              department={teacherDepartment}
              setDepartment={setTeacherDepartment}
              onExport={exportTeachers}
              notify={notify}
            />
          )}

          {active === "Academic Reports" && (
            <AcademicReports notify={notify} />
          )}
        </div>

        {notice && <div className="kur-toast">{notice}</div>}
      </main>
    </div>
  );
}

function Dashboard({
  onNavigate,
  notify,
}: {
  onNavigate: (menu: Menu) => void;
  notify: (message: string) => void;
}) {
  const performances = [
    {
      initials: "DS",
      name: "Drs. Ahmad Subagio",
      role: "Mathematics Specialist",
      grade: "92%",
      stars: "★★★★★",
    },
    {
      initials: "SR",
      name: "Siti Rahmawati, M.Pd",
      role: "Physics Department",
      grade: "89%",
      stars: "★★★★★",
    },
    {
      initials: "BS",
      name: "Budi Santoso, S.Kom",
      role: "ICT & Digital Literacy",
      grade: "85%",
      stars: "★★★★☆",
    },
  ];

  return (
    <>
      <section className="welcome-banner">
        <div>
          <h1>Halo, Admin Kurikulum!</h1>
          <p>
            Selamat datang kembali di Pusat Kendali Akademik Citra Negara.
            Pantau performa sekolah dan kelola kurikulum Anda secara efisien.
          </p>

          <div className="banner-actions">
            <button
              className="btn-blue"
              onClick={() => onNavigate("Academic Reports")}
            >
              Lihat Jadwal Hari Ini
            </button>

            <button
              className="btn-outline-light"
              onClick={() => onNavigate("Academic Reports")}
            >
              Download Laporan Bulanan
            </button>
          </div>
        </div>
      </section>

      <section className="stat-grid">
        <StatCard icon="♧" label="Total Guru" value="124" />
        <StatCard icon="♟" label="Total Murid" value="2,840" />
        <StatCard icon="▣" label="Kelas Aktif" value="56" />
      </section>

      <div className="dashboard-grid">
        <section className="panel performance-panel">
          <div className="panel-heading">
            <h2>Teacher Performance Overview</h2>
            <div className="mini-tabs">
              <button>This Week</button>
              <button className="selected">Monthly</button>
            </div>
          </div>

          <div className="performance-list">
            {performances.map((p) => (
              <div className="performance-row" key={p.name}>
                <div className="teacher-person">
                  <div className="person-avatar">{p.initials}</div>
                  <div>
                    <strong>{p.name}</strong>
                    <small>{p.role}</small>
                  </div>
                </div>

                <div className="performance-metric">
                  <small>Avg Grade</small>
                  <b>{p.grade}</b>
                </div>

                <div className="performance-metric">
                  <small>Satisfaction</small>
                  <b className="stars">{p.stars}</b>
                </div>

                <button
                  className="dots"
                  onClick={() => notify(`Performance ${p.name}`)}
                >
                  ⋮
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="panel schedule-panel">
          <div className="panel-heading">
            <h2>Schedule Summary</h2>
            <small className="date-label">
              Today, 24
              <br />
              May
            </small>
          </div>

          <div className="schedule-list">
            <Schedule
              time="08:00"
              end="09:30"
              title="Kurikulum Meeting"
              detail="Ruang Rapat Utama"
              dark
            />
            <Schedule
              time="10:00"
              end="11:30"
              title="Class Observation"
              detail="Grade 12 Science"
            />
            <Schedule
              time="13:00"
              end="15:00"
              title="LMS Update Workshop"
              detail="Lab Komputer 2"
            />
            <Schedule
              time="15:30"
              end="17:00"
              title="Academic Reporting"
              detail="Review Period Q2"
            />
          </div>

          <button
            className="add-schedule"
            onClick={() => notify("Form jadwal akan segera tersedia.")}
          >
            ＋ Add New Schedule
          </button>
        </section>
      </div>

      <section className="bottom-stats">
        <div className="bottom-stat">
          <span>▣</span>
          <div>
            <small>Pending Reviews</small>
            <strong>12 Teachers</strong>
          </div>
        </div>

        <div className="bottom-stat">
          <span>♧</span>
          <div>
            <small>Graduation Readiness</small>
            <strong>94.2%</strong>
          </div>
        </div>

        <div className="bottom-stat">
          <span>☁</span>
          <div>
            <small>System Uptime</small>
            <strong>99.9%</strong>
          </div>
        </div>
      </section>
    </>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) {
  return (
    <div className="stat-card">
      <span className="stat-icon">{icon}</span>
      <small>{label}</small>
      <strong>{value}</strong>
    </div>
  );
}

function Schedule({
  time,
  end,
  title,
  detail,
  dark = false,
}: {
  time: string;
  end: string;
  title: string;
  detail: string;
  dark?: boolean;
}) {
  return (
    <div className={`schedule-item ${dark ? "dark" : ""}`}>
      <div className="schedule-time">
        {time}
        <br />
        {end}
      </div>
      <div>
        <strong>{title}</strong>
        <small>{detail}</small>
      </div>
    </div>
  );
}

function StudentManagement(props: {
  data: typeof students;
  studentClass: string;
  setStudentClass: (v: string) => void;
  studentStatus: string;
  setStudentStatus: (v: string) => void;
  showFilters: boolean;
  setShowFilters: (v: boolean) => void;
  onExport: () => void;
  notify: (m: string) => void;
}) {
  return (
    <>
      <div className="page-heading-row">
        <div>
          <h1>Student Management</h1>
          <p>
            Oversee academic standing and records for the entire student body.
          </p>
        </div>

        <button
          className="btn-navy"
          onClick={() =>
            props.notify("Form registrasi siswa akan segera tersedia.")
          }
        >
          ♟ &nbsp; Register New Student
        </button>
      </div>

      <section className="student-stats">
        <div className="student-stat">
          <small>Total Students</small>
          <strong>1,248</strong>
          <span className="green-text">↗ +2.1% this month</span>
          <div className="stat-watermark">♟</div>
        </div>

        <div className="student-stat">
          <small>
            Students Needing
            <br />
            Attention
          </small>
          <strong className="red-text">42</strong>
          <span>
            Low grades or &lt;75%
            <br />
            attendance
          </span>
          <div className="alert-watermark">△</div>
        </div>

        <div className="student-stat">
          <small>Average Attendance</small>
          <strong className="blue-text">94.2%</strong>
          <span className="green-text">↗ Above target (90%)</span>
          <div className="stat-watermark">♧</div>
        </div>
      </section>

      <section className="table-panel">
        <div className="table-toolbar">
          <div className="filter-left">
            <label>Class:</label>
            <select
              value={props.studentClass}
              onChange={(e) => props.setStudentClass(e.target.value)}
            >
              <option>All Classes</option>
              <option>X</option>
              <option>XI</option>
              <option>XII</option>
            </select>

            <label>Status:</label>
            <select
              value={props.studentStatus}
              onChange={(e) => props.setStudentStatus(e.target.value)}
            >
              <option>All Status</option>
              <option>Needs Attention</option>
              <option>Good Standing</option>
            </select>
          </div>

          <div className="filter-right">
            <button
              className="btn-light"
              onClick={() => props.setShowFilters(!props.showFilters)}
            >
              ☷ &nbsp; Advanced Filters
            </button>

            <button className="btn-light" onClick={props.onExport}>
              ⇩ &nbsp; Export CSV
            </button>
          </div>
        </div>

        {props.showFilters && (
          <div className="advanced-filter">
            Showing students based on class and academic status. Use the
            search field above to find a name or NIS.
          </div>
        )}

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>STUDENT NAME</th>
                <th>NIS</th>
                <th>CLASS</th>
                <th>ATTENDANCE</th>
                <th>AVG. GRADE</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {props.data.map((s, i) => (
                <tr key={s.nis + s.name}>
                  <td>
                    <div className="student-person">
                      <span className={`student-avatar avatar-${i % 4}`}>
                        {s.name
                          .split(" ")
                          .map((x) => x[0])
                          .slice(0, 2)
                          .join("")}
                      </span>
                      <div>
                        <strong>{s.name}</strong>
                        <small>
                          {s.name.toLowerCase().replaceAll(" ", ".")}
                          @citr negara.sch.id
                        </small>
                      </div>
                    </div>
                  </td>

                  <td>{s.nis}</td>

                  <td>
                    <span className="class-pill">{s.cls}</span>
                  </td>

                  <td>
                    <div className="attendance-cell">
                      <strong
                        className={
                          s.attendance < 75 ? "red-text" : "green-text"
                        }
                      >
                        {s.attendance}%
                      </strong>
                      <span className="progress">
                        <i style={{ width: `${s.attendance}%` }} />
                      </span>
                    </div>
                  </td>

                  <td>
                    <strong className={s.grade < 70 ? "red-text" : ""}>
                      {s.grade.toFixed(1)}
                    </strong>
                  </td>

                  <td>
                    <div className="action-buttons">
                      <button
                        onClick={() =>
                          props.notify(`Melihat profil ${s.name}`)
                        }
                      >
                        ◎
                      </button>
                      <button
                        onClick={() =>
                          props.notify(`Mengedit data ${s.name}`)
                        }
                      >
                        ✎
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <span>
            Showing {props.data.length ? 1 : 0} to {props.data.length} of
            1,248 students
          </span>

          <div className="pagination">
            <button>‹</button>
            <button className="current">1</button>
            <button>2</button>
            <button>3</button>
            <span>...</span>
            <button>125</button>
            <button>›</button>
          </div>
        </div>
      </section>
    </>
  );
}

function TeacherManagement(props: {
  data: typeof teachers;
  department: string;
  setDepartment: (v: string) => void;
  onExport: () => void;
  notify: (m: string) => void;
}) {
  return (
    <>
      <div className="page-heading-row teacher-heading">
        <div>
          <div className="breadcrumbs">
            Management &nbsp;›&nbsp; <b>Teacher Management</b>
          </div>
          <h1>Teaching Staff Directory</h1>
          <p>
            Manage educator profiles, assignments, and performance monitoring.
          </p>
        </div>

        <button className="btn-navy" onClick={props.onExport}>
          ⇩ &nbsp; Export Teacher Data
        </button>
      </div>

      <section className="teacher-overview">
        <div className="overview-card">
          <span>♟</span>
          <small className="green-text">↗ +4 this month</small>
          <label>Total Teachers</label>
          <strong>128</strong>
        </div>

        <div className="overview-card">
          <span>▣</span>
          <small>Active Courses</small>
          <label>Subjects Managed</label>
          <strong>42</strong>
        </div>

        <div className="rating-card">
          <small>Average Performance</small>
          <strong>
            4.8 / 5.0 <span>★★★★★</span>
          </strong>
          <p>
            Based on student and peer evaluations for Semester 2
          </p>
        </div>
      </section>

      <section className="teacher-table-panel">
        <div className="teacher-table-toolbar">
          <select
            value={props.department}
            onChange={(e) => props.setDepartment(e.target.value)}
          >
            <option>All Departments</option>
            <option>Mathematics</option>
            <option>Computer Science</option>
            <option>English Literature</option>
            <option>Information Technology</option>
            <option>Physics</option>
          </select>

          <span>
            Performance: <b>High</b>
          </span>

          <small>Showing 1-{props.data.length} of 128 Teachers</small>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>TEACHER INFO</th>
                <th>SUBJECT</th>
                <th>MANAGED CLASS</th>
                <th>RATING</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {props.data.map((t, i) => (
                <tr key={t.id}>
                  <td>
                    <div className="student-person">
                      <span className={`teacher-avatar teacher-color-${i % 4}`}>
                        {t.initials}
                      </span>
                      <div>
                        <strong>{t.name}</strong>
                        <small>ID: {t.id}</small>
                      </div>
                    </div>
                  </td>

                  <td>{t.subject}</td>
                  <td>{t.classes}</td>

                  <td>
                    <b>
                      {t.rating} <span className="stars">★</span>
                    </b>
                  </td>

                  <td>
                    <span
                      className={`status-pill ${
                        t.status === "Active"
                          ? "status-active"
                          : "status-leave"
                      }`}
                    >
                      {t.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="dots"
                      onClick={() => props.notify(`Detail guru ${t.name}`)}
                    >
                      ⋮
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <span>Previous</span>

          <div className="pagination">
            <button className="current">1</button>
            <button>2</button>
            <button>3</button>
            <span>...</span>
            <button>13</button>
          </div>

          <button className="text-button">Next</button>
        </div>
      </section>

      <div className="teacher-lower-grid">
        <section className="panel trends-panel">
          <h2>Staffing Performance Trends</h2>
          <p>
            Aggregate evaluation scores across different academic departments
            for the current academic year.
          </p>

          <Trend label="Science & Mathematics" value={92} />
          <Trend label="Language & Arts" value={88} />
          <Trend label="Information Technology" value={96} />

          <button
            className="text-button"
            onClick={() => props.notify("Analisis detail belum tersedia.")}
          >
            View Detailed Analysis →
          </button>
        </section>

        <section className="growth-card">
          <span>♧</span>
          <h3>Professional Growth</h3>
          <p>
            12 teachers are currently enrolled in 'Digital Pedagogy 2024'
            certification.
          </p>

          <button
            onClick={() =>
              props.notify("Halaman pelatihan akan segera tersedia.")
            }
          >
            Manage Training
          </button>
        </section>
      </div>
    </>
  );
}

function Trend({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="trend-row">
      <div>
        <span>{label}</span>
        <b>{value}% Satisfaction</b>
      </div>
      <div className="trend-track">
        <i style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function AcademicReports({
  notify,
}: {
  notify: (message: string) => void;
}) {
  return (
    <>
      <div className="reports-heading">
        <div>
          <h1>Academic Reports</h1>
          <p>
            Generate, view, and manage curriculum-wide
            <br />
            performance metrics.
          </p>
        </div>

        <div className="report-controls">
          <label>
            Academic Year
            <select defaultValue="2023/2024">
              <option>2023/2024</option>
              <option>2024/2025</option>
              <option>2025/2026</option>
            </select>
          </label>

          <label>
            Semester
            <select defaultValue="Ganjil (Odd)">
              <option>Ganjil (Odd)</option>
              <option>Genap (Even)</option>
            </select>
          </label>

          <button
            className="btn-navy"
            onClick={() => notify("Laporan akademik sedang dibuat.")}
          >
            ⇧ &nbsp; Generate Academic Report
          </button>
        </div>
      </div>

      <section className="reports-panel">
        <div className="panel-heading">
          <h2>Recent Reports</h2>

          <div className="report-actions">
            <button
              className="btn-light"
              onClick={() => notify("Filter laporan dipilih.")}
            >
              ☷ Filter
            </button>

            <button
              className="text-button"
              onClick={() =>
                notify("Export CSV laporan akan segera tersedia.")
              }
            >
              ⇩ Export CSV
            </button>
          </div>
        </div>

        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>REPORT NAME</th>
                <th>LEVEL</th>
                <th>GENERATED DATE</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {reports.map((r) => (
                <tr key={r.name}>
                  <td>
                    <div className="report-name">
                      <span>▤</span>
                      <strong>{r.name}</strong>
                    </div>
                  </td>

                  <td>{r.level}</td>
                  <td>{r.date}</td>

                  <td>
                    <span
                      className={`status-pill ${
                        r.status === "Completed"
                          ? "status-active"
                          : "status-processing"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="download-link"
                      onClick={() =>
                        notify(`${r.name}: file demo belum tersedia.`)
                      }
                    >
                      ⇩ Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="top-subjects">
        <h2>Top Performing Subjects</h2>

        {[
          ["Mathematics", "Dr. Sarah Wilson", "89.4%"],
          ["Physics", "Prof. Ahmad", "86.2%"],
          ["English Literature", "Jane Doe, M.Pd", "85.9%"],
          ["Bahasa Indonesia", "Budi Santoso", "84.1%"],
        ].map(([subject, teacher, score], i) => (
          <div
            className={`subject-row ${
              i === 0 ? "subject-featured" : ""
            }`}
            key={subject}
          >
            <span>▤</span>
            <div>
              <strong>{subject}</strong>
              <small>{teacher}</small>
            </div>
            <b>{score}</b>
          </div>
        ))}

        <button
          onClick={() =>
            notify("Daftar seluruh mata pelajaran akan segera tersedia.")
          }
        >
          View All Subjects
        </button>
      </section>
    </>
  );
}
