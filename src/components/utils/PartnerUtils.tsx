import { Image } from "antd";

export interface IPartner {
  name: string;
  moto: string;
  icon: string;
  desc: string;
}

export const PartnerUtil = ({ data }: { data: IPartner }) => (
  <section
    title={data.name}
    className="w-full sm:w-[500px] bg-gradient-to-br from-green-400 to-blue-500 text-gray-200 rounded shadow p-3"
  >
    <div className="flex justify-center">
      <Image src={data.icon} width={"40%"} />
    </div>
    <p className="font-bold text-center">{data.name}</p>
    <div className="text-sm p-4">
      <p className="text-xs text-center">{`"${data.moto}"`}</p>
      <p className="text-justify mt-5">{data.desc}</p>
    </div>
  </section>
);

export const dataPartner: IPartner[] = [
  {
    name: "BPR Bina Dana Swadaya",
    moto: "Keberhasilan dalam Kebersamaan adalah sebuah keniscayaan dan kebanggaan bagi PT BPR Bina Dana Swadaya",
    icon: "/images/bds.webp",
    desc: "Sesuai moto kami ”Keberhasilan dalam Kebersamaan” PT BPR Bina Dana Swadaya akan terus bersama-sama masyarakat dalam membangun perekonomian rakyat, menggalang kepercayaan untuk keberhasilan bersama di masa yang akan datang",
  },
  {
    name: "BPR Sentral Investasi Prima",
    moto: "Menjadikan BPR yang sehat dan profesional serta kompetitif di kelasnya",
    icon: "/images/sip.png",
    desc: "PT BPR DP TASPEN Bekasi merupakan lembaga keuangan mikro yang terdaftar dan diawasi oleh OJK (Otoritas Jasa Keuangan) yang bergerak di bidang usaha penghimpunan dana dari masyarakat dalam bentuk simpanan (tabungan dan deposito) yang dijamin oleh LPS (Lembaga Penjamin Simpanan) serta menyalurkan kembali ke masyarakat dalam bentuk pinjaman/kredit yang dikelola secara professional dan kompeten",
  },
  {
    name: "BPR DP Taspen",
    moto: "Menjadi BPR Terpercaya dengan layanan andal dan tumbuh dengan konsisten",
    icon: "/images/dptaspen.png",
    desc: "PT BPR Sentral Investasi Prima disingkat BPR SIP adalah perusahaan yang bergerak dibidang perbankan dibawah pengawasan Otoritas Jasa Keuangan. Kami berusaha memberikan pelayanan keuangan untuk masyarakat Bandung dan sekitarnya. Produk seperti tabungan, deposito dan kredit menjadi sarana kami untuk membantu masyarakat ekonomi golongan menengah ke bawah mendapat akses dari fungsi bank sebagai penghimpun dan penyalur dana",
  },
  {
    name: "KOPDIT Wahana",
    moto: "Keberhasilan dalam Kebersamaan adalah sebuah keniscayaan dan kebanggaan bagi Koperasi Wahana Mulia",
    icon: "/images/wahana.png",
    desc: "Sesuai moto kami ”Keberhasilan dalam Kebersamaan” Koperasi Wahana Mulia akan terus bersama-sama masyarakat dalam membangun perekonomian rakyat, menggalang kepercayaan untuk keberhasilan bersama di masa yang akan datang",
  },
  {
    name: "BPR Niaga Mandiri",
    moto: "Berani merubah untuk menjadi lebih baik",
    icon: "/images/bnm.png",
    desc: "PT. BPR Niaga Mandiri adalah BPR yang sebelumnya bernama PT. BPR Marganda Upayartha yang berlokasi di Komplek Pertokoan Malabar Permai Blok C. 14-16, Jl. Palem Raya Perumnas I – Tangerang yang kemudian diambil alih (diakuisisi) oleh Bpk. Drs. Basirun Sianipar, Bpk. Parlindungan Simanjuntak, dan Bpk. Ishak Agus Siahaan pada tanggal 17 Juni 2002 dan berubah nama menjadi PT. BPR Niaga Mandiri dengan akta notaris Ny. Harjanti Tono, SH nomor.32 tanggal 26 Februari 2003.",
  },
  {
    name: "BPR Dassa",
    moto: "Terpercaya memberikan solusi terbaik untuk keuangan anda",
    icon: "/images/logo_bpr_dassa.png",
    desc: "Bank Dassa secara konsisten menjaga kesinambungan pertumbuhan usaha dan kualitas kredit serta kinerja keuanga yang sehat dan optimal. Bank Dassa memberikan kenyamanan dan keamanan Nasabah dalam melakukan transaksi keuangan dengan dukungan IT yang handal. Dengan karyawan yang berintegritas dan profesional, Bank Dassa berkomitmen untuk memberikan layanan prima kepada nasabah.",
  },
  {
    name: "BPR Nusantara Bona Pasogit 29",
    moto: "Menjadikan BPR pilihan bagi masyarakat untuk meminjam, menabung dan Deposito",
    icon: "/images/logo_bpr_nbp.png",
    desc: "Kami BPR NBP 29 selalu memberikan kecepatan pelayanan dan keamanan dalam bertransaksi untuk seluruh nasabah yang telah mempercayakan dananya kepada kami",
  },
  {
    name: "BPR Brata Bhakti Sejahtera",
    moto: "Menjadi BPR yang sehat dan terpercaya yang mampu berkonstribusi dalam pertumbuhan ekonomi nasional",
    icon: "/images/logo_bpr_bbs.png",
    desc: "PT. BPR Brata Bhakti Sejahtera berkomitmen untuk membantu meningkatkan kesejahteraan masyarakat dengan menyediakan berbagai produk dan layanan keuangan yang inovatif dan mudah diakses.",
  },
];
