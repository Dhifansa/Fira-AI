"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import Link from "next/link";
import { getAuthToken } from "@/lib/api";
import "./landing.css";

type MockupState = "active" | "empty" | "loading" | "alert";
type InfoModalKey = "contact" | "privacy" | "terms" | null;

const HOW_IT_WORKS_STEPS = [
  {
    num: "01",
    title: "Catat Data Keuangan Anda",
    short: "Masukkan pemasukan, pengeluaran, anggaran, dan tujuan tabungan.",
    detailTitle: "Mulai dari Rp 0 sesuai kondisi nyata Anda",
    detailDesc:
      "Buat akun FIRA lalu catat transaksi harian, batas pagu anggaran kategori, atau daftar langganan bulanan. Seluruh data tersimpan rapi di PostgreSQL khusus untuk akun Anda.",
    highlights: [
      "13 kategori pemasukan dan pengeluaran langsung siap dipakai",
      "Pencatatan cepat dari tombol Tambah Transaksi di Dashboard",
      "Bisa digunakan mahasiswa maupun pekerja muda tanpa koneksi mutasi bank",
    ],
    ctaText: "Mulai Catat Transaksi",
    ctaHref: "/transactions",
  },
  {
    num: "02",
    title: "Biarkan FIRA Menganalisis",
    short: "FIRA membaca pola belanja, pagu anggaran, dan ketahanan kas.",
    detailTitle: "Evaluasi otomatis begitu transaksi masuk",
    detailDesc:
      "Setiap catatan baru langsung dihitung oleh mesin evaluasi FIRA untuk mendeteksi pos pengeluaran terbesar, sisa anggaran kategori, rasio tabungan, hingga status cuaca finansial.",
    highlights: [
      "Deteksi lonjakan belanja dan langganan pasif di Smart Auditor",
      "Perhitungan rasio tabungan dan dana darurat secara otomatis",
      "Konteks buku kas siap didiskusikan bersama asisten Financial Twin",
    ],
    ctaText: "Lihat Contoh Audit di Smart Auditor",
    ctaHref: "/smart-auditor",
  },
  {
    num: "03",
    title: "Ambil Keputusan Lebih Terukur",
    short: "Gunakan hasil analisis dan simulasi untuk merencanakan langkah berikutnya.",
    detailTitle: "Uji rencana sebelum mengeluarkan uang",
    detailDesc:
      "Gunakan rekomendasi penghematan untuk memperbarui batas anggaran dalam satu klik, atau uji rencana cicilan barang di What-If Simulator sebelum mengambil komitmen pembayaran.",
    highlights: [
      "Bandingkan opsi bayar tunai, cicilan, atau menabung terlebih dahulu",
      "Simpan skenario simulasi langsung menjadi target Financial Goals",
      "Pantau kesiapan dana cadangan lewat indikator Aman, Waspada, dan Berisiko",
    ],
    ctaText: "Coba Simulasi Keputusan",
    ctaHref: "/what-if-simulator",
  },
];

const MODAL_INFO: Record<
  Exclude<InfoModalKey, null>,
  { title: string; paragraphs: string[] }
> = {
  contact: {
    title: "Kontak Tim Pengembang FIRA",
    paragraphs: [
      "FIRA AI dikembangkan sebagai proyek mata kuliah Pemrograman Web pada Program Studi Sistem Informasi.",
      "Untuk pertanyaan, masukan fitur, atau pelaporan kendala penggunaan, Anda dapat menghubungi tim melalui repositori proyek di GitHub (github.com/Dhifansa/Fira-AI) atau melalui sesi diskusi presentasi kelas.",
    ],
  },
  privacy: {
    title: "Kebijakan Privasi FIRA",
    paragraphs: [
      "1. Penyimpanan Akun & Kata Sandi: Kata sandi akun disimpan dalam bentuk hash terenkripsi menggunakan bcryptjs dan sesi dilindungi menggunakan JSON Web Token (JWT).",
      "2. Isolasi Data Keuangan: Seluruh transaksi, pagu anggaran, langganan, dan tujuan keuangan dikaitkan langsung ke user_id akun Anda di database PostgreSQL sehingga tidak dapat dilihat oleh pengguna lain.",
      "3. Pemrosesan Chat Financial Twin: Saat Anda mengirim pertanyaan di halaman Financial Twin, ringkasan metrik kas Anda dikirim sebagai konteks percakapan ke layanan Google Gemini API semata-mata untuk menjawab pertanyaan Anda.",
    ],
  },
  terms: {
    title: "Ketentuan Layanan Penggunaan",
    paragraphs: [
      "1. Tujuan Edukasi & Perencanaan Pribadi: FIRA membantu pencatatan kas, pemantauan anggaran, dan simulasi proyeksi matematis. Seluruh rekomendasi bukan merupakan nasihat investasi berlisensi.",
      "2. Kendali Penuh Pengguna: FIRA tidak menarik dana maupun meminta akses kredensial perbankan Anda. Keakuratan perhitungan bergantung pada transaksi yang Anda catat.",
    ],
  },
};

