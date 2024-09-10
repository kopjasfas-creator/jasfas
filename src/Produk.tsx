import { Helmet } from "react-helmet";

export default function Produk() {
  return (
    <section className="body" style={{ paddingTop: 30 }}>
      <Helmet>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta
          name="keywords"
          content="koperasi pemasaran fadillah, kpf, kpfi, koperasi fadillah, fadillah koperasi, koperasi kpf, produk kpfi, produk kpf, pinjaman kpf, pinjaman, produk pinjaman kpf, pinjam kpf, kpfi produk, pengajuan kpf"
        />
        <link rel="canonical" href="https://kpfi.co.id/produk" />
        <meta
          property="og:title"
          content="PRODUK KOPERASI PEMASARAN FADILLAH"
        />
        <meta property="og:url" content="https://kpfi.co.id/mitra" />
        <meta
          property="og:image"
          content="https://kpfi.co.id/images/logo.png"
        />
        <meta
          property="og:site_name"
          content="PRODUK KOPERASI PEMASARAN FADILLAH"
        />
        <meta
          name="description"
          content="KPF memiliki beberapa produk yang dapat diajukan oleh para pensiunan, yaitu GOLD, PLATINUM, PLATINUM LINTAS, PLATINUM PLUS, dan FLASH SISA GAJI dimana setiap produk memiliki aturan masing-masing."
        />
        <title>PRODUK - KPF</title>
      </Helmet>
      <div className="wrapper">
        <p>
          <span style={{ fontWeight: "bold" }}>
            KOPERASI PEMASARAN FADILLAH (KPF)
          </span>{" "}
          hadir memberi solusi untuk mengatasi masalah finansial yang sedang
          anda hadapi dengan proses yang tepat, cepat serta mudah. Kami memiliki
          5 produk yang dapat anda pilih sesuai dengan kebutuhan anda, yaitu
          Gold, Platinum, Platinum Jelajah, Platinum Plus dan Flash Sisa Gaji
          yang mana setiap produk memiliki spesifikasi yang berbeda-beda. untuk
          lebih detailnya anda dapat melihat daftar produk sebagai berikut.
        </p>
        <div className="title" style={{ marginTop: 100 }}>
          DAFTAR PRODUK
        </div>

        {/* PRODUK */}
        <section title="Produk KPF" className="produk-wrapper">
          <div className="produk">
            <div
              className="produk-item"
              data-aos-duration="1200"
              data-aos="zoom-in"
            >
              <div className="produk-name">Gold</div>
              <div className="divider"></div>
              <div className="produk-requirement">
                <div className="requirement-item">
                  <span className="requirement-left">Usia Pensiun</span>
                  <span className="requirement-center">:</span>
                  <span className="requirement-right">67 - 75 Tahun</span>
                </div>
                <div className="requirement-item">
                  <span className="requirement-left">Plafon</span>
                  <span className="requirement-center">:</span>
                  <span className="requirement-right">200.000.000</span>
                </div>
                <div className="requirement-item">
                  <span className="requirement-left">Jangka Waktu</span>
                  <span className="requirement-center">:</span>
                  <span className="requirement-right">120 Bulan</span>
                </div>
                <a
                  className="ajukan"
                  href="https://wa.me/612242835402"
                  target="_blank"
                >
                  <div className="ajukan-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-6"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z"
                        clip-rule="evenodd"
                      />
                    </svg>
                  </div>
                  <span>Ajukan Sekarang </span>
                </a>
              </div>
            </div>
            <div
              className="produk-item"
              data-aos-duration="1400"
              data-aos-delay="200"
              data-aos="zoom-in"
            >
              <div className="produk-name">Platinum</div>
              <div className="divider"></div>
              <div className="produk-requirement">
                <div className="requirement-item">
                  <span className="requirement-left">Usia Pensiun</span>
                  <span className="requirement-center">:</span>
                  <span className="requirement-right">74 - 76 Tahun</span>
                </div>
                <div className="requirement-item">
                  <span className="requirement-left">Plafon</span>
                  <span className="requirement-center">:</span>
                  <span className="requirement-right">200.000.000</span>
                </div>
                <div className="requirement-item">
                  <span className="requirement-left">Jangka Waktu</span>
                  <span className="requirement-center">:</span>
                  <span className="requirement-right">60 Bulan</span>
                </div>
                <a
                  className="ajukan"
                  href="https://wa.me/612242835402"
                  target="_blank"
                >
                  <div className="ajukan-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-6"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z"
                        clip-rule="evenodd"
                      />
                    </svg>
                  </div>
                  <span>Ajukan Sekarang </span>
                </a>
              </div>
            </div>
            <div
              className="produk-item"
              data-aos-duration="1600"
              data-aos-delay="200"
              data-aos="zoom-in"
            >
              <div className="produk-name">Platinum Jelajah</div>
              <div className="divider"></div>
              <div className="produk-requirement">
                <div className="requirement-item">
                  <span className="requirement-left">Usia Pensiun</span>
                  <span className="requirement-center">:</span>
                  <span className="requirement-right">76 - 80 Tahun</span>
                </div>
                <div className="requirement-item">
                  <span className="requirement-left">Plafon</span>
                  <span className="requirement-center">:</span>
                  <span className="requirement-right">100.000.000</span>
                </div>
                <div className="requirement-item">
                  <span className="requirement-left">Jangka Waktu</span>
                  <span className="requirement-center">:</span>
                  <span className="requirement-right">60 Bulan</span>
                </div>
                <a
                  className="ajukan"
                  href="https://wa.me/612242835402"
                  target="_blank"
                >
                  <div className="ajukan-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-6"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z"
                        clip-rule="evenodd"
                      />
                    </svg>
                  </div>
                  <span>Ajukan Sekarang </span>
                </a>
              </div>
            </div>
            <div
              className="produk-item"
              data-aos-duration="1800"
              data-aos-delay="200"
              data-aos="zoom-in"
            >
              <div className="produk-name">Platinum Plus</div>
              <div className="divider"></div>
              <div className="produk-requirement">
                <div className="requirement-item">
                  <span className="requirement-left">Usia Pensiun</span>
                  <span className="requirement-center">:</span>
                  <span className="requirement-right">80 - 85 Tahun</span>
                </div>
                <div className="requirement-item">
                  <span className="requirement-left">Plafon</span>
                  <span className="requirement-center">:</span>
                  <span className="requirement-right">100.000.000</span>
                </div>
                <div className="requirement-item">
                  <span className="requirement-left">Jangka Waktu</span>
                  <span className="requirement-center">:</span>
                  <span className="requirement-right">36 Bulan</span>
                </div>
                <a
                  className="ajukan"
                  href="https://wa.me/612242835402"
                  target="_blank"
                >
                  <div className="ajukan-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-6"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z"
                        clip-rule="evenodd"
                      />
                    </svg>
                  </div>
                  <span>Ajukan Sekarang </span>
                </a>
              </div>
            </div>
            <div
              className="produk-item"
              data-aos-duration="2000"
              data-aos-delay="200"
              data-aos="zoom-in"
            >
              <div className="produk-name">Flash Sisa Gaji</div>
              <div className="divider"></div>
              <div className="produk-requirement">
                <div className="requirement-item">
                  <span className="requirement-left">Usia Pensiun</span>
                  <span className="requirement-center">:</span>
                  <span className="requirement-right">67 - 90 Tahun</span>
                </div>
                <div className="requirement-item">
                  <span className="requirement-left">Plafon</span>
                  <span className="requirement-center">:</span>
                  <span className="requirement-right">15.000.000</span>
                </div>
                <div className="requirement-item">
                  <span className="requirement-left">Jangka Waktu</span>
                  <span className="requirement-center">:</span>
                  <span className="requirement-right">24 Bulan</span>
                </div>
                <a
                  className="ajukan"
                  href="https://wa.me/612242835402"
                  target="_blank"
                >
                  <div className="ajukan-icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-6"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z"
                        clip-rule="evenodd"
                      />
                    </svg>
                  </div>
                  <span>Ajukan Sekarang </span>
                </a>
              </div>
            </div>
          </div>
        </section>
        {/* END PRODUK */}
      </div>
    </section>
  );
}
