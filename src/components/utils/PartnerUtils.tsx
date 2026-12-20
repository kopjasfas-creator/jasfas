import { BankOutlined } from "@ant-design/icons";
import { Image } from "antd";

export interface IPartner {
  name: string;
  moto: string;
  icon?: string;
  desc: string;
}

export const PartnerUtil = ({ data }: { data: IPartner }) => (
  <article
    title={data.name}
    className="flex flex-col w-full sm:w-[380px] rounded-2xl bg-white border border-slate-200/90 p-6 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
  >
    <div className="h-28 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center p-4 mb-5">
      {data.icon ? (
        <Image
          src={data.icon}
          alt={data.name}
          preview={false}
          style={{ maxHeight: "84px", objectFit: "contain" }}
        />
      ) : (
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
          <BankOutlined className="text-3xl text-emerald-600" />
        </div>
      )}
    </div>

    <h3 className="font-extrabold text-slate-900 text-lg text-center mb-2">
      {data.name}
    </h3>

    <blockquote className="text-xs italic text-emerald-700 bg-emerald-50/70 rounded-xl px-3.5 py-2.5 text-center mb-4">
      &ldquo;{data.moto}&rdquo;
    </blockquote>

    <p className="text-sm text-slate-600 leading-relaxed text-justify">
      {data.desc}
    </p>
  </article>
);

