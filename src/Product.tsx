import { WalletOutlined } from "@ant-design/icons";
import { Helmet } from "react-helmet";
import { dataProduct, ProductUtils } from "./components/utils/ProdutcsUtils";

export default function Product() {
  return (
    <div>
      <Helmet>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta
          name="keywords"
          content="produk kpfi, produk kpf, pinjaman kpf, pinjaman, produk pinjaman kpf, pinjam kpf, kpfi produk, pengajuan kpf, produk kopjasfas, pengajuan kopjasfas, pinjaman kopjasfas, kredit kopjasfas, kredit pensiunan, pinjaman pensiunan, pembiayaan pensiun, kopjas fas"
        />
        <link rel="canonical" href="https://kpfi.co.id/product" />
        <meta property="og:title" content="Product KOPJASFAS" />
        <meta property="og:url" content="https://kpfi.co.id/product" />
        <meta
          property="og:image"
          content="https://kpfi.co.id/images/logo.png"
        />
        <meta property="og:site_name" content="Product KOPJASFAS" />
        <meta
          name="description"
          content="KOPJASFAS memiliki 5 produk sendiri yang dapat dipilih sesuai dengan kebutuhan para pensiun yang sedang menghadapi masalah finansial. Produk kami terdiri Reguller dan Platinum serta sisa Gaji, yaitu Gold, Platinum, Platinum Lintas, Platinum Plus, dan Flash (Sisa Gaji)"
        />
        <title>Produk &amp; Layanan | KOPJASFAS</title>
      </Helmet>

      <div className="pageLayout">
        <section className="bg-gradient-to-br from-emerald-900 via-slate-900 to-emerald-950 text-white py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-emerald-200 mb-4">
              <WalletOutlined />
              <span>Solusi Finansial Pensiunan</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Produk &amp; Layanan Kami
            </h1>
            <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              5 pilihan produk pembiayaan pensiun Taspen &amp; Asabri dengan proses
              cepat, terintegrasi, dan monitoring real-time.
            </p>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed text-justify">
            <p>
              <strong className="text-slate-900">
                Koperasi Jasa Fadillah Aqila Sejahtra (KOPJASFAS)
              </strong>{" "}
              hadir dengan membawa solusi bagi para pensiunan Taspen/Asabri yang
              sedang mengalami masalah finansial dengan 5 produk yang dapat Anda
              pilih sesuai dengan kebutuhan, yaitu Gold, Platinum, Platinum Lintas,
              Platinum Plus, dan Flash Sisa Gaji. Pengajuan kami telah menggunakan
              Sistem Informasi yang terintegrasi dengan database terpusat sehingga
              proses pengajuan dapat berjalan dengan cepat dan mudah untuk dimonitor
              secara real-time setiap terjadi perubahan.
            </p>
            <p>
              Para pensiunan dapat secara langsung mendatangi kantor operasional
              kami di setiap cabang yang tersedia maupun kantor operasional pusat
              yang terletak di Jl. Gading Barat II No. 18 Gading Regensi Soekarno
              Hatta, Kelurahan Cisaranten Endah Kecamatan Arcamanik, Kota Bandung,
              Jawa Barat dengan membawa berkas-berkas yang diperlukan untuk keperluan
              pengajuan pembiayaan.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-20">
          <div className="flex flex-wrap justify-center gap-6">
            {dataProduct.map((d) => (
              <ProductUtils key={d.name} data={d} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
