import { useState } from "react";
import "aos/dist/aos.css";
import "leaflet/dist/leaflet.css";

function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const images = ["/images/full.jpg", "/images/full_seragam.jpg"];

  const nextSlide = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };
  const prevSlide = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  return (
    <div>
      {/* Body */}
      {/* Top */}
      <div className="body-content">
        <section className="section-top" data-aos="fade-up">
          <div className="text-brand-wrapper">
            <h1 className="text-brand" data-aos="fade-up">
              KOPERASI PEMASARAN FADILLAH
            </h1>
            <h2
              className="text-brand-short"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              KPF
            </h2>
            <h3 data-aos="fade-up" data-aos-delay="400">
              Memberi Solusi, Jujur & Berkomitmen
            </h3>
          </div>
          <div className="text-brand-wrapper">
            <img src="/images/logo.png" alt="Logo KPF" className="top-img" />
          </div>
        </section>
        <div className="path-clip">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
            <path
              fill="#ffffff"
              fill-opacity="1"
              d="M0,320L48,309.3C96,299,192,277,288,229.3C384,181,480,107,576,69.3C672,32,768,32,864,58.7C960,85,1056,139,1152,133.3C1248,128,1344,64,1392,32L1440,0L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ></path>
          </svg>
        </div>
      </div>
      {/* End Top */}

      {/* Tentang */}
      <div className="about">
        <div className="description">
          <p>
            <span style={{ fontWeight: "bold" }}>
              KOPERASI PEMASARAN FADILLAH (KPF)
            </span>{" "}
            merupakan koperasi yang mempunyai kompetensi bisnis di bidang
            penyaluran pembiayaan pensiunan Taspen/Asabri yang di dukung oleh
            tim yang memiliki komitmen, pengalaman dan dedikasi di bidang
            tersebut, dimana pengelolaan administrasi kami berbasis tekhnologi
            informasi yang selalu berinovasi untuk memenuhi kebutuhan para
            pensiunan. Menurut ekspektasi kami, pembiayaan pensiun akan
            mengalami pertumbuhan yang positif dan signifikan sejalan dengan
            semakin membaiknya pertumbuhan ekonomi nasional dimana pembayaran
            gaji tersebut melalui PT. POS Indonesia dan Bank yang di percaya
            untuk menyalurkan gaji pensiunan. Kondisi ini memberikan gambaran
            bahwa kompentesi Koperasi Pemasaran Fadillah kami sejalan dengan
            kebutuhan pada masa mendatang dalam penyaluran pembiayaan kepada
            para pensiunan.
          </p>
        </div>
        <div className="carousel">
          <button
            onClick={prevSlide}
            className="carousel__btn carousel__btn--prev"
          >
            &lt;
          </button>
          <img
            src={images[activeIndex]}
            alt={`Slide ${activeIndex}`}
            className="carousel__img"
          />
          <button
            onClick={nextSlide}
            className="carousel__btn carousel__btn--next"
          >
            &gt;
          </button>
        </div>
      </div>
      {/* End Tentang */}

      <section className="unggulan">
        <div>
          <div
            className="unggulan-icon"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            <div className="icon-unggulan">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z"
                />
              </svg>
              <div className="count">
                10 <span className="plus-icon">+</span>
              </div>
            </div>
            <div>
              <p className="unggulan-title">PENGALAMAN</p>
            </div>
          </div>
        </div>
        <div data-aos="fade-up" data-aos-duration="1200" data-aos-delay="200">
          <div className="unggulan-icon">
            <div className="icon-unggulan">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"
                />
              </svg>
              <div className="count">
                5000 <span className="plus-icon">+</span>
              </div>
            </div>
            <div>
              <p className="unggulan-title">NASABAH</p>
            </div>
          </div>
        </div>
        <div data-aos="fade-up" data-aos-duration="1400" data-aos-delay="400">
          <div className="unggulan-icon">
            <div className="icon-unggulan">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 0 1-1.161.886l-.143.048a1.107 1.107 0 0 0-.57 1.664c.369.555.169 1.307-.427 1.605L9 13.125l.423 1.059a.956.956 0 0 1-1.652.928l-.679-.906a1.125 1.125 0 0 0-1.906.172L4.5 15.75l-.612.153M12.75 3.031a9 9 0 0 0-8.862 12.872M12.75 3.031a9 9 0 0 1 6.69 14.036m0 0-.177-.529A2.25 2.25 0 0 0 17.128 15H16.5l-.324-.324a1.453 1.453 0 0 0-2.328.377l-.036.073a1.586 1.586 0 0 1-.982.816l-.99.282c-.55.157-.894.702-.8 1.267l.073.438c.08.474.49.821.97.821.846 0 1.598.542 1.865 1.345l.215.643m5.276-3.67a9.012 9.012 0 0 1-5.276 3.67m0 0a9 9 0 0 1-10.275-4.835M15.75 9c0 .896-.393 1.7-1.016 2.25"
                />
              </svg>
              <div className="count">
                4 <span className="plus-icon">+</span>
              </div>
            </div>
            <div>
              <p className="unggulan-title">MITRA KERJA</p>
            </div>
          </div>
        </div>
      </section>

      {/* VISI MISI */}
      <section className="visi-misi-wrapper">
        <div className="visi-misi-image">
          <img src="/images/visi_misi.png" alt="Visi Misi KPF" />
        </div>
        <div className="visi-misi-description">
          <div
            style={{ marginBottom: 50 }}
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            <p style={{ fontWeight: "bold" }}>VISI</p>
            <p>
              Menjadi penyedia layanan kredit pensiunan terdepan yang membantu
              pensiunan menikmati kehidupan yang lebih baik melalui solusi
              finansial yang mudah, aman, dan terpercaya.
            </p>
          </div>
          <div data-aos="zoom-in" data-aos-duration="1200" data-aos-delay="400">
            <p style={{ fontWeight: "bold" }}>MISI</p>
            <div className="list-misi">
              <div className="list-misi-item">
                <span>1. </span>
                <span>
                  Kemudahan Akses: Menyediakan akses mudah dan cepat terhadap
                  layanan kredit bagi para pensiunan.
                </span>
              </div>
              <div className="list-misi-item">
                <span>2. </span>
                <span>
                  Keamanan dan Kenyamanan: Memberikan solusi finansial yang aman
                  dan nyaman.
                </span>
              </div>
              <div className="list-misi-item">
                <span>3. </span>
                <span>
                  Pelayanan Prima: Memberikan layanan pelanggan yang ramah dan
                  profesional, serta solusi yang disesuaikan dengan kebutuhan
                  setiap pensiunan.
                </span>
              </div>
              <div className="list-misi-item">
                <span>4. </span>
                <span>
                  Inovasi Berkelanjutan: Terus berinovasi dalam menyediakan
                  produk dan layanan yang relevan dan bermanfaat bagi pensiunan.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* END VISI MISAI */}

      <div className="keunggulan-img">
        <img src="/images/keunggulan.png" alt="Keunggulan KPF" />
      </div>

      {/* PRODUK */}
      <section title="Produk KPF" className="produk-wrapper">
        <div className="produk-wrapper-title">PRODUK KAMI</div>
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

      {/* End Body */}
    </div>
  );
}

export default App;
