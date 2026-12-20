import { CheckCircleFilled, SafetyCertificateOutlined } from "@ant-design/icons";
import { Helmet } from "react-helmet";
import { OrganizationChart } from "./components/utils/OranizationUtils";

const misiList = [
  "Menyediakan akses mudah dan cepat terhadap layanan kredit bagi para pensiunan.",
  "Memberikan solusi finansial yang aman dan nyaman, dengan proses yang cepat dan tepat.",
  "Memberikan layanan pelanggan yang ramah dan profesional, serta solusi yang disesuaikan dengan kebutuhan setiap pensiunan.",
  "Terus berinovasi dalam menyediakan produk dan layanan yang relevan dan bermanfaat bagi pensiunan.",
];

const nilaiList = [
  "Kami beroperasi dengan kejujuran dan etika yang tinggi dalam semua aspek bisnis kami.",
  "Kami berkomitmen untuk memberikan layanan terbaik dan solusi yang sesuai dengan kebutuhan pensiunan.",
  "Membangun kepercayaan dengan memberikan pelayanan yang transparan dan dapat diandalkan.",
  "Memahami dan menghargai kebutuhan serta kekhawatiran para pensiunan, dan memberikan solusi yang mendukung kesejahteraan mereka.",
];

export default function About() {
  return (
    <div>
      <Helmet>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta
          name="keywords"
          content="koperasi pemasaran fadillah, kopjasfas, kpf, kpfi, koperasi fadillah, fadillah koperasi, koperasi kpf, produk kpf, tentang koperasi, pinjaman, tentang kpf, tentang kpfi, apa itu kpf, apa itu kpfi, apa itu koperasi pemasaran fadillah, kpf bergerak dibidang apa, kopjas fas, kopjasfas bergerak dibidang apa, apa itu kopjasfas, tentang kopjasfas, about kopjasfas, kopjas fas"
        />
        <link rel="canonical" href="https://kpfi.co.id/about" />
        <meta property="og:title" content="TENTANG KOPJASFAS" />
        <meta property="og:url" content="https://kpfi.co.id/about" />
        <meta
          property="og:image"
          content="https://kpfi.co.id/images/logo.png"
        />
        <meta property="og:site_name" content="About KOPJASFAS" />
        <meta
          name="description"
          content="KOPJASFAS merupakan sebuah badan koperasi yang didirikan berdasarkan Badan Hukum Republik Indonesia yang berkedudukan di Kabupaten Bandung, akta pendiriannya dimuat dalam Akta Notaris Rasjun Abdul Rahman, SH, M.Kn. Nomor : 02 tanggal 16 Januari 2015 yang telah disahkan oleh Menteri Hukum dan Hak Asasi Manusia Republik Indonesia Nomor AHU-182.AH.02.01 Tahun 2013 Tanggal 18 Juni 2013. Saat ini fokus bisnis KOPJASFAS adalah menjadi penyedia jasa pemasaran penyaluran Pembiayaan Pensiun. KOPJASFAS para personilnya mulai dari jajaran Manajemen sampai para pelaksana di lapangan diisi oleh orang-orang yang memiliki kompetensi dan pengalaman dalam bisnis pensiun lebih dari 10 tahun dan berbagai disiplin ilmu yang di perlukan."
        />
        <title>Tentang Kami | KOPJASFAS</title>
      </Helmet>

      <div className="pageLayout">
        {/* Page Banner */}
        <section className="bg-gradient-to-br from-emerald-900 via-slate-900 to-emerald-950 text-white py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-emerald-200 mb-4">
              <SafetyCertificateOutlined />
              <span>Profil &amp; Legalitas</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Tentang KOPJASFAS
            </h1>
            <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              Mengenal lebih dekat legalitas, visi, misi, nilai-nilai, serta jajaran
              pengurus dan manajemen Koperasi Jasa Fadillah Aqila Sejahtra.
            </p>
          </div>
        </section>

        {/* Legalitas */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm space-y-5 text-slate-600 text-sm sm:text-base leading-relaxed text-justify">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Legalitas &amp; Latar Belakang
            </h2>
            <p>
              <strong className="text-slate-900">
                Koperasi Jasa Fadillah Aqila Sejahtra (KOPJASFAS)
              </strong>{" "}
              merupakan Badan Koperasi yang didirikan berdasarkan Hukum Republik
              Indonesia yang berkedudukan di Kabupaten Bandung, akta pendiriannya
              dimuat dalam Akta Notaris Rasjun Abdul Rahman, SH, M.Kn. Nomor : 02
              tanggal 16 Januari 2015 yang telah disahkan oleh Menteri Hukum dan
              Hak Asasi Manusia Republik Indonesia Nomor AHU-182.AH.02.01 Tahun
              2013 Tanggal 18 Juni 2013. Saat ini fokus bisnis KOPJASFAS adalah
              menjadi penyedia jasa pemasaran penyaluran Pembiayaan Pensiun.
              KOPJASFAS para personilnya mulai dari jajaran Manajemen sampai para
              pelaksana di lapangan diisi oleh orang-orang yang memiliki kompetensi
              dan pengalaman dalam bisnis pensiun lebih dari 10 tahun dan berbagai
              disiplin ilmu yang diperlukan.
            </p>
            <p>
              Terakhir kali dilakukan Perubahan Anggaran Dasar (PAD) sesuai dengan
              regulasi Keputusan Kementerian Hukum Republik Indonesia No. 16 Tahun
              2024 tentang pengesahan perubahan anggaran dasar Koperasi Jasa
              Fadillah Aqila Sejahtra dengan Nomor AHU-0003870.AH.01.38.TAHUN 2024
              pada tanggal 24 Desember 2024 melalui Notaris Dian Indrawaty Gunawan,
              S.H.
            </p>
          </div>
        </section>

        {/* Visi Misi & Nilai */}
        <section className="bg-white border-y border-slate-200/80 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white p-8 shadow-md flex flex-col justify-center">
                <h3 className="text-lg font-extrabold uppercase tracking-wider text-emerald-200 mb-3">
                  Visi
                </h3>
                <p className="text-base sm:text-lg font-medium leading-relaxed">
                  &ldquo;Menjadi penyedia layanan kredit pensiunan terdepan yang
                  membantu pensiunan menikmati kehidupan yang lebih baik melalui
                  solusi finansial yang mudah, aman, dan terpercaya.&rdquo;
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-8">
                <h3 className="text-lg font-extrabold uppercase tracking-wider text-slate-900 mb-4">
                  Misi
                </h3>
                <ul className="space-y-3 text-sm sm:text-base text-slate-700">
                  {misiList.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircleFilled className="text-emerald-600 mt-1 shrink-0" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl bg-orange-50/70 border border-orange-200/80 p-8">
              <h3 className="text-lg font-extrabold uppercase tracking-wider text-orange-900 mb-4">
                Nilai - Nilai Perusahaan
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base text-slate-700">
                {nilaiList.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircleFilled className="text-orange-500 mt-1 shrink-0" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Organization Structure */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Struktur Organisasi
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2">
                Susunan pengurus dan jajaran manajemen KOPJASFAS.
              </p>
            </div>
            <OrganizationChart />
          </div>
        </section>
      </div>
    </div>
  );
}
