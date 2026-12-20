import {
  ArrowRightOutlined,
  BankOutlined,
  CheckCircleFilled,
  ClockCircleOutlined,
  CustomerServiceOutlined,
  GlobalOutlined,
  LaptopOutlined,
  MailOutlined,
  PhoneOutlined,
  SafetyCertificateOutlined,
  TeamOutlined,
  TrophyOutlined,
  UsergroupAddOutlined,
  WhatsAppOutlined,
} from "@ant-design/icons";
import { Image } from "antd";
import { useState } from "react";
import ReactApexChart from "react-apexcharts";
import { Link } from "react-router-dom";
import { dataProduct, ProductUtils } from "./components/utils/ProdutcsUtils";
import {
  dataPortfolio,
  PortfolioUtils,
} from "./components/utils/PortfolioUtils";

const stats = [
  {
    label: "Nasabah Terlayani",
    value: "1.000+",
    desc: "Pensiunan Taspen & Asabri di Jawa & Jabodetabek",
    icon: <UsergroupAddOutlined className="text-2xl text-emerald-600" />,
    bg: "bg-emerald-50",
  },
  {
    label: "Mitra Perbankan",
    value: "22+",
    desc: "BPR & Koperasi Kredit terpercaya dan diawasi OJK",
    icon: <BankOutlined className="text-2xl text-orange-600" />,
    bg: "bg-orange-50",
  },
  {
    label: "Pengalaman Tim",
    value: "10+ Tahun",
    desc: "Manajemen & pelaksana ahli di bisnis pembiayaan pensiun",
    icon: <TrophyOutlined className="text-2xl text-sky-600" />,
    bg: "bg-sky-50",
  },
];

const advantages = [
  {
    title: "Sistem Informasi Pensiunan",
    desc: "Menggunakan sistem informasi terintegrasi untuk memudahkan input, pemrosesan, output, dan monitoring data secara real-time.",
    icon: <LaptopOutlined className="text-xl text-emerald-600" />,
    bg: "bg-emerald-50",
  },
  {
    title: "Pelayanan Optimal",
    desc: "Area pelayanan luas meliputi Jawa Barat, Jawa Tengah, Jawa Timur, dan Jabodetabek untuk kemudahan akses nasabah.",
    icon: <CustomerServiceOutlined className="text-xl text-orange-600" />,
    bg: "bg-orange-50",
  },
  {
    title: "Keamanan Data Terjamin",
    desc: "Mengutamakan perlindungan data nasabah dengan menerapkan sistem Authentication dan Authorization yang ketat.",
    icon: <SafetyCertificateOutlined className="text-xl text-sky-600" />,
    bg: "bg-sky-50",
  },
  {
    title: "SDM Handal & Berpengalaman",
    desc: "Didukung oleh tim manajemen dan lapangan yang berpengalaman lebih dari 10 tahun dalam pembiayaan pensiunan.",
    icon: <TeamOutlined className="text-xl text-indigo-600" />,
    bg: "bg-indigo-50",
  },
];

const missions = [
  "Menyediakan akses mudah dan cepat terhadap layanan kredit bagi para pensiunan.",
  "Memberikan solusi finansial yang aman dan nyaman.",
  "Memberikan layanan pelanggan yang ramah dan profesional, serta solusi yang disesuaikan dengan kebutuhan setiap pensiunan.",
  "Terus berinovasi dalam menyediakan produk dan layanan yang relevan dan bermanfaat bagi pensiunan.",
];

