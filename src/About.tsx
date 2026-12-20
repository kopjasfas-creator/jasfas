import { ArrowRightOutlined } from "@ant-design/icons";
import { Image } from "antd";
import { Helmet } from "react-helmet";
import {
  dataManajemen,
  dataPengelola,
  dataPengurus,
  OrganizationUtil,
} from "./components/utils/OranizationUtils";
import ScrollAnimation from "react-animate-on-scroll";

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
        <title>About | KOPJASFAS</title>
      </Helmet>
      <div className="pageLayout bg-gradient-to-br from-orange-50 to-green-100">
        <section title="Legalitas dan Tentang KOPJASFAS" className="my-22">
          <ScrollAnimation
            animateIn="flipInY"
            animateOut="flipOutY"
            initiallyVisible={true}
          >
            <h1 className="font-bold text-center text-2xl drop-shadow-md my-8 italic">
              About Us
            </h1>
          </ScrollAnimation>
          <article
            title="Legalitas dan Tentang KOPJASFAS"
            className="px-5 py-4 sm:px-32 text-justify"
          >
            <p className="text-sm" style={{ lineHeight: 2 }}>
              <span className="font-bold">
                Koperasi Jasa Fadillah Aqila Sejahtra (KOPJASFAS)
              </span>{" "}
              merupakan Badan Koperasi yang didirikan berdasarkan Hukum Republik
              Indonesia yang berkedudukan di Kabupaten Bandung, akta
              pendiriannya dimuat dalam Akta Notaris Rasjun Abdul Rahman, SH,
              M.Kn. Nomor : 02 tanggal 16 Januari 2015 yang telah disahkan oleh
              Menteri Hukum dan Hak Asasi Manusia Republik Indonesia Nomor
              AHU-182.AH.02.01 Tahun 2013 Tanggal 18 Juni 2013. Saat ini fokus
              bisnis KOPJASFAS adalah menjadi penyedia jasa pemasaran penyaluran
              Pembiayaan Pensiun. KOPJASFAS para personilnya mulai dari jajaran
              Manajemen sampai para pelaksana di lapangan diisi oleh orang-orang
              yang memiliki kompetensi dan pengalaman dalam bisnis pensiun lebih
              dari 10 tahun dan berbagai disiplin ilmu yang di perlukan.
            </p>
            <p style={{ lineHeight: 2 }} className="text-sm mt-4">
              Terkahir kali dilakukan Perubahan Anggaran Dasar (PAD) sesuai
              dengan regulasi Keputusan Kementrian Hukum Republik Indonesia
              No.16 Tahun 2024 tentang pengesahan perubahan anggaran dasar
              koperasi Jasa Fadillah Aqila Sejahtra dengan Nomor
              AHU-0003870.AH.01.38.TAHUN 2024 pada tanggal 24 Desember 2024
              melalui Notaris Dian Indrawaty Gunawan, S.H.
            </p>
            {/* <div className="my-5 flex justify-around gap-5 flex-wrap">
              <ScrollAnimation
                animateIn="bounceInRight"
                animateOut="bounceOutLeft"
              >
                <div className="min-w-[300px] bg-gradient-to-br from-green-400 to-blue-500 p-3 rounded shadow-md text-gray-200">
                  <p className="font-bold">NIK</p>
                  <p>3204100100001</p>
                </div>
              </ScrollAnimation>
              <ScrollAnimation
                animateIn="bounceInRight"
                animateOut="bounceOutLeft"
                delay={100}
              >
                <div className="min-w-[300px] bg-gradient-to-br from-green-400 to-blue-500 p-3 rounded shadow-md text-gray-200">
                  <p className="font-bold">NIB</p>
                  <p>1503240232921</p>
                </div>
              </ScrollAnimation>
              <ScrollAnimation
                animateIn="bounceInRight"
                animateOut="bounceOutLeft"
                delay={200}
              >
                <div className="min-w-[300px] bg-gradient-to-br from-green-400 to-blue-500 p-3 rounded shadow-md text-gray-200">
                  <p className="font-bold">NPWP</p>
                  <p>74.453.085.8-444.000</p>
                </div>
              </ScrollAnimation>
            </div> */}
          </article>
        </section>

        <section
          title="Visi, Misi dan Nilai-nilai KOPJASFAS"
          className="my-32 p-3 text-gray-200 flex flex-col gap-5"
        >
          <div className="flex flex-wrap gap-5">
            <div className="min-w-[350px] sm:flex-1 p-3 bg-gradient-to-br from-blue-400 to-green-500 rounded">
              <ScrollAnimation animateIn="fadeIn">
                <h3 className="font-bold my-2  text-center">Visi</h3>
                <p style={{ lineHeight: 2 }} className="text-sm">
                  Menjadi penyedia layanan kredit pensiunan terdepan yang
                  membantu pensiunan menikmati kehidupan yang lebih baik melalui
                  solusi finansial yang mudah, aman, dan terpercaya.
                </p>
              </ScrollAnimation>
            </div>
            <div className="min-w-[350px] sm:flex-1 p-3 bg-gradient-to-br from-green-400 to-blue-500 rounded">
              <ScrollAnimation animateIn="fadeIn">
                <h3 className="font-bold my-2 text-center">Misi</h3>
                <ul style={{ lineHeight: 2 }} className="text-sm">
                  <li className="flex gap-2">
                    <span>
                      <ArrowRightOutlined />
                    </span>
                    <span>
                      Menyediakan akses mudah dan cepat terhadap layanan kredit
                      bagi para pensiunan.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span>
                      <ArrowRightOutlined />
                    </span>
                    <span>
                      Memberikan solusi finansial yang aman dan nyaman, dengan
                      proses yang cepat dan tepat.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span>
                      <ArrowRightOutlined />
                    </span>
                    <span>
                      Memberikan layanan pelanggan yang ramah dan profesional,
                      serta solusi yang disesuaikan dengan kebutuhan setiap
                      pensiunan.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span>
                      <ArrowRightOutlined />
                    </span>
                    <span>
                      Terus berinovasi dalam menyediakan produk dan layanan yang
                      relevan dan bermanfaat bagi pensiunan.
                    </span>
                  </li>
                </ul>
              </ScrollAnimation>
            </div>
          </div>
          <div className="min-w-[350px] sm:flex-1 p-3 bg-gradient-to-br from-orange-400 to-green-500 rounded">
            <ScrollAnimation animateIn="fadeIn">
              <h3 className="font-bold my-2 text-center">Nilai - nilai</h3>
            </ScrollAnimation>
            <ScrollAnimation animateIn="fadeIn" delay={100}>
              <ul style={{ lineHeight: 2 }} className="text-sm">
                <li className="flex gap-2">
                  <span>
                    <ArrowRightOutlined />
                  </span>
                  <span>
                    Kami beroperasi dengan kejujuran dan etika yang tinggi dalam
                    semua aspek bisnis kami.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span>
                    <ArrowRightOutlined />
                  </span>
                  <span>
                    Kami berkomitmen untuk memberikan layanan terbaik dan solusi
                    yang sesuai dengan kebutuhan pensiunan.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span>
                    <ArrowRightOutlined />
                  </span>
                  <span>
                    Membangun kepercayaan dengan memberikan pelayanan yang
                    transparan dan dapat diandalkan.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span>
                    <ArrowRightOutlined />
                  </span>
                  <span>
                    Memahami dan menghargai kebutuhan serta kekhawatiran para
                    pensiunan, dan memberikan solusi yang mendukung
                    kesejahteraan mereka.
                  </span>
                </li>
              </ul>
            </ScrollAnimation>
          </div>
        </section>
        <section className="my-32 p-3">
          <h3 className="text-center my-5 font-bold text-xl drop-shadow">
            Organization Structure
          </h3>
          <div className="flex justify-center my-10">
            <Image src="/images/organization.png" />
          </div>

          {/* PENGURUS */}
          <section className="my-22" title="Jajarang Pengelola">
            <div className="my-8 font-bold text-xl text-center">
              <h2>Jajarang Pengelola</h2>
            </div>
            <div className=" flex flex-wrap justify-center gap-4">
              {dataPengelola.map((pengelola, i) => (
                <OrganizationUtil data={pengelola} key={i} />
              ))}
            </div>
          </section>

          {/* PENGURUS */}
          <section title="Jajarang Pengurus KOPJASFAS" className="my-22">
            <div className="my-8 font-bold text-xl text-center">
              <h2>Jajaran Pengurus</h2>
            </div>
            <div className=" flex flex-wrap justify-center gap-4">
              {dataPengurus.map((pengurus, i) => (
                <OrganizationUtil data={pengurus} key={i} />
              ))}
            </div>
          </section>

          {/* MANAJEMENT */}
          <section title="Jajarang Manajemen KOPJASFAS" className="my-22">
            <div className="my-8 font-bold text-xl text-center">
              <h2>Jajaran Manajemen</h2>
            </div>
            <div className=" flex flex-wrap justify-center gap-4">
              {dataManajemen.map((manajemen, i) => (
                <OrganizationUtil data={manajemen} key={i} />
              ))}
            </div>
          </section>
        </section>
      </div>
    </div>
  );
}
