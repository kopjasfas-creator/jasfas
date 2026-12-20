import { Helmet } from "react-helmet";
import { dataProduct, ProductUtils } from "./components/utils/ProdutcsUtils";
import ScrollAnimation from "react-animate-on-scroll";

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
        <title>Product KOPJASFAS</title>
      </Helmet>
      <div className="pageLayout p-3 bg-gradient-to-br from-orange-100 to-green-100 sm:px-32">
        <ScrollAnimation
          animateIn="flipInY"
          animateOut="flipOutY"
          initiallyVisible={true}
        >
          <div className="my-8 mt-22 font-bold text-center text-2xl italic">
            <h1>Our Product & Services</h1>
          </div>
        </ScrollAnimation>
        <div className="my-22 text-sm text-justify">
          <p style={{ lineHeight: 2 }}>
            <span className="font-bold">
              Koperasi Jasa Fadillah Aqila Sejahtra (KOPJASFAS)
            </span>{" "}
            hadir dengan membawa solusi bagi para pensiunan Taspen/Asabri yang
            sedang mengalami masalah finansial dengan 5 produk yang dapat anda
            pilih sesuai dengan kebutuhan, yaitu Gold, Platinum, Platinum
            Lintas, Platinum Plus, Flash Sisa Gaji. Pengajuan kami telah
            menggunakan Sistem Informasi yang terintegrasi dengan database
            terpusat sehingga proses pengajuan dapat berjalan dengan cepat dan
            mudah untuk dimonitoring karena data ditampilkan secara realtime
            setiap terjadi perubahan.
          </p>
          <p style={{ lineHeight: 2 }}>
            Para pensiunan dapat secara langsung mendatangi kantor operasional
            kami di setiap cabang yang tersedia maupun kantor operasional pusat
            yang terletak di Jl. Gading Barat II No. 18 Gading Regensi Soekarno
            Hatta, Kelurahan Cisaranten Endah Kecamatan Arcamani, Kota Bandung
            Jawa Barat dengan membawa berkas-berkas yang diperlukan untuk
            keperluan pengajuan pembiayaan
          </p>
        </div>
        <div className="my-8 text-sm flex justify-center items-center gap-5 flex-wrap">
          {dataProduct.map((d, i) => (
            <ScrollAnimation
              key={d.name}
              animateIn="fadeIn"
              animateOut="fadeOut"
              delay={i * 100}
            >
              <ProductUtils data={d} />
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </div>
  );
}