export default function Homepage() {
  const activePortfolio = dataPortfolio.filter((d) => d.noa > 0);
  const totalNoa = activePortfolio.reduce((sum, item) => sum + item.noa, 0);
  const [chartState] = useState({
    series: activePortfolio.map((d) => d.noa),
    options: {
      chart: {
        type: "donut" as const,
        fontFamily: "'Plus Jakarta Sans', sans-serif",
      },
      labels: activePortfolio.map((d) => d.codeName),
      colors: ["#059669", "#0284c7", "#f97316", "#6366f1", "#14b8a6", "#eab308"],
      plotOptions: {
        pie: {
          donut: {
            size: "68%",
            labels: {
              show: true,
              total: {
                show: true,
                label: "Total Debitur",
                color: "#475569",
                formatter: () => `${totalNoa} NOA`,
              },
            },
          },
        },
      },
      dataLabels: {
        enabled: true,
        formatter: function (val: number) {
          return val.toFixed(1) + "%";
        },
        style: {
          fontSize: "11px",
          fontWeight: 600,
        },
      },
      legend: {
        show: true,
        position: "bottom" as const,
        horizontalAlign: "center" as const,
      },
      stroke: {
        width: 2,
        colors: ["#ffffff"],
      },
    },
  });

  return (
    <div className="pageLayout">
      {/* HERO SECTION */}
      <section className="hero-bg relative overflow-hidden text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-xs text-xs sm:text-sm font-medium text-emerald-200">
                <SafetyCertificateOutlined />
                <span>Badan Hukum Resmi • Pengalaman 10+ Tahun</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15]">
                Koperasi Jasa{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-amber-300">
                  Fadillah Aqila Sejahtra
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Solusi pemasaran dan penyaluran pembiayaan pensiun yang mudah, aman,
                cepat, dan terpercaya untuk membantu para pensiunan menikmati masa
                purna bakti yang lebih sejahtera.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <a
                  href="https://wa.me/62881022157439?text=Hallo%20saya%20ingin%20konsultasi%20pembiayaan%20pensiun."
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-lg shadow-emerald-950/30 transition-all hover:-translate-y-0.5"
                >
                  <WhatsAppOutlined className="text-lg" />
                  <span>Ajukan Pembiayaan</span>
                </a>
                <Link
                  to="/product"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm backdrop-blur-xs transition-all"
                >
                  <span>Lihat Produk Kami</span>
                  <ArrowRightOutlined />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-8 text-center shadow-2xl">
                <div className="w-32 h-32 mx-auto mb-5 rounded-2xl bg-white p-4 shadow-lg flex items-center justify-center">
                  <Image
                    src="/images/logo.png"
                    alt="Logo KOPJASFAS"
                    preview={false}
                    className="object-contain"
                  />
                </div>
                <h2 className="text-xl font-extrabold tracking-wide text-white">
                  (KOPJASFAS)
                </h2>
                <p className="text-sm text-emerald-200 mt-1 font-medium">
                  Mitra Terpercaya Pensiunan Indonesia
                </p>
                <div className="mt-6 pt-5 border-t border-white/15 grid grid-cols-2 gap-4 text-left">
                  <div>
                    <p className="text-xs text-slate-300">Plafond Hingga</p>
                    <p className="text-base font-bold text-white">Rp 200 Juta</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-300">Tenor Maksimal</p>
                    <p className="text-base font-bold text-white">120 Bulan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-md flex items-start gap-4 hover:shadow-lg transition-shadow"
            >
              <div
                className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center shrink-0`}
              >
                {stat.icon}
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {stat.value}
                </p>
                <p className="text-sm font-bold text-slate-700 mt-0.5">
                  {stat.label}
                </p>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  {stat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* VIDEO & TENTANG KOPJASFAS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          <div className="lg:col-span-12 space-y-5">
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              Profil Perusahaan
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
              Mengenal Koperasi Jasa Fadillah Aqila Sejahtra
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed text-justify">
              <strong className="text-slate-900">
                Koperasi Jasa Fadillah Aqila Sejahtra (KOPJASFAS)
              </strong>{" "}
              merupakan Badan Koperasi yang didirikan berdasarkan Hukum Republik
              Indonesia yang berkedudukan di Perum Pondok Permai Lestari Kelurahan
              Panenjoan Kecamatan Cicalengka Kabupaten Bandung. Akta pendiriannya
              dimuat dalam Akta Notaris Rasjun Abdul Rahman, SH, M.Kn. Nomor : 02
              tanggal 16 Januari 2015 yang telah disahkan oleh Menteri Hukum dan
              Hak Asasi Manusia Republik Indonesia Nomor AHU-182.AH.02.01 Tahun
              2013 Tanggal 18 Juni 2013.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed text-justify">
              Saat ini fokus bisnis KOPJASFAS adalah menjadi penyedia jasa
              pemasaran penyaluran Pembiayaan Pensiun dengan para personilnya mulai
              dari jajaran Manajemen sampai para pelaksana di lapangan diisi oleh
              orang-orang yang memiliki kompetensi dan pengalaman dalam bisnis
              pensiun lebih dari 10 tahun.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-emerald-700 hover:text-emerald-800 font-bold text-sm"
              >
                <span>Selengkapnya tentang kami</span>
                <ArrowRightOutlined />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* VISI & MISI */}
      <section className="bg-white border-y border-slate-200/80 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold uppercase tracking-wider mb-3">
              Arah &amp; Tujuan
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Visi &amp; Misi KOPJASFAS
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 max-w-md w-full">
                <Image
                  src="/images/visimisi.jpeg"
                  alt="Visi Misi KOPJASFAS"
                  className="w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white p-6 sm:p-8 shadow-md">
                <h3 className="text-lg font-extrabold uppercase tracking-wider text-emerald-200 mb-3">
                  Visi Kami
                </h3>
                <p className="text-base sm:text-lg font-medium leading-relaxed">
                  &ldquo;Menjadi penyedia layanan kredit pensiunan terdepan yang
                  membantu pensiunan menikmati kehidupan yang lebih baik melalui
                  solusi finansial yang mudah, aman, dan terpercaya.&rdquo;
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 sm:p-8">
                <h3 className="text-lg font-extrabold uppercase tracking-wider text-slate-900 mb-4">
                  Misi Kami
                </h3>
                <ul className="space-y-3.5">
                  {missions.map((m, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-slate-700 text-sm sm:text-base">
                      <CheckCircleFilled className="text-emerald-600 mt-1 shrink-0" />
                      <span className="leading-relaxed">{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KEUNGGULAN */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3">
            Mengapa Memilih Kami
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Keunggulan KOPJASFAS
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="rounded-2xl bg-white p-6 border border-slate-200 shadow-sm max-w-md w-full flex justify-center">
              <Image
                src="/images/keunggulan.png"
                alt="Keunggulan KOPJASFAS"
                className="object-contain"
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {advantages.map((adv) => (
              <div
                key={adv.title}
                className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs hover:shadow-md transition-shadow"
              >
                <div
                  className={`w-11 h-11 rounded-xl ${adv.bg} flex items-center justify-center mb-4`}
                >
                  {adv.icon}
                </div>
                <h3 className="font-bold text-slate-900 text-base mb-2">
                  {adv.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {adv.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="bg-white border-y border-slate-200/80 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold uppercase tracking-wider mb-3">
              Produk Pembiayaan
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
              Pilihan Produk Terbaik Untuk Anda
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Beragam pilihan pembiayaan pensiun Taspen &amp; Asabri yang disesuaikan
              dengan usia dan kebutuhan finansial Anda.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {dataProduct.map((d) => (
              <ProductUtils key={d.name} data={d} />
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
            Kinerja &amp; Penyaluran
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
            Portfolio Pembiayaan
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Distribusi penyaluran pembiayaan bersama mitra perbankan dan lembaga
            keuangan terpercaya.
          </p>
        </div>

        <div className="max-w-lg mx-auto mb-12 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
          <ReactApexChart
            options={chartState.options}
            series={chartState.series}
            type="donut"
            width="100%"
            height={340}
          />
        </div>

        <div className="flex flex-wrap justify-center gap-5">
          {dataPortfolio.map((d) => (
            <PortfolioUtils key={d.codeName} data={d} />
          ))}
        </div>
      </section>

      {/* CONTACT & MAP */}
      <section className="bg-emerald-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-6 sm:p-8">
              <div>
                <h2 className="text-2xl font-extrabold mb-2">Hubungi KOPJASFAS</h2>
                <p className="text-sm text-emerald-100/80 mb-6">
                  Tim kami siap membantu konsultasi pembiayaan pensiun Anda dengan
                  ramah dan profesional.
                </p>

                <div className="space-y-4 text-sm">
                  <a
                    className="flex items-center gap-3 hover:text-emerald-300 transition-colors"
                    href="https://wa.me/62881022157439?text=Hallo%20saya%20memiliki%20pertanyaan%20untuk%20diajukan."
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      <WhatsAppOutlined />
                    </span>
                    <span>0881 - 0221 - 57439</span>
                  </a>
                  <a
                    className="flex items-center gap-3 hover:text-emerald-300 transition-colors"
                    href="tel:02263175461"
                  >
                    <span className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      <PhoneOutlined />
                    </span>
                    <span>(022) - 6317 - 5461</span>
                  </a>
                  <a
                    className="flex items-center gap-3 hover:text-emerald-300 transition-colors"
                    href="mailto:kopjasfas@kpfi.co.id"
                  >
                    <span className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      <MailOutlined />
                    </span>
                    <span>kopjasfas@kpfi.co.id</span>
                  </a>
                  <a
                    className="flex items-center gap-3 hover:text-emerald-300 transition-colors"
                    href="/"
                  >
                    <span className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      <GlobalOutlined />
                    </span>
                    <span>www.kpfi.co.id</span>
                  </a>
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      <ClockCircleOutlined />
                    </span>
                    <span>Senin - Jum&apos;at, 08:00 - 17:00 WIB</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 min-h-[320px] rounded-2xl overflow-hidden shadow-lg border border-white/15">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3357.244159001333!2d107.66571237074423!3d-6.935957552540499!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68c2a80b351c59%3A0xdc3a3a307f39ab3c!2sJl.%20Gading%20Bar.%20II%2018%2C%20Cisaranten%20Endah%2C%20Kec.%20Arcamanik%2C%20Kota%20Bandung%2C%20Jawa%20Barat%2040292!5e1!3m2!1sid!2sid!4v1740470117250!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "320px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokasi Kantor Operasional KOPJASFAS"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