export const dataPartner: IPartner[] = [
  {
    name: "BPR Bina Dana Swadaya",
    moto: "Keberhasilan dalam Kebersamaan adalah sebuah keniscayaan dan kebanggaan bagi PT BPR Bina Dana Swadaya",
    icon: "/images/bds.webp",
    desc: "Sesuai moto kami ”Keberhasilan dalam Kebersamaan” PT BPR Bina Dana Swadaya akan terus bersama-sama masyarakat dalam membangun perekonomian rakyat, menggalang kepercayaan untuk keberhasilan bersama di masa yang akan datang.",
  },
  {
    name: "BPR Sentral Investasi Prima",
    moto: "Menjadikan BPR yang sehat dan profesional serta kompetitif di kelasnya",
    icon: "/images/sip.png",
    desc: "PT BPR Sentral Investasi Prima disingkat BPR SIP adalah perusahaan yang bergerak di bidang perbankan di bawah pengawasan Otoritas Jasa Keuangan. Kami berusaha memberikan pelayanan keuangan untuk masyarakat Bandung dan sekitarnya. Produk seperti tabungan, deposito dan kredit menjadi sarana kami untuk membantu masyarakat ekonomi golongan menengah ke bawah mendapat akses dari fungsi bank sebagai penghimpun dan penyalur dana.",
  },
  {
    name: "BPR DP Taspen",
    moto: "Menjadi BPR Terpercaya dengan layanan andal dan tumbuh dengan konsisten",
    icon: "/images/dptaspen.png",
    desc: "PT BPR DP TASPEN Bekasi merupakan lembaga keuangan mikro yang terdaftar dan diawasi oleh OJK (Otoritas Jasa Keuangan) yang bergerak di bidang usaha penghimpunan dana dari masyarakat dalam bentuk simpanan (tabungan dan deposito) yang dijamin oleh LPS (Lembaga Penjamin Simpanan) serta menyalurkan kembali ke masyarakat dalam bentuk pinjaman/kredit yang dikelola secara profesional dan kompeten.",
  },
  {
    name: "KOPDIT Wahana",
    moto: "Keberhasilan dalam Kebersamaan adalah sebuah keniscayaan dan kebanggaan bagi Koperasi Wahana Mulia",
    icon: "/images/wahana.png",
    desc: "Sesuai moto kami ”Keberhasilan dalam Kebersamaan” Koperasi Wahana Mulia akan terus bersama-sama masyarakat dalam membangun perekonomian rakyat, menggalang kepercayaan untuk keberhasilan bersama di masa yang akan datang.",
  },
  {
    name: "BPR Niaga Mandiri",
    moto: "Berani merubah untuk menjadi lebih baik",
    icon: "/images/bnm.png",
    desc: "PT. BPR Niaga Mandiri adalah BPR yang sebelumnya bernama PT. BPR Marganda Upayartha yang berlokasi di Komplek Pertokoan Malabar Permai Blok C. 14-16, Jl. Palem Raya Perumnas I – Tangerang yang kemudian diambil alih (diakuisisi) pada tanggal 17 Juni 2002 dan berubah nama menjadi PT. BPR Niaga Mandiri dengan akta notaris Ny. Harjanti Tono, SH nomor 32 tanggal 26 Februari 2003.",
  },
  {
    name: "BPR Dassa",
    moto: "Terpercaya memberikan solusi terbaik untuk keuangan anda",
    icon: "/images/logo_bpr_dassa.png",
    desc: "Bank Dassa secara konsisten menjaga kesinambungan pertumbuhan usaha dan kualitas kredit serta kinerja keuangan yang sehat dan optimal. Bank Dassa memberikan kenyamanan dan keamanan Nasabah dalam melakukan transaksi keuangan dengan dukungan IT yang handal, karyawan berintegritas dan profesional.",
  },
  {
    name: "BPR Nusantara Bona Pasogit 29",
    moto: "Menjadikan BPR pilihan bagi masyarakat untuk meminjam, menabung dan Deposito",
    icon: "/images/logo_bpr_nbp.png",
    desc: "Kami BPR NBP 29 selalu memberikan kecepatan pelayanan dan keamanan dalam bertransaksi untuk seluruh nasabah yang telah mempercayakan dananya kepada kami.",
  },
  {
    name: "BPR Brata Bhakti Sejahtera",
    moto: "Menjadi BPR yang sehat dan terpercaya yang mampu berkontribusi dalam pertumbuhan ekonomi nasional",
    icon: "/images/logo_bpr_bbs.png",
    desc: "PT. BPR Brata Bhakti Sejahtera berkomitmen untuk membantu meningkatkan kesejahteraan masyarakat dengan menyediakan berbagai produk dan layanan keuangan yang inovatif dan mudah diakses.",
  },
  {
    name: "BPR Central Artha Rezeki",
    moto: "Menjadi Bank Perekonomian Rakyat yang kokoh, sehat, bertumbuh dan berkembang dengan optimal.",
    icon: "/images/logo_bpr_car.png",
    desc: "PT BPR Central Artha Rezeki (Bank CAR) berpegang pada nilai Integritas, Customer Focus, Continuous Improvement, dan Team Work dalam melayani kebutuhan finansial nasabah.",
  },
  {
    name: "BPR Ekadharma",
    moto: "Menjadi Bank Perkreditan Rakyat Terbesar di Jawa Timur.",
    icon: "/images/EKADHARMA.png",
    desc: "PT BPR Ekadharma Bhinaraharja berorientasi menjadi bank yang sehat, profesional, berdaya saing, serta menjadi pilihan utama andalan masyarakat.",
  },
  {
    name: "BPR Surya Arthaguna Abadi",
    moto: "Menjadi BPR swasta dengan pertumbuhan aset dan profitabilitas terbaik di Jawa Timur.",
    icon: "/images/logo_bpr_saga.png",
    desc: "PT BPR Surya Arthaguna Abadi (Bank SAGA) merupakan lembaga perbankan rakyat yang berfokus pada pertumbuhan aset yang sehat dan pelayanan finansial terpercaya.",
  },
  {
    name: "Koperasi Multi Artha Utama",
    moto: "Mengedepankan asas kekeluargaan dengan motto pelayanan RAPET (Ramah dan Cepat).",
    icon: "/images/KOP MAU.png",
    desc: "KSP Multi Artha Utama merupakan lembaga keuangan koperasi berbadan hukum yang berpusat di Jawa Tengah dengan komitmen menjaga kesehatan finansial lembaga demi kesejahteraan anggota.",
  },
  {
    name: "BPR Hasamitra",
    moto: "Menjadi Bank lokal dengan reputasi Nasional, yang Sehat, Kuat dan Terpercaya.",
    icon: "/images/logo_bpr_hasamitra.png",
    desc: "PT BPR Hasamitra berpedoman pada empat pilar utama: Trust (Kepercayaan), Integrity (Integritas), Prudence (Kehati-hatian), dan Professionalism (Profesionalisme).",
  },
  {
    name: "BPR Multi Artha Bersama",
    moto: "Memberikan Layanan Prima dan Solusi yang Tepat bagi Nasabah.",
    icon: "/images/logo_bpr_mab.png",
    desc: "PT BPR Multi Artha Bersama berkomitmen menghadirkan solusi pembiayaan dan layanan perbankan yang tepat sasaran bagi nasabah dan masyarakat.",
  },
  {
    name: "BPR Harta Mulia",
    moto: "Menjadi lembaga perbankan yang sehat, terpercaya, dan kompetitif dalam mendukung ekonomi masyarakat.",
    icon: "/images/logo_bpr_hm.png",
    desc: "PT BPR Harta Mulia merupakan bank perekonomian rakyat yang terdaftar dan diawasi OJK dengan komitmen menjaga kesehatan kinerja keuangan melalui prinsip kehati-hatian.",
  },
  {
    name: "BPR Sinar Terang",
    moto: "Menjadi BPR terbaik dan terpercaya di wilayah Bekasi dan sekitarnya.",
    icon: "/images/logo_bpr_sinarterang.png",
    desc: "PT BPR Sinar Terang berfokus pada penggalangan Dana Pihak Ketiga (DPK) dan penyaluran kredit produktif, investasi, maupun konsumsi untuk masyarakat.",
  },
  {
    name: "PT BPR Prima Nusantara",
    moto: "Menjadi mitra nasabah dalam penyediaan produk jasa keuangan yang inovatif, inklusif, dan terpercaya.",
    icon: "/images/logo_bpr_pnt.png",
    desc: "PT BPR Prima Nusantara hadir memperluas akses pembiayaan serta layanan jasa keuangan yang berorientasi pada kepuasan nasabah dan pertumbuhan ekonomi masyarakat.",
  },
  {
    name: "BPR Nusantara Bona Pasogit 27",
    moto: "Menjadi BPR yang sehat, besar, kuat, serta terpercaya bagi masyarakat.",
    icon: "/images/logo_bpr_nbp.png",
    desc: "PT BPR Nusantara Bona Pasogit 27 merupakan anggota NBP Group yang berkedudukan di Dayeuhkolot, Kabupaten Bandung, serta berizin dan diawasi oleh OJK.",
  },
  {
    name: "BPR Depo Mitra Mandiri",
    moto: "Menjadi tempat yang sehat untuk berkarya, berkehidupan dan mengembangkan profesionalisme untuk kami semua.",
    icon: "/images/logo_bpr_dmm.jpg",
    desc: "PT BPR Depo Mitra Mandiri (Bank DMM) berlokasi di Cibubur Times Square, Bekasi, dengan komitmen pertumbuhan berkelanjutan yang sehat bagi nasabah dan pemangku kepentingan.",
  },
  {
    name: "Nusantara Bona Pasogit 12",
    moto: "Menjadi BPR Peringkat 10 di Tangerang Raya.",
    icon: "/images/logo_bpr_nbp.png",
    desc: "PT BPR Nusantara Bona Pasogit 12 (NBP 12) merupakan BPR di bawah naungan NBP Group yang berkomitmen pada keuangan berkelanjutan di wilayah Banten dan Tangerang Raya.",
  },
  {
    name: "BPR Nusantara Bona Pasogit 28",
    moto: "MENJADI BPR TERPERCAYA DAN TERBESAR DI JAWA BARAT",
    icon: "/images/logo_bpr_nbp.png",
    desc: "PT BPR Nusantara Bona Pasogit 28 merupakan anggota NBP Group yang berkedudukan di Weru, Cirebon, Jawa Barat, dengan fokus layanan kredit, tabungan, dan deposito yang kompetitif.",
  },
];
