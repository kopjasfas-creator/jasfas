import { Helmet } from "react-helmet";

export default function AboutUs() {
  return (
    <div className="body">
      <Helmet>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta
          name="keywords"
          content="koperasi pemasaran fadillah, kpf, kpfi, koperasi fadillah, fadillah koperasi, koperasi kpf, produk kpf, tentang koperasi, pinjaman, tentang kpf, tentang kpfi, apa itu kpf, apa itu kpfi, apa itu koperasi pemasaran fadillah, kpf bergerak dibidang apa"
        />
        <link rel="canonical" href="https://kpfi.co.id/tentang" />
        <meta
          property="og:title"
          content="TENTANG KOPERASI PEMASARAN FADILLAH"
        />
        <meta property="og:url" content="https://kpfi.co.id/tentang" />
        <meta
          property="og:image"
          content="https://kpfi.co.id/images/logo.png"
        />
        <meta
          property="og:site_name"
          content="TENTANG KOPERASI PEMASARAN FADILLAH"
        />
        <meta
          name="description"
          content="Koperai Pemasaran Fadillah (KPF) merupakan sebuah koperasi yang memberikan kredit kepada para pensiunan sejak tahun 2015 dengan SDM yang baik dan berpengalaman, kami mampu untuk terus berkembang hingga saat ini."
        />
        <title>TENGTANG KAMI - KPF</title>
      </Helmet>
      <div className="wrapper">
        <section className="about-item" title="Tentang KPF">
          <h1 className="title" style={{ marginTop: 100 }}>
            TENTANG KAMI
          </h1>
          <p className="description">
            Koperasi Pemasaran Fadillah (KPF) merupakan Badan Koperasi yang
            didirikan berdasarkan Hukum Republik Indonesia yang berkedudukan di
            Kabupaten Bandung, akta pendiriannya dimuat dalam Akta Notaris
            Rasjun Abdul Rahman, SH, M.Kn. Nomor : 02 tanggal 16 Januari 2015
            yang telah disahkan oleh Menteri Hukum dan Hak Asasi Manusia
            Republik Indonesia Nomor AHU-182.AH.02.01 Tahun 2013 Tanggal 18 Juni
            2013. Saat ini fokus bisnis Koperasi Pemasaran Fadillah (KPF) adalah
            menjadi penyedia jasa pemasaran penyaluran Pembiayaan Pensiun.
            Koperasi Pemasaran Fadillah (KPF) para personilnya mulai dari
            jajaran Manajemen sampai para pelaksana di lapangan diisi oleh
            orang-orang yang memiliki kompetensi dan pengalaman dalam bisnis
            pensiun lebih dari 10 tahun dan berbagai disiplin ilmu yang di
            perlukan.
          </p>
        </section>
        <section className="about-item" title="VISI DAN MISI KPF">
          <h2 className="title">VISI DAN MISI</h2>
          <div className="visi-misi-item">
            <h3 className="sub-title">VISI</h3>
            <div>
              Menjadi penyedia layanan kredit pensiunan terdepan yang membantu
              pensiunan menikmati kehidupan yang lebih baik melalui solusi
              finansial yang mudah, aman, dan terpercaya.
            </div>
          </div>
          <div className="visi-misi-item" style={{ marginTop: 20 }}>
            <h3 className="sub-title">MISI</h3>
            <div>
              <ul>
                <li>
                  Kemudahan Akses: Menyediakan akses mudah dan cepat terhadap
                  layanan kredit bagi para pensiunan.
                </li>
                <li>
                  Keamanan dan Kenyamanan: Memberikan solusi finansial yang aman
                  dan nyaman, dengan proses yang cepat dan tepat.
                </li>
                <li>
                  Pelayanan Prima: Memberikan layanan pelanggan yang ramah dan
                  profesional, serta solusi yang disesuaikan dengan kebutuhan
                  setiap pensiunan.
                </li>
                <li>
                  Inovasi Berkelanjutan: Terus berinovasi dalam menyediakan
                  produk dan layanan yang relevan dan bermanfaat bagi pensiunan.
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section title="Nilai-nilai KPF" className="about-item">
          <h2 className="title">NILAI - NILAI KAMI</h2>
          <ul>
            <li>
              Integritas: Kami beroperasi dengan kejujuran dan etika yang tinggi
              dalam semua aspek bisnis kami.
            </li>
            <li>
              Komitmen: Kami berkomitmen untuk memberikan layanan terbaik dan
              solusi yang sesuai dengan kebutuhan pensiunan.
            </li>
            <li>
              Kepercayaan: Membangun kepercayaan dengan memberikan pelayanan
              yang transparan dan dapat diandalkan.
            </li>
            <li>
              Empati: Memahami dan menghargai kebutuhan serta kekhawatiran para
              pensiunan, dan memberikan solusi yang mendukung kesejahteraan
              mereka.
            </li>
          </ul>
        </section>
        <section title="Layanan KPF" className="about-item">
          <h2 className="title">LAYANAN KAMI</h2>
          <div>
            Kami menawarkan berbagai produk dan layanan kredit yang dirancang
            khusus untuk memenuhi kebutuhan finansial para pensiunan:
          </div>
          <div>
            <ul>
              <li>
                Kredit Pensiunan: Pinjaman dengan bunga kompetitif dan syarat
                mudah, disesuaikan dengan pendapatan pensiunan.
              </li>
              <li>
                Konsultasi Keuangan: Layanan konsultasi untuk membantu pensiunan
                mengelola keuangan mereka dengan lebih baik.
              </li>
              <li>
                Pembiayaan Kebutuhan Khusus: Solusi pembiayaan untuk kebutuhan
                khusus seperti renovasi rumah, perawatan kesehatan, dan
                lain-lain.
              </li>
            </ul>
          </div>
        </section>
        <section title="Struktur Organisasi" className="about-item">
          <h2 className="title">STRUKTUR ORGANISASI</h2>
          <div>
            <img
              src="/images/organisasi.webp"
              alt="Struktur Organisasi KPF"
              className="img-organisasi"
            />
          </div>
        </section>
        <section title="Susunan organiasi">
          <h2 className="title">SUSUNAN PENGURUS DAN MANAGEMENT</h2>
          <div className="about-item human-item">
            <span>JAJARAN PENGURUS</span>
            <div className="pengurus">
              <div className="pengurus-item">
                <div className="image-structure">
                  <img src="/images/dummy-picture.webp" alt="Dummy Profile" />
                </div>
                <div>KETUA</div>
                <div>Eva Fajar Nurhasanah, Spn</div>
                <div>
                  <ul>
                    <li>Sarjana Managemen IKOPIN, Bandung</li>
                    <li>Admin PT. Yakijn, Bandung 2021 sd 2022</li>
                    <li>
                      Kepala Keuangan di Koperasi Sidang Makmur, Bandung 2022 sd
                      2023
                    </li>
                  </ul>
                </div>
              </div>
              <div className="pengurus-item">
                <div className="image-structure">
                  <img src="/images/dummy-picture.webp" alt="Dummy Profile" />
                </div>
                <div>SEKRETARIS</div>
                <div>Faldi Rafsanjani, Amd</div>
                <div>
                  <ul>
                    <li>Diploma Tiga Politeknik Kridatama, Bandung</li>
                    <li>Admin PT. BKU, Bandung 2011 sd 2016</li>
                    <li>Kepala Agen Pos, Bandung 2017 sd 2023</li>
                  </ul>
                </div>
              </div>
              <div className="pengurus-item">
                <div className="image-structure">
                  <img src="/images/dummy-picture.webp" alt="Dummy Profile" />
                </div>
                <div>BENDAHARA</div>
                <div>Ujang Rukmana</div>
                <div>
                  <ul>
                    <li>Kepala Seksi Kredit BTPN Sumedang 2010 sd 2014</li>
                    <li>Kepala Kantor KCP Darmaraja, Sumedang 2014 sd 2015</li>
                    <li>
                      Leader PT. Bakti Mitra Selaras, Bandung 2019 sd 2023
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="about-item human-item">
          <span>JAJARAN MANAGEMENT</span>
          <div className="pengurus">
            <div className="pengurus-item">
              <div className="image-structure">
                <img src="/images/dummy-picture.webp" alt="Dummy Profile" />
              </div>
              <div>DIREKTUR PENGELOLA</div>
              <div>Nandang Hermawan</div>
              <div>
                <ul>
                  <li>
                    Marketing Cabang Ujungberung Koperasi BaktiPos, Bandung 2011
                    sd 2012 (Chanelling agent CIMB Niaga memasarkan produk
                    pensiun)
                  </li>
                  <li>
                    Marketing Cabang Ujungberung PT. Bhakti Karisma Utama,
                    Bandung 2012 sd 2013 Fronting agent CIMB Niaga memasarkan
                    produk Pensiun
                  </li>
                  <li>
                    Kepala Cabang Soreang PT. Bhakti Karisma Utama, Bandung 2013
                    sd 2015
                  </li>
                  <li>Supervisor, POSTRA, Bandung 2018 sd 2023</li>
                </ul>
              </div>
            </div>
            <div className="pengurus-item">
              <div className="image-structure">
                <img src="/images/dummy-picture.webp" alt="Dummy Profile" />
              </div>
              <div>DIREKTUR OPERASIONAL</div>
              <div>Lodewijk HF Lantang</div>
              <div>
                <ul>
                  <li>
                    Program Profesi Network Administration Bina Nusantara,
                    Jakarta
                  </li>
                  <li>
                    Diploma Tiga Sistem Informasi Universitas Gunadarma, Jakarta
                  </li>
                  <li>
                    Staff IT & Operasional PT. BPR Multi Sembada Dana, Jakarta,
                    Tahun 2007 - 2016
                  </li>
                  <li>
                    Senior Staff IT & Operasional PT. BPR Bina Dana Swadaya,
                    Jakarta, Tahun 2016 - 2019
                  </li>
                  <li>
                    Supervisor IT & Operasional PT. BPR Rifi Maligi, Tanggerang,
                    Tahun 2019 - 2024
                  </li>
                </ul>
              </div>
            </div>
            <div className="pengurus-item">
              <div className="image-structure">
                <img src="/images/dummy-picture.webp" alt="Dummy Profile" />
              </div>
              <div>DIREKTUR BISNIS</div>
              <div>Yuha Margana</div>
              <div>
                <ul></ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