export default function LandingPage() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window !== "undefined") {
      const saved = window.localStorage.getItem("fira_landing_theme");
      if (saved === "dark" || saved === "light") return saved;
    }
    return "light";
  });
  const [hasSession, setHasSession] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return Boolean(getAuthToken());
    }
    return false;
  });
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [mockupState, setMockupState] = useState<MockupState>("active");
  const [activeStep, setActiveStep] = useState(0);
  const [openModal, setOpenModal] = useState<InfoModalKey>(null);

  useEffect(() => {
    const syncAuth = () => setHasSession(Boolean(getAuthToken()));
    window.addEventListener("fira-auth-change", syncAuth);
    return () => window.removeEventListener("fira-auth-change", syncAuth);
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileNavOpen(false);
        setOpenModal(null);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    window.localStorage.setItem("fira_landing_theme", next);
  };

  const triggerLoadingPreview = () => {
    setMockupState("loading");
    window.setTimeout(() => {
      setMockupState("active");
    }, 450);
  };

  const currentStep = HOW_IT_WORKS_STEPS[activeStep];

  return (
    <div className="lp-root" data-lp-theme={theme}>
      <a href="#beranda" className="lp-skip">
        Lewati ke konten utama
      </a>

      {/* 4.1 Navbar */}
      <header className="lp-navbar">
        <div className="lp-navbar-inner">
          <Link href="/" className="lp-logo-box" aria-label="Beranda FIRA AI">
            <img
              src="/FIRA-Logo-Full-Vector.svg"
              alt="Logo FIRA AI"
              width={136}
              height={51}
              fetchPriority="high"
              style={{ height: "40px", width: "auto", display: "block" }}
            />
          </Link>

          <nav className="lp-nav-menu" aria-label="Navigasi utama">
            <a href="#beranda" className="lp-nav-link">
              Beranda
            </a>
            <a href="#fitur" className="lp-nav-link">
              Fitur
            </a>
            <a href="#cara-kerja" className="lp-nav-link">
              Cara Kerja
            </a>
            <a href="#tentang" className="lp-nav-link">
              Tentang
            </a>
            <a href="#faq" className="lp-nav-link">
              FAQ
            </a>
          </nav>

          <div className="lp-nav-actions">
            <button
              type="button"
              onClick={toggleTheme}
              className="lp-btn-ghost"
              aria-label={
                theme === "light" ? "Aktifkan mode gelap" : "Aktifkan mode terang"
              }
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                {theme === "light" ? (
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                ) : (
                  <>
                    <circle cx="12" cy="12" r="5" />
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                  </>
                )}
              </svg>
              <span>{theme === "light" ? "Gelap" : "Terang"}</span>
            </button>

            <Link
              href={hasSession ? "/dashboard" : "/login"}
              className="lp-btn-outline lp-hide-mobile"
            >
              {hasSession ? "Dashboard" : "Masuk"}
            </Link>

            <Link
              href={hasSession ? "/dashboard" : "/register"}
              className="lp-btn-solid lp-hide-mobile"
            >
              {hasSession ? "Buka Aplikasi FIRA" : "Mulai Gratis"}
            </Link>

            <button
              type="button"
              className="lp-btn-outline lp-burger"
              aria-expanded={mobileNavOpen}
              aria-controls="lp-mobile-drawer"
              aria-label={mobileNavOpen ? "Tutup menu" : "Buka menu"}
              onClick={() => setMobileNavOpen((prev) => !prev)}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                {mobileNavOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M3 6h18M3 12h18M3 18h18" />
                )}
              </svg>
              <span>Menu</span>
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <nav
            id="lp-mobile-drawer"
            className="lp-mobile-nav"
            aria-label="Navigasi seluler"
          >
            <a
              href="#beranda"
              className="lp-nav-link"
              onClick={() => setMobileNavOpen(false)}
            >
              Beranda
            </a>
            <a
              href="#fitur"
              className="lp-nav-link"
              onClick={() => setMobileNavOpen(false)}
            >
              Fitur
            </a>
            <a
              href="#cara-kerja"
              className="lp-nav-link"
              onClick={() => setMobileNavOpen(false)}
            >
              Cara Kerja
            </a>
            <a
              href="#tentang"
              className="lp-nav-link"
              onClick={() => setMobileNavOpen(false)}
            >
              Tentang
            </a>
            <a
              href="#faq"
              className="lp-nav-link"
              onClick={() => setMobileNavOpen(false)}
            >
              FAQ
            </a>
            <div className="lp-mobile-cta-pair">
              <Link
                href={hasSession ? "/dashboard" : "/login"}
                className="lp-btn-outline"
                onClick={() => setMobileNavOpen(false)}
              >
                {hasSession ? "Dashboard" : "Masuk"}
              </Link>
              <Link
                href={hasSession ? "/dashboard" : "/register"}
                className="lp-btn-solid"
                onClick={() => setMobileNavOpen(false)}
              >
                {hasSession ? "Buka Aplikasi" : "Mulai Gratis"}
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* 4.2 Hero Section */}
        <section id="beranda" className="lp-hero" aria-labelledby="hero-title">
          <div className="lp-wrap">
            <div className="lp-hero-layout">
              <div>
                <h1 id="hero-title">
                  Kehidupan Finansial Anda, Lebih Terarah dengan Analisis Tepat.
                </h1>
                <p className="lp-hero-desc">
                  Kendalikan keuangan pribadi Anda melalui evaluasi berbasis data. Catat pengeluaran, pahami kebiasaan belanja, susun anggaran yang lebih terukur, dan ambil keputusan finansial lebih matang bersama FIRA AI.
                </p>

                <div className="lp-hero-btns">
                  <Link href="/dashboard" className="lp-btn-solid">
                    Gunakan FIRA Gratis
                  </Link>
                  <a href="#fitur" className="lp-btn-outline">
                    Lihat 6 Fitur Utama
                  </a>
                </div>

                <p className="lp-audience-line">
                  Dirancang untuk <strong>mahasiswa</strong>, <strong>pekerja muda</strong>, dan siapa saja yang ingin mengelola arus kas serta tujuan keuangan dengan sederhana.
                </p>
              </div>

              {/* Visual Utama: Mockup Dashboard FIRA AI Financial Analytics */}
              <div
                className="lp-mockup lp-tabular"
                aria-label="Simulasi tampilan Dashboard FIRA AI"
              >
                <div className="lp-mockup-bar">
                  <span className="lp-mockup-title">
                    Pratinjau Dashboard Analitik FIRA
                  </span>
                  <div
                    className="lp-state-tabs"
                    role="group"
                    aria-label="Pilih tampilan kondisi dashboard"
                  >
                    <button
                      type="button"
                      className="lp-state-btn"
                      aria-pressed={mockupState === "active"}
                      onClick={() => setMockupState("active")}
                    >
                      Contoh Aktif
                    </button>
                    <button
                      type="button"
                      className="lp-state-btn"
                      aria-pressed={mockupState === "empty"}
                      onClick={() => setMockupState("empty")}
                    >
                      Akun Baru (Rp 0)
                    </button>
                    <button
                      type="button"
                      className="lp-state-btn"
                      aria-pressed={mockupState === "alert"}
                      onClick={() => setMockupState("alert")}
                    >
                      Peringatan Pagu
                    </button>
                    <button
                      type="button"
                      className="lp-state-btn"
                      aria-pressed={mockupState === "loading"}
                      onClick={triggerLoadingPreview}
                    >
                      Sinkron
                    </button>
                  </div>
                </div>

                <div className="lp-mockup-body" aria-live="polite">
                  {mockupState === "loading" && (
                    <div className="lp-mockup-state-msg">
                      Memuat ringkasan arus kas dan evaluasi anggaran dari server FIRA...
                    </div>
                  )}

                  {mockupState === "empty" && (
                    <div className="lp-mockup-state-msg">
                      <strong>Pemasukan Rp 0 · Pengeluaran Rp 0</strong>
                      <br />
                      Saat pertama kali membuat akun, dashboard dimulai bersih dari Rp 0 tanpa angka contoh fiktif.
                    </div>
                  )}

                  {(mockupState === "active" || mockupState === "alert") && (
                    <>
                      <div className="lp-kpi-row">
                        <div className="lp-kpi-box">
                          <span>Pemasukan</span>
                          <strong style={{ color: "var(--lp-safe-ink)" }}>
                            Rp 6.500.000
                          </strong>
                        </div>
                        <div className="lp-kpi-box">
                          <span>Pengeluaran</span>
                          <strong style={{ color: "var(--lp-risk-ink)" }}>
                            {mockupState === "alert" ? "Rp 6.850.000" : "Rp 3.900.000"}
                          </strong>
                        </div>
                        <div className="lp-kpi-box">
                          <span>Cuaca Kas</span>
                          <strong>
                            {mockupState === "alert" ? "Berisiko" : "Aman (Surplus)"}
                          </strong>
                        </div>
                      </div>

                      <div className="lp-mini-chart-card">
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            fontSize: "12px",
                            fontWeight: 700,
                            marginBottom: "6px",
                          }}
                        >
                          <span>Pemasukan vs Pengeluaran Mingguan</span>
                          <span>
                            {mockupState === "alert"
                              ? "Defisit -Rp 350.000"
                              : "Surplus +Rp 2.600.000"}
                          </span>
                        </div>
                        <div className="lp-bars-wrap" aria-hidden="true">
                          <div className="lp-bar-group">
                            <div className="lp-bar-in" style={{ height: "84%" }} />
                            <div
                              className="lp-bar-out"
                              style={{ height: mockupState === "alert" ? "76%" : "42%" }}
                            />
                          </div>
                          <div className="lp-bar-group">
                            <div className="lp-bar-in" style={{ height: "62%" }} />
                            <div
                              className="lp-bar-out"
                              style={{ height: mockupState === "alert" ? "88%" : "48%" }}
                            />
                          </div>
                          <div className="lp-bar-group">
                            <div className="lp-bar-in" style={{ height: "75%" }} />
                            <div
                              className="lp-bar-out"
                              style={{ height: mockupState === "alert" ? "95%" : "38%" }}
                            />
                          </div>
                          <div className="lp-bar-group">
                            <div className="lp-bar-in" style={{ height: "70%" }} />
                            <div
                              className="lp-bar-out"
                              style={{ height: mockupState === "alert" ? "82%" : "44%" }}
                            />
                          </div>
                        </div>
                      </div>

                      {mockupState === "alert" && (
                        <div className="lp-mockup-alert" role="alert">
                          Peringatan Pagu: Pengeluaran kategori Makanan &amp; Hiburan melampaui batas anggaran bulanan.
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4.3 Problem Section */}
        <section id="masalah" className="lp-section alt" aria-labelledby="prob-title">
          <div className="lp-wrap">
            <div className="lp-problem-header">
              <span className="lp-sec-label">Masalah yang Sering Terjadi</span>
              <h2 id="prob-title" className="lp-sec-title">
                Mengatur Uang Tidak Seharusnya Terasa Rumit.
              </h2>
              <p className="lp-sec-sub">
                Banyak orang ingin menabung lebih disiplin, tetapi sering terhambat oleh empat kendala sehari-hari berikut.
              </p>
            </div>

            <div className="lp-problem-grid">
              <div className="lp-problem-card highlight">
                <div className="lp-icon-box" aria-hidden="true">
                  {/* Receipt SVG relevant to untracked daily spending */}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 2v20l3-2 3 2 2-2 2 2 3-2 3 2V2l-3 2-3-2-2 2-2-2-3 2-3-2z" />
                    <path d="M8 10h8M8 14h5" />
                  </svg>
                </div>
                <h3>Pengeluaran Tidak Tercatat</h3>
                <p>
                  Transaksi kecil harian dan potongan langganan berulang sering terlewat hingga saldo akhir bulan tiba-tiba menipis tanpa jejak yang jelas.
                </p>
              </div>

              <div className="lp-problem-card">
                <div className="lp-icon-box" aria-hidden="true">
                  {/* Sliders SVG relevant to budget threshold control */}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />
                  </svg>
                </div>
                <h3>Anggaran Tidak Terkendali</h3>
                <p>
                  Sudah berniat membatasi belanja bulanan, tetapi tidak ada pengingat otomatis saat pengeluaran kategori tertentu mulai melewati batas.
                </p>
              </div>

              <div className="lp-problem-card">
                <div className="lp-icon-box" aria-hidden="true">
                  {/* Flag/Target SVG relevant to financial goal milestones */}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                    <line x1="4" y1="22" x2="4" y2="15" />
                  </svg>
                </div>
                <h3>Tujuan Keuangan Kurang Jelas</h3>
                <p>
                  Ingin mengumpulkan dana darurat atau membeli barang impian, namun bingung berapa nominal yang harus disisihkan setiap bulan.
                </p>
              </div>

              <div className="lp-problem-card">
                <div className="lp-icon-box" aria-hidden="true">
                  {/* Compass/Scale SVG relevant to evaluating future financial choices */}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                  </svg>
                </div>
                <h3>Masa Depan Finansial Tidak Pasti</h3>
                <p>
                  Ragu menentukan apakah kondisi arus kas saat ini cukup aman bila harus mengambil cicilan atau menghadapi pengeluaran mendadak.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4.4 About FIRA */}
        <section id="tentang" className="lp-section" aria-labelledby="about-title">
          <div className="lp-wrap">
            <div className="lp-about-grid">
              <div>
                <span className="lp-sec-label">Tentang Produk</span>
                <h2 id="about-title" className="lp-sec-title">
                  Kenali FIRA AI: Asisten Evaluasi Keuangan Pribadi Anda.
                </h2>
                <p className="lp-sec-sub" style={{ marginBottom: "18px" }}>
                  FIRA mengubah catatan transaksi harian menjadi informasi yang mudah dimengerti. Melalui analisis terukur dan rekomendasi yang menyesuaikan buku kas masing-masing pengguna, FIRA membantu Anda melangkah lebih jauh dari sekadar mencatat uang menuju kebiasaan finansial yang lebih sehat.
                </p>
                <Link href="/dashboard" className="lp-btn-outline">
                  Jelajahi Ruang Kerja FIRA
                </Link>
              </div>

              <div className="lp-about-flow" aria-label="Alur kerja informasi FIRA">
                <div className="lp-flow-step">
                  <span>
                    <strong>1. Data Buku Kas Nyata</strong>
                    <br />
                    <span style={{ color: "var(--lp-muted)", fontSize: "13px" }}>
                      Pemasukan, pengeluaran, anggaran, dan target tersimpan per akun
                    </span>
                  </span>
                  <span className="lp-chip safe">PostgreSQL</span>
                </div>
                <div className="lp-flow-step">
                  <span>
                    <strong>2. Mesin Analisis &amp; Konteks LLM</strong>
                    <br />
                    <span style={{ color: "var(--lp-muted)", fontSize: "13px" }}>
                      Evaluasi rasio kas dipadukan diskusi interaktif Gemini 2.5 Flash
                    </span>
                  </span>
                  <span className="lp-chip safe">Kontekstual</span>
                </div>
                <div className="lp-flow-step">
                  <span>
                    <strong>3. Tindakan Nyata Satu Klik</strong>
                    <br />
                    <span style={{ color: "var(--lp-muted)", fontSize: "13px" }}>
                      Terapkan batas pagu anggaran atau simpan target dari hasil simulasi
                    </span>
                  </span>
                  <span className="lp-chip safe">Terintegrasi</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4.5 Features Section (6 Main Features from PRD) */}
        <section id="fitur" className="lp-section alt" aria-labelledby="feat-title">
          <div className="lp-wrap">
            <span className="lp-sec-label">Enam Fitur Utama</span>
            <h2 id="feat-title" className="lp-sec-title">
              Semua yang Anda Butuhkan untuk Memahami Keuangan Anda.
            </h2>
            <p className="lp-sec-sub">
              Enam modul FIRA saling terhubung sehingga satu catatan transaksi langsung memperbarui seluruh analisis di bawah ini.
            </p>

            {/* 2 Primary Highlighted Features */}
            <div className="lp-features-top">
              {/* 1. AI Smart Auditor */}
              <article className="lp-feat-card primary">
                <div>
                  <div className="lp-feat-head">
                    <div className="lp-icon-box" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <path d="M9 12l2 2 4-4" />
                      </svg>
                    </div>
                    <h3>AI Smart Auditor</h3>
                  </div>
                  <p className="lp-feat-desc">
                    Menganalisis pola pengeluaran kategori terbesar, mengidentifikasi potensi pemborosan serta langganan bulanan yang pasif, lalu memberikan rekomendasi penghematan.
                  </p>
                </div>

                <div className="lp-mini-visual lp-tabular">
                  <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
                    <span>Audit Langganan &amp; Pos Utama</span>
                    <span style={{ color: "var(--lp-safe-ink)" }}>Sinkron ke Budgeting</span>
                  </div>
                  <div className="lp-progress-track" aria-hidden="true">
                    <div className="lp-progress-fill" style={{ width: "68%" }} />
                  </div>
                </div>

                <div>
                  <Link href="/smart-auditor" className="lp-btn-outline">
                    Buka AI Smart Auditor
                  </Link>
                </div>
              </article>

              {/* 2. Financial Twin */}
              <article className="lp-feat-card primary">
                <div>
                  <div className="lp-feat-head">
                    <div className="lp-icon-box" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                      </svg>
                    </div>
                    <h3>Financial Twin</h3>
                  </div>
                  <p className="lp-feat-desc">
                    Memberikan gambaran kondisi dan kebiasaan finansial Anda, dilengkapi asisten diskusi interaktif yang menjawab pertanyaan berdasarkan data buku kas akun Anda.
                  </p>
                </div>

                <div className="lp-mini-visual">
                  <strong>Contoh Tanya:</strong>{" "}
                  <span style={{ color: "var(--lp-muted)" }}>
                    &ldquo;Apakah sisa arus kas bulan ini aman untuk menambah tabungan darurat?&rdquo;
                  </span>
                </div>

                <div>
                  <Link href="/financial-twin" className="lp-btn-outline">
                    Buka Financial Twin
                  </Link>
                </div>
              </article>
            </div>

            {/* 4 Remaining Core Features */}
            <div className="lp-features-bottom">
              {/* 3. What-If Simulator */}
              <article className="lp-feat-card">
                <div>
                  <div className="lp-feat-head">
                    <div className="lp-icon-box" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                      </svg>
                    </div>
                    <h3>What-If Simulator</h3>
                  </div>
                  <p className="lp-feat-desc">
                    Mengevaluasi berbagai kemungkinan keputusan finansial melalui simulasi perbandingan bayar tunai, cicilan, atau menabung terlebih dahulu.
                  </p>
                </div>
                <div className="lp-mini-visual lp-tabular">
                  Simulasi Terisolasi: <strong>Tunai vs Cicilan 12x vs Tabung 3 Bulan</strong>
                </div>
                <div>
                  <Link href="/what-if-simulator" className="lp-btn-outline">
                    Buka What-If Simulator
                  </Link>
                </div>
              </article>

              {/* 4. AI Budgeting */}
              <article className="lp-feat-card">
                <div>
                  <div className="lp-feat-head">
                    <div className="lp-icon-box" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="2" y="5" width="20" height="14" rx="2" />
                        <line x1="2" y1="10" x2="22" y2="10" />
                      </svg>
                    </div>
                    <h3>AI Budgeting</h3>
                  </div>
                  <p className="lp-feat-desc">
                    Membantu Anda menyusun batas pagu pengeluaran per kategori, mengelola alokasi bulanan, dan memantau sisa anggaran secara langsung.
                  </p>
                </div>
                <div className="lp-mini-visual lp-tabular">
                  Pemantauan Otomatis: <strong>Realisasi Belanja terhadap Pagu Kategori</strong>
                </div>
                <div>
                  <Link href="/budgeting" className="lp-btn-outline">
                    Buka AI Budgeting
                  </Link>
                </div>
              </article>

              {/* 5. Financial Goal Planner */}
              <article className="lp-feat-card">
                <div>
                  <div className="lp-feat-head">
                    <div className="lp-icon-box" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <circle cx="12" cy="12" r="6" />
                        <circle cx="12" cy="12" r="2" />
                      </svg>
                    </div>
                    <h3>Financial Goal Planner</h3>
                  </div>
                  <p className="lp-feat-desc">
                    Membantu menentukan target dana masa depan, menghitung kebutuhan setoran rutin bulanan atau mingguan, dan memantau progres pencapaiannya.
                  </p>
                </div>
                <div className="lp-mini-visual lp-tabular">
                  Kalkulator Target: <strong>Dana Darurat, Pendidikan, &amp; Aset</strong>
                </div>
                <div>
                  <Link href="/financial-goals" className="lp-btn-outline">
                    Buka Goal Planner
                  </Link>
                </div>
              </article>

              {/* 6. Financial Weather */}
              <article className="lp-feat-card">
                <div>
                  <div className="lp-feat-head">
                    <div className="lp-icon-box" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
                      </svg>
                    </div>
                    <h3>Financial Weather</h3>
                  </div>
                  <p className="lp-feat-desc">
                    Menampilkan kondisi kesehatan dan ketahanan kas Anda secara sederhana melalui indikator status disertai uji ketahanan dana darurat.
                  </p>
                </div>
                <div className="lp-mini-visual">
                  <div className="lp-weather-badges">
                    <span className="lp-chip safe">Aman</span>
                    <span className="lp-chip warn">Waspada</span>
                    <span className="lp-chip risk">Berisiko</span>
                  </div>
                </div>
                <div>
                  <Link href="/financial-weather" className="lp-btn-outline">
                    Buka Financial Weather
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 4.6 How It Works */}
        <section id="cara-kerja" className="lp-section" aria-labelledby="how-title">
          <div className="lp-wrap">
            <span className="lp-sec-label">Cara Kerja FIRA</span>
            <h2 id="how-title" className="lp-sec-title">
              Tiga Langkah Menuju Keputusan Finansial yang Lebih Baik.
            </h2>
            <p className="lp-sec-sub">
              Pilih tahapan di sebelah kiri untuk melihat bagaimana data Anda diolah menjadi rekomendasi praktis.
            </p>

            <div className="lp-steps-layout">
              <div
                className="lp-step-buttons"
                role="tablist"
                aria-label="Tiga langkah penggunaan FIRA"
              >
                {HOW_IT_WORKS_STEPS.map((st, idx) => (
                  <button
                    key={st.num}
                    id={`lp-step-tab-${st.num}`}
                    type="button"
                    role="tab"
                    aria-selected={activeStep === idx}
                    aria-controls={`lp-step-panel-${st.num}`}
                    className="lp-step-btn"
                    onClick={() => setActiveStep(idx)}
                  >
                    <span className="lp-step-num">{st.num}</span>
                    <span>
                      <strong>{st.title}</strong>
                      <span className="lp-step-sub">{st.short}</span>
                    </span>
                  </button>
                ))}
              </div>

              <div
                id={`lp-step-panel-${currentStep.num}`}
                role="tabpanel"
                aria-labelledby={`lp-step-tab-${currentStep.num}`}
                className="lp-step-detail"
              >
                <div>
                  <span className="lp-sec-label">Tahap {currentStep.num}</span>
                  <h3
                    style={{
                      fontFamily: "'Manrope', sans-serif",
                      fontSize: "22px",
                      fontWeight: 800,
                      margin: "0 0 12px",
                    }}
                  >
                    {currentStep.detailTitle}
                  </h3>
                  <p style={{ color: "var(--lp-muted)", margin: "0 0 18px", fontSize: "15px" }}>
                    {currentStep.detailDesc}
                  </p>
                  <ul
                    style={{
                      margin: 0,
                      paddingLeft: "20px",
                      display: "grid",
                      gap: "8px",
                      fontSize: "14.5px",
                    }}
                  >
                    {currentStep.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Link href={currentStep.ctaHref} className="lp-btn-solid">
                    {currentStep.ctaText}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4.7 Why Choose FIRA */}
        <section className="lp-section alt" aria-labelledby="why-title">
          <div className="lp-wrap">
            <span className="lp-sec-label">Mengapa Memilih FIRA</span>
            <h2 id="why-title" className="lp-sec-title">
              Lebih dari Sekadar Pencatat Pengeluaran.
            </h2>
            <p className="lp-sec-sub">
              Perbandingan langsung antara pencatat kas konvensional dengan pendekatan evaluasi menyeluruh pada FIRA AI.
            </p>

            <div className="lp-compare-wrap">
              <table className="lp-compare-table">
                <thead>
                  <tr>
                    <th scope="col">Aspek Pengelolaan</th>
                    <th scope="col">Aplikasi Pencatat Keuangan Biasa</th>
                    <th scope="col">FIRA AI</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Pengeluaran Harian</strong>
                    </td>
                    <td className="lp-compare-basic">Pencatatan Transaksi Saja</td>
                    <td className="lp-compare-fira">
                      Analisis Pola Pengeluaran &amp; Audit Langganan
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Laporan Bulanan</strong>
                    </td>
                    <td className="lp-compare-basic">Ringkasan Saldo Statis</td>
                    <td className="lp-compare-fira">
                      Evaluasi Kontekstual &amp; Diskusi Financial Twin
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Pengaturan Batas Belanja</strong>
                    </td>
                    <td className="lp-compare-basic">Anggaran Manual</td>
                    <td className="lp-compare-fira">
                      Penyusunan &amp; Pemantauan Anggaran Berbantuan AI
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Tabungan Masa Depan</strong>
                    </td>
                    <td className="lp-compare-basic">Catatan Target Dasar</td>
                    <td className="lp-compare-fira">
                      Perencanaan Tujuan Keuangan &amp; Kalkulator Setoran
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Keputusan Pembelian Besar</strong>
                    </td>
                    <td className="lp-compare-basic">Hanya Menampilkan Data Masa Lalu</td>
                    <td className="lp-compare-fira">
                      Simulasi Keputusan Keuangan (What-If Simulator)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 4.8 Final CTA */}
        <section className="lp-section" aria-labelledby="cta-title">
          <div className="lp-wrap">
            <div className="lp-cta-banner">
              <div style={{ maxWidth: "60ch" }}>
                <h2 id="cta-title" className="lp-sec-title">
                  Ambil Kendali atas Masa Depan Keuangan Anda.
                </h2>
                <p className="lp-sec-sub">
                  Perjalanan finansial Anda layak mendapatkan perhitungan yang jelas, bukan sekadar perkiraan. Mulai pahami arus uang Anda, bangun kebiasaan yang lebih baik, dan rencanakan masa depan bersama FIRA AI.
                </p>
              </div>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <Link
                  href={hasSession ? "/dashboard" : "/register"}
                  className="lp-btn-solid"
                >
                  Mulai Perjalanan Finansial Anda
                </Link>
                <Link href="/dashboard" className="lp-btn-outline">
                  Lihat Aplikasi FIRA
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4.9 FAQ */}
        <section id="faq" className="lp-section alt" aria-labelledby="faq-title">
          <div className="lp-wrap">
            <div className="lp-faq-grid">
              <div>
                <span className="lp-sec-label">Pertanyaan Umum (FAQ)</span>
                <h2 id="faq-title" className="lp-sec-title">
                  Hal yang Sering Ditanyakan Seputar FIRA AI.
                </h2>
                <p className="lp-sec-sub">
                  Jawaban singkat mengenai fungsi, cara analisis, dan penggunaan FIRA AI sehari-hari.
                </p>
              </div>

              <div className="lp-faq-stack">
                <details className="lp-faq-entry" open>
                  <summary>
                    <span>Apa itu FIRA AI?</span>
                    <span className="lp-faq-sign" aria-hidden="true" />
                  </summary>
                  <div className="lp-faq-body">
                    FIRA AI (Financial Intelligence &amp; Recommendation Assistant) adalah aplikasi web asisten keuangan pribadi yang membantu Anda mencatat pemasukan serta pengeluaran, menganalisis pola belanja, menyusun anggaran, menguji simulasi keputusan, dan merencanakan tujuan finansial.
                  </div>
                </details>

                <details className="lp-faq-entry">
                  <summary>
                    <span>Apakah FIRA AI hanya aplikasi pencatat pengeluaran?</span>
                    <span className="lp-faq-sign" aria-hidden="true" />
                  </summary>
                  <div className="lp-faq-body">
                    Tidak. Selain pencatatan transaksi, FIRA dilengkapi enam fitur evaluasi utama: AI Smart Auditor, Financial Twin, What-If Simulator, AI Budgeting, Financial Goal Planner, dan Financial Weather.
                  </div>
                </details>

                <details className="lp-faq-entry">
                  <summary>
                    <span>Bagaimana cara FIRA AI menganalisis keuangan saya?</span>
                    <span className="lp-faq-sign" aria-hidden="true" />
                  </summary>
                  <div className="lp-faq-body">
                    FIRA mengolah transaksi, pagu anggaran, serta daftar langganan yang Anda simpan di database PostgreSQL untuk menghitung rasio tabungan, konsentrasi kategori belanja, dan ketahanan dana darurat, serta menyertakannya sebagai konteks diskusi pada asisten Financial Twin.
                  </div>
                </details>

                <details className="lp-faq-entry">
                  <summary>
                    <span>Apakah saya bisa menggunakan FIRA untuk merencanakan tujuan keuangan?</span>
                    <span className="lp-faq-sign" aria-hidden="true" />
                  </summary>
                  <div className="lp-faq-body">
                    Bisa. Melalui menu Financial Goal Planner dan What-If Simulator, Anda dapat menetapkan target nominal beserta tenggat waktunya, menghitung setoran rutin per bulan atau minggu, dan memantau progres dana terkumpul.
                  </div>
                </details>

                <details className="lp-faq-entry">
                  <summary>
                    <span>Apakah FIRA AI gratis digunakan?</span>
                    <span className="lp-faq-sign" aria-hidden="true" />
                  </summary>
                  <div className="lp-faq-body">
                    Ya, FIRA AI dapat digunakan secara gratis. Anda dapat langsung meninjau dashboard aplikasi atau mendaftarkan akun baru menggunakan email tanpa biaya berlangganan.
                  </div>
                </details>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 4.10 Footer */}
      <footer className="lp-footer" aria-label="Informasi produk dan tautan">
        <div className="lp-wrap">
          <div className="lp-footer-layout">
            <div>
              <Link href="/" className="lp-logo-box" style={{ marginBottom: "14px" }}>
                <img
                  src="/FIRA-Logo-Full-Vector.svg"
                  alt="Logo FIRA AI"
                  width={130}
                  height={49}
                  style={{ height: "36px", width: "auto", display: "block" }}
                />
              </Link>
              <p className="lp-sec-sub" style={{ fontSize: "14.5px", maxWidth: "42ch" }}>
                Asisten keuangan pribadi berbasis web untuk membantu mahasiswa, pekerja muda, dan individu memahami kebiasaan belanja serta merencanakan tujuan finansial.
              </p>
            </div>

            <div className="lp-footer-col">
              <h3>Produk</h3>
              <ul className="lp-footer-list">
                <li>
                  <Link href="/dashboard">Dashboard Aplikasi</Link>
                </li>
                <li>
                  <Link href="/smart-auditor">AI Smart Auditor</Link>
                </li>
                <li>
                  <Link href="/financial-twin">Financial Twin</Link>
                </li>
                <li>
                  <Link href="/what-if-simulator">What-If Simulator</Link>
                </li>
                <li>
                  <Link href="/budgeting">AI Budgeting</Link>
                </li>
                <li>
                  <Link href="/financial-goals">Financial Goal Planner</Link>
                </li>
              </ul>
            </div>

            <div className="lp-footer-col">
              <h3>Informasi &amp; Kebijakan</h3>
              <ul className="lp-footer-list">
                <li>
                  <a href="#tentang">Tentang Kami</a>
                </li>
                <li>
                  <button
                    type="button"
                    className="lp-footer-btn-link"
                    onClick={() => setOpenModal("contact")}
                  >
                    Kontak
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="lp-footer-btn-link"
                    onClick={() => setOpenModal("privacy")}
                  >
                    Kebijakan Privasi
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="lp-footer-btn-link"
                    onClick={() => setOpenModal("terms")}
                  >
                    Ketentuan Layanan
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="lp-footer-copy">
            <span>&copy; 2026 FIRA AI. Hak cipta dilindungi.</span>
            <span>Mode Tampilan: {theme === "light" ? "Terang" : "Gelap"}</span>
          </div>
        </div>
      </footer>

      {/* Modal Dialog Fungsional untuk Kontak, Kebijakan Privasi, dan Ketentuan Layanan */}
      {openModal && (
        <div
          className="lp-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lp-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpenModal(null);
          }}
        >
          <div className="lp-modal-dialog">
            <div className="lp-modal-head">
              <h2 id="lp-modal-title">{MODAL_INFO[openModal].title}</h2>
              <button
                type="button"
                className="lp-btn-ghost"
                onClick={() => setOpenModal(null)}
              >
                Tutup
              </button>
            </div>
            <div className="lp-modal-content">
              {MODAL_INFO[openModal].paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
