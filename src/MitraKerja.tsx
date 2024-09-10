import { Helmet } from "react-helmet";

export default function MitraKerja() {
  return (
    <div className="body wrapper" style={{ marginTop: 100 }}>
      <Helmet>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta
          name="keywords"
          content="koperasi pemasaran fadillah, kpf, kpfi, koperasi fadillah, fadillah koperasi, koperasi kpf, produk kpf, mitra kpf, sumber dana kpf, mitra kpfi, produk kpfi, mitra kerja, kpf bds, kpf sip, bpr bds, bpr sip, kpf taspen, dp taspen, kerja sama kpf, kerja sama bds, mitra bpr, mitra bpr bina dana swadaya, mitra bpr sentral investasi prima"
        />
        <link rel="canonical" href="https://kpfi.co.id/mitra" />
        <meta property="og:title" content="MITRA KOPERASI PEMASARAN FADILLAH" />
        <meta property="og:url" content="https://kpfi.co.id/mitra" />
        <meta
          property="og:image"
          content="https://kpfi.co.id/images/logo.png"
        />
        <meta
          property="og:site_name"
          content="MITRA KOPERASI PEMASARAN FADILLAH"
        />
        <meta
          name="description"
          content="Mitra kerja KPF berpengalaman dalam penyaluran kredit kepada para pensiunan, sehingga pengajuan kredit menjadi lebih cepat dan mudah untuk para pensiunan. jadikan hari tua mu sejahtera!"
        />
        <title>MITRA KERJA - KPF</title>
      </Helmet>
      <section title="Ucapan terima kasih kepada mitra kerja">
        <p>
          Kami mengucapkan terima kasih yang sebesar-besarnya kepada semua mitra
          yang telah bekerja sama dengan{" "}
          <span style={{ fontWeight: "bold" }}>
            Koperasi Pemasaran Fadillah (KPF)
          </span>
          . Kerja sama dan dukungan Anda sangat berarti bagi kami dalam
          mewujudkan visi dan misi koperasi. Dengan sinergi yang kuat, kita
          bersama-sama menciptakan nilai tambah dan memberikan manfaat nyata.
        </p>
      </section>
      <h1 className="title" style={{ marginTop: 100 }}>
        MITRA KERJA KPF
      </h1>
      {/* BDS */}
      <section className="bank-item" title="PT BPR BINA DANA SWADAYA">
        <div className="bank-image" data-aos="fade-in" data-aos-duration="1200">
          <img src="/images/bds.webp" alt="Logo BDS" style={{ width: 200 }} />
        </div>
        <div
          className="bank-detail"
          data-aos="fade-in"
          data-aos-duration="1200"
          data-aos-delay="200"
        >
          <h2 style={{ fontWeight: "bold", fontSize: "1em" }}>
            PT BPR BINA DANA SWADAYA
          </h2>
          <p style={{ fontStyle: "italic" }}>
            "Keberhasilan dalam Kebersamaan adalah sebuah keniscayaan dan
            kebanggaan bagi PT BPR Bina Dana Swadaya"
          </p>
          <p>
            Sesuai moto kami{" "}
            <span style={{ fontStyle: "italic" }}>
              ”Keberhasilan dalam Kebersamaan”
            </span>{" "}
            PT BPR Bina Dana Swadaya akan terus bersama-sama masyarakat dalam
            membangun perekonomian rakyat, menggalang kepercayaan untuk
            keberhasilan bersama di masa yang akan datang.
          </p>
        </div>
      </section>
      {/* WAHANA */}
      <section className="bank-item" title="KOPERASI WAHANA MULIA">
        <div className="bank-image" data-aos="fade-in" data-aos-duration="1200">
          <img
            src="/images/wahana.png"
            alt="Logo WAHANA"
            style={{ width: 200 }}
          />
        </div>
        <div
          className="bank-detail"
          data-aos="fade-in"
          data-aos-duration="1200"
          data-aos-delay="200"
        >
          <h2 style={{ fontWeight: "bold", fontSize: "1em" }}>
            KOPERASI WAHANA MULIA
          </h2>
          <p style={{ fontStyle: "italic" }}>
            "Keberhasilan dalam Kebersamaan adalah sebuah keniscayaan dan
            kebanggaan bagi Koperasi Wahana Mulia"
          </p>
          <p>
            Sesuai moto kami{" "}
            <span style={{ fontStyle: "italic" }}>
              ”Keberhasilan dalam Kebersamaan”
            </span>{" "}
            Koperasi Wahana Mulia akan terus bersama-sama masyarakat dalam
            membangun perekonomian rakyat, menggalang kepercayaan untuk
            keberhasilan bersama di masa yang akan datang.
          </p>
        </div>
      </section>
      {/* DP TASPEN */}
      <section className="bank-item" title="BPR DP TASPEN">
        <div className="bank-image" data-aos="fade-in" data-aos-duration="1200">
          <img
            src="/images/dptaspen.png"
            alt="Logo DP Taspen"
            style={{ width: 200 }}
          />
        </div>
        <div
          className="bank-detail"
          data-aos="fade-in"
          data-aos-duration="1200"
          data-aos-delay="200"
        >
          <h2 style={{ fontWeight: "bold", fontSize: "1em" }}>BPR DP TASPEN</h2>
          <p style={{ fontStyle: "italic" }}>
            "Menjadi BPR Terpercaya dengan layanan andal dan tumbuh dengan
            konsisten"
          </p>
          <p>
            PT BPR DP TASPEN Bekasi merupakan lembaga keuangan mikro yang
            terdaftar dan diawasi oleh OJK (Otoritas Jasa Keuangan) yang
            bergerak di bidang usaha penghimpunan dana dari masyarakat dalam
            bentuk simpanan (tabungan dan deposito) yang dijamin oleh LPS
            (Lembaga Penjamin Simpanan) serta menyalurkan kembali ke masyarakat
            dalam bentuk pinjaman/kredit yang dikelola secara professional dan
            kompeten.
          </p>
        </div>
      </section>
      {/* SIP */}
      <section className="bank-item" title="PT BPR SENTRAL INVESTASI PRIMA">
        <div className="bank-image" data-aos="fade-in" data-aos-duration="1200">
          <img
            src="/images/sip.png"
            alt="Logo BRP SIP"
            style={{ width: 200 }}
          />
        </div>
        <div
          className="bank-detail"
          data-aos="fade-in"
          data-aos-duration="1200"
          data-aos-delay="200"
        >
          <h2 style={{ fontWeight: "bold", fontSize: "1em" }}>
            PT SENTRAL INVESTASI PRIMA
          </h2>
          <p style={{ fontStyle: "italic" }}>
            "Menjadikan BPR yang sehat dan profesional serta kompetitif di
            kelasnya"
          </p>
          <p>
            PT BPR Sentral Investasi Prima disingkat BPR SIP adalah perusahaan
            yang bergerak dibidang perbankan dibawah pengawasan Otoritas Jasa
            Keuangan. Kami berusaha memberikan pelayanan keuangan untuk
            masyarakat Bandung dan sekitarnya. Produk seperti tabungan, deposito
            dan kredit menjadi sarana kami untuk membantu masyarakat ekonomi
            golongan menengah ke bawah mendapat akses dari fungsi bank sebagai
            penghimpun dan penyalur dana.
          </p>
        </div>
      </section>
      <div className="mitra-footer" style={{ marginTop: 100 }}>
        <div data-aos="zoom-in" data-aos-duration="1200" data-aos-delay="200">
          <img src="/images/logo.png" alt="KPF Logo" width={70} />
        </div>
        <div data-aos="zoom-in" data-aos-duration="1200" data-aos-delay="300">
          <img src="/images/koperasi-nasional.png" alt="KPF Logo" width={70} />
        </div>
        <div data-aos="zoom-in" data-aos-duration="1200" data-aos-delay="400">
          <img src="/images/taspen.png" alt="Taspen Logo" width={70} />
        </div>
        <div data-aos="zoom-in" data-aos-duration="1200" data-aos-delay="500">
          <img src="/images/asabri.png" alt="Asabri Logo" width={70} />
        </div>
        <div data-aos="zoom-in" data-aos-duration="1200" data-aos-delay="600">
          <img src="/images/bds.webp" alt="BDS Logo" width={70} />
        </div>
        <div data-aos="zoom-in" data-aos-duration="1200" data-aos-delay="700">
          <img src="/images/wahana.png" alt="Wahana Logo" width={70} />
        </div>
        <div data-aos="zoom-in" data-aos-duration="1200" data-aos-delay="800">
          <img src="/images/sip.png" alt="BPR SIP" width={70} />
        </div>
        <div data-aos="zoom-in" data-aos-duration="1200" data-aos-delay="900">
          <img src="/images/dptaspen.png" alt="BPR DP TASPEN" width={70} />
        </div>
      </div>
    </div>
  );
}
