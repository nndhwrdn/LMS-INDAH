
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import "./login.css";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("MURID");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          role,
          remember,
        }),
      });

      const text = await response.text();
      let data;

      try {
        data = JSON.parse(text);
      } catch {
        console.error("Respons API bukan JSON:", text);
        throw new Error(
          "Server login mengalami error. Cek terminal VS Code."
        );
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Email atau password salah."
        );
      }

      switch (data.user.role) {
        case "ADMIN":
          router.push("/admin");
          break;
        case "GURU":
          router.push("/guru");
          break;
        case "MURID":
          router.push("/siswa");
          break;
        case "KEPSEK":
          router.push("/kepsek");
          break;
        case "WAKAKURI":
          router.push("/kurikulum");
          break;
        default:
          router.push("/");
      }
    } catch (err: any) {
      setError(
        err.message || "Terjadi kesalahan saat login."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      {/* BAGIAN KIRI */}
      <section className="login-left">
        <div className="coffee-decoration coffee-decoration-one" />
        <div className="coffee-decoration coffee-decoration-two" />

        <div className="brand-area">
          <div className="brand-top">
            <div className="brand-name">
              <small>LEARNING MANAGEMENT SYSTEM</small>
            </div>
          </div>

          <div className="welcome-divider"></div>

          <div className="welcome-content">
            <span className="welcome-label">
              YOUR LEARNING JOURNEY
            </span>

            <h1>
              Learn Today,
              <br />
              Lead Tomorrow.
            </h1>

            <p>
              Selamat datang di ruang belajar digital.
              Temukan pengalaman belajar yang lebih mudah,
              terarah, dan bermakna.
            </p>

            <div className="welcome-footer">
              <span className="footer-line" />
              <span>SLOWLY • SURELY</span>
            </div>
          </div>
        </div>
      </section>

      {/* BAGIAN KANAN */}
      <section className="login-right">
        <div className="login-box">
          <div className="login-heading">
            <span className="login-eyebrow">
              MEMBER ACCESS
            </span>

            <h2>Selamat Datang!</h2>

            <p>
              Silakan masuk menggunakan akun
              pembelajaran kamu.
            </p>
          </div>

          <form onSubmit={handleLogin}>
            {error && (
              <div className="login-error">
                {error}
              </div>
            )}

            {/* EMAIL */}
            <div className="form-group">
              <label htmlFor="email">
                Email Address
              </label>

              <div className="input-container">

                <input
                  id="email"
                  type="email"
                  placeholder="Masukkan Email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  required
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div className="form-group">
              <label htmlFor="password">
                Password
              </label>

              <div className="input-container">

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Masukkan Kata Sandi"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  required
                />

                <button
                  type="button"
                  className="password-eye"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  aria-label={
                    showPassword
                      ? "Sembunyikan password"
                      : "Tampilkan password"
                  }
                >
                  {showPassword ? "◉" : "◎"}
                </button>
              </div>
            </div>

            {/* OPTIONS */}
            <div className="login-options">
             
              <button
                type="button"
                className="forgot-button"
                onClick={() =>
                  alert(
                    "Fitur lupa kata sandi belum tersedia."
                  )
                }
              >
                Lupa kata sandi?
              </button>
            </div>

            {/* LOGIN */}
            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              <span>
                {loading ? "Memproses..." : "Masuk"}
              </span>

            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
