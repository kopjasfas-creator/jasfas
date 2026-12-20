import {
  ClockCircleOutlined,
  DoubleRightOutlined,
  GlobalOutlined,
  MailOutlined,
  PhoneOutlined,
  WhatsAppOutlined,
} from "@ant-design/icons";
import { Image } from "antd";
import ScrollAnimation from "react-animate-on-scroll";
import { dataProduct, ProductUtils } from "./components/utils/ProdutcsUtils";
import {
  dataPortfolio,
  PortfolioUtils,
} from "./components/utils/PortfolioUtils";
import { useState } from "react";
import ReactApexChart from "react-apexcharts";

export default function Homepage() {
  const [state] = useState({
    series: dataPortfolio.map((d) => d.osNumber),
    options: {
      chart: {
        width: 500,
        type: "donut",
      },
      labels: dataPortfolio.map((d) => d.codeName),
      plotOptions: {
        pie: {
          startAngle: -90,
          endAngle: 270,
        },
      },
      dataLabels: {
        enabled: true,
        formatter: function (val: number) {
          return val.toFixed(2) + "%";
        },
        style: {
          fontSize: "10px",
        },
      },
      fill: {
        type: "gradient",
      },
      legend: {
        show: true,
        position: "bottom",
        horizontalAlign: "center",
      },
      title: {
        text: "",
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 500,
            },
            legend: {
              position: "bottom",
            },
          },
        },
      ],
    },
  });
  return (
    <div className="pageLayout">
      <section
        title="Nama Perusahaan"
        className="flex gap-2 py-[100px] sm:py-[180px] flex-wrap-reverse"
        id="header-brand"
      >
        <div className="w-[100vw] sm:flex-1 font-bold text-2xl text-center text-gray-100 flex flex-col gap-3">
          <ScrollAnimation animateIn="flipInY" initiallyVisible={true}>
            <h1 className="flex flex-col gap-1">
              <span>KOPERASI JASA</span>
              <span>FADILLAH AQILA SEJAHTRA</span>
            </h1>
            <h2>(KOPJASFAS)</h2>
          </ScrollAnimation>
        </div>
        <div className="w-[100vw] sm:flex-1 flex justify-center animate-bounce">
          <Image src="/images/logo.png" alt="Image Logo" />
        </div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          className="absolute top-105 sm:top-70"
        >
          <path
            fill="#f3f4f5"
            fill-opacity="1"
            d="M0,96L40,90.7C80,85,160,75,240,112C320,149,400,235,480,229.3C560,224,640,128,720,112C800,96,880,160,960,192C1040,224,1120,224,1200,192C1280,160,1360,96,1400,64L1440,32L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"
          ></path>
        </svg>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          className="absolute top-108 sm:top-65 opacity-[70%]"
        >
          <path
            fill="#f3f4f5"
            fill-opacity="1"
            d="M0,96L40,90.7C80,85,160,75,240,112C320,149,400,235,480,229.3C560,224,640,128,720,112C800,96,880,160,960,192C1040,224,1120,224,1200,192C1280,160,1360,96,1400,64L1440,32L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"
          ></path>
        </svg>
      </section>
      <section
        className="py-8 px-5 sm:px-32 text-justify text-gray-100 mx-auto p-4 bg-gradient-to-br from-orange-400 to-green-500 text-sm"
        style={{ lineHeight: 2 }}
        title="Tentang KOPJASFAS secara singkat"
      >
        <ScrollAnimation animateIn="fade-in">
          <div className="w-[100%] sm:w-[50%] mx-auto border my-13 rounded-md overflow-hidden">
            <iframe
              width="100%"
              height="310"
              src="https://www.youtube.com/embed/zNvVgTNeDbM?si=yRyD7YMyVp9WHtTv?autoplay=1"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        </ScrollAnimation>
        <ScrollAnimation animateIn="bounceInRight" animateOut="bounceOutLeft">
          <p>
            <span className="font-bold">
              Koperasi Jasa Fadillah Aqila Sejahtra (KOPJASFAS)
            </span>{" "}
            merupakan Badan Koperasi yang didirikan berdasarkan Hukum Republik
            Indonesia yang berkedudukan di Perum Pondok Permai Lestari Kelurahan
            Panenjoan Kecamatan Cicalengka Kabupaten Bandung, akta pendiriannya
            dimuat dalam Akta Notaris Rasjun Abdul Rahman, SH, M.Kn. Nomor : 02
            tanggal 16 Januari 2015 yang telah disahkan oleh Menteri Hukum dan
            Hak Asasi Manusia Republik Indonesia Nomor AHU-182.AH.02.01 Tahun
            2013 Tanggal 18 Juni 2013. Saat ini fokus bisnis KOPJASFAS adalah
            menjadi penyedia jasa pemasaran penyaluran Pembiayaan Pensiun dengan
            para personilnya mulai dari jajaran Manajemen sampai para pelaksana
            di lapangan diisi oleh orang-orang yang memiliki kompetensi dan
            pengalaman dalam bisnis pensiun lebih dari 10 tahun dan berbagai
            disiplin ilmu yang di perlukan.
          </p>
        </ScrollAnimation>
      </section>
      <section
        title="Status KOPJASFAS saat ini"
        className="my-32 p-4 flex flex-col sm:flex-row text-gray-100 font-bold gap-3 justify-center items-center"
      >
        <ScrollAnimation animateIn="fadeIn" animateOut="fadeOut">
          <div className="flex flex-col items-center gap-2 bg-gradient-to-br from-green-400 to-blue-500 py-5 px-5 w-[95vw] sm:w-[350px] rounded shadow">
            <p className="opacity-70 flex gap-1 item-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-6"
              >
                <path
                  fill-rule="evenodd"
                  d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-2.625 6c-.54 0-.828.419-.936.634a1.96 1.96 0 0 0-.189.866c0 .298.059.605.189.866.108.215.395.634.936.634.54 0 .828-.419.936-.634.13-.26.189-.568.189-.866 0-.298-.059-.605-.189-.866-.108-.215-.395-.634-.936-.634Zm4.314.634c.108-.215.395-.634.936-.634.54 0 .828.419.936.634.13.26.189.568.189.866 0 .298-.059.605-.189.866-.108.215-.395.634-.936.634-.54 0-.828-.419-.936-.634a1.96 1.96 0 0 1-.189-.866c0-.298.059-.605.189-.866Zm2.023 6.828a.75.75 0 1 0-1.06-1.06 3.75 3.75 0 0 1-5.304 0 .75.75 0 0 0-1.06 1.06 5.25 5.25 0 0 0 7.424 0Z"
                  clip-rule="evenodd"
                />
              </svg>
              CUSTOMER
            </p>
            <p className="text-2xl">1000+</p>
          </div>
        </ScrollAnimation>
        <ScrollAnimation animateIn="fadeIn" animateOut="fadeOut">
          <div className="flex flex-col items-center gap-2 bg-gradient-to-br from-green-400 to-blue-500 py-5 px-5 w-[95vw] sm:w-[350px] rounded shadow">
            <p className="opacity-70 flex gap-1 item-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-6"
              >
                <path
                  fill-rule="evenodd"
                  d="M7.502 6h7.128A3.375 3.375 0 0 1 18 9.375v9.375a3 3 0 0 0 3-3V6.108c0-1.505-1.125-2.811-2.664-2.94a48.972 48.972 0 0 0-.673-.05A3 3 0 0 0 15 1.5h-1.5a3 3 0 0 0-2.663 1.618c-.225.015-.45.032-.673.05C8.662 3.295 7.554 4.542 7.502 6ZM13.5 3A1.5 1.5 0 0 0 12 4.5h4.5A1.5 1.5 0 0 0 15 3h-1.5Z"
                  clip-rule="evenodd"
                />
                <path
                  fill-rule="evenodd"
                  d="M3 9.375C3 8.339 3.84 7.5 4.875 7.5h9.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-9.75A1.875 1.875 0 0 1 3 20.625V9.375Zm9.586 4.594a.75.75 0 0 0-1.172-.938l-2.476 3.096-.908-.907a.75.75 0 0 0-1.06 1.06l1.5 1.5a.75.75 0 0 0 1.116-.062l3-3.75Z"
                  clip-rule="evenodd"
                />
              </svg>
              PARTNERSHIP
            </p>
            <p className="text-2xl">5</p>
          </div>
        </ScrollAnimation>
        <ScrollAnimation animateIn="fadeIn" animateOut="fadeOut">
          <div className="flex flex-col items-center gap-2 bg-gradient-to-br from-green-400 to-blue-500 py-5 px-5 w-[95vw] sm:w-[350px] rounded shadow">
            <p className="opacity-70 flex gap-1 item-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-6"
              >
                <path
                  fill-rule="evenodd"
                  d="M10.5 3.798v5.02a3 3 0 0 1-.879 2.121l-2.377 2.377a9.845 9.845 0 0 1 5.091 1.013 8.315 8.315 0 0 0 5.713.636l.285-.071-3.954-3.955a3 3 0 0 1-.879-2.121v-5.02a23.614 23.614 0 0 0-3 0Zm4.5.138a.75.75 0 0 0 .093-1.495A24.837 24.837 0 0 0 12 2.25a25.048 25.048 0 0 0-3.093.191A.75.75 0 0 0 9 3.936v4.882a1.5 1.5 0 0 1-.44 1.06l-6.293 6.294c-1.62 1.621-.903 4.475 1.471 4.88 2.686.46 5.447.698 8.262.698 2.816 0 5.576-.239 8.262-.697 2.373-.406 3.092-3.26 1.47-4.881L15.44 9.879A1.5 1.5 0 0 1 15 8.818V3.936Z"
                  clip-rule="evenodd"
                />
              </svg>
              EXPERIENCE
            </p>
            <p className="text-2xl">10+</p>
          </div>
        </ScrollAnimation>
      </section>
      <section title="Visi Misi KOPJASFAS" className="my-32">
        <div className="flex justify-center rounded">
          <Image src="/images/visimisi.jpeg" />
        </div>
        <div className="flex flex-col sm:flex-row gap-5 bg-gradient-to-br from-orange-400 to-green-500 p-4 text-gray-100">
          <ScrollAnimation animateIn="bounceInRight" animateOut="bounceOutLeft">
            <div className="flex-1 p-2">
              <p className="font-bold text-center text-xl">VISI</p>
              <div
                className="my-3 text-sm text-justify"
                style={{ lineHeight: 2 }}
              >
                <p>
                  Menjadi penyedia layanan kredit pensiunan terdepan yang
                  membantu pensiunan menikmati kehidupan yang lebih baik melalui
                  solusi finansial yang mudah, aman, dan terpercaya.
                </p>
              </div>
            </div>
          </ScrollAnimation>
          <ScrollAnimation
            animateIn="bounceInRight"
            animateOut="bounceOutLeft"
            delay={200}
          >
            <div className="flex-1 p-2">
              <p className="font-bold text-center text-xl">MISI</p>
              <div
                className="my-3 text-sm text-justify"
                style={{ lineHeight: 2 }}
              >
                <ul>
                  <li className="flex gap-5">
                    <DoubleRightOutlined />
                    <span>
                      Menyediakan akses mudah dan cepat terhadap layanan kredit
                      bagi para pensiunan.
                    </span>
                  </li>
                  <li className="flex gap-5">
                    <DoubleRightOutlined />
                    <span>
                      Memberikan solusi finansial yang aman dan nyaman.
                    </span>
                  </li>
                  <li className="flex gap-5">
                    <DoubleRightOutlined />
                    <span>
                      Memberikan layanan pelanggan yang ramah dan profesional,
                      serta solusi yang disesuaikan dengan kebutuhan setiap
                      pensiunan.
                    </span>
                  </li>
                  <li className="flex gap-5">
                    <DoubleRightOutlined />
                    <span>
                      Terus berinovasi dalam menyediakan produk dan layanan yang
                      relevan dan bermanfaat bagi pensiunan.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>
      <section
        title="Keunggulan KOPJASFAS"
        className="my-32 flex flex-col sm:flex-row gap-3"
      >
        <div className="flex-1 flex justify-center">
          <Image src="/images/keunggulan.png" />
        </div>
        <div className="flex-1 bg-gradient-to-br from-green-400 to-blue-500 p-3 rounded shadow flex flex-col gap-2 sm:flex-row flex-wrap">
          <ScrollAnimation animateIn="fadeIn" animateOut="fadeOut">
            <div className="w-full sm:w-[320px] flex gap-3 border-2 rounded p-2 border-red-500 shadow-2xl">
              <div className="w-10  h-10 border-2 rounded-full flex justify-center items-center text-red-500">
                <DoubleRightOutlined />
              </div>
              <div>
                <p className="text-sm font-bold underline">
                  Sistem Informasi Pensiunan
                </p>
                <p className="text-xs text-gray-800">
                  Kami menggunakan sistem informasi pensiunan sehingga mudah
                  untuk melakukan pemrosesan data, termasuk input, output dan
                  monitoring data.
                </p>
              </div>
            </div>
          </ScrollAnimation>
          <ScrollAnimation animateIn="fadeIn" animateOut="fadeOut" delay={100}>
            <div className="w-full sm:w-[320px] flex gap-3 border-2 rounded p-2  border-red-500 shadow-2xl">
              <div className="w-10  h-10 border-2 rounded-full flex justify-center items-center text-red-500">
                <DoubleRightOutlined />
              </div>
              <div>
                <p className="text-sm font-bold underline">Pelayanan Optimal</p>
                <p className="text-xs text-gray-800">
                  Kami membuka beberapa area pelayanan meliputi Jawa Barat, Jawa
                  Tengah, Jawa Timur dan Jabodetabek agar memudahkan proses
                  pelayanan.
                </p>
              </div>
            </div>
          </ScrollAnimation>
          <ScrollAnimation animateIn="fadeIn" animateOut="fadeOut" delay={200}>
            <div className="w-full sm:w-[320px] flex gap-3 border-2 rounded p-2  border-red-500 shadow-2xl">
              <div className="w-10  h-10 border-2 rounded-full flex justify-center items-center text-red-500">
                <DoubleRightOutlined />
              </div>
              <div>
                <p className="text-sm font-bold">Keamanan</p>
                <p className="text-xs text-gray-800">
                  Kami selalu mengutamakan keamanan data para nasabah dengan
                  menerapkan Authentication dan Authorization di sistem.
                </p>
              </div>
            </div>
          </ScrollAnimation>
          <ScrollAnimation animateIn="fadeIn" animateOut="fadeOut" delay={300}>
            <div className="w-full sm:w-[320px] flex gap-3 border-2 rounded p-2  border-red-500 shadow-2xl">
              <div className="w-10  h-10 border-2 rounded-full flex justify-center items-center text-red-500">
                <DoubleRightOutlined />
              </div>
              <div>
                <p className="text-sm font-bold">SDM Handal</p>
                <p className="text-xs text-gray-800">
                  Tim kami didukungan dengan SDM yang handal dan berpengalaman
                  dalam pembiayaan pensiunan lebih dari 10 tahun.
                </p>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>
      <section className="my-32">
        <ScrollAnimation
          animateIn="flipInY"
          animateOut="flipOutY"
          initiallyVisible={true}
        >
          <h3 className="text-center drop-shadow font-bold text-2xl">
            Products
          </h3>
        </ScrollAnimation>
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
      </section>

      <section className="my-32">
        <ScrollAnimation
          animateIn="flipInY"
          animateOut="flipOutY"
          initiallyVisible={true}
        >
          <h3 className="text-center drop-shadow font-bold text-2xl">
            Portfolio
          </h3>
        </ScrollAnimation>
        <div className="flex justify-center">
          <div id="chart">
            <ReactApexChart
              options={state.options as any}
              series={state.series}
              type="donut"
              width={500}
            />
          </div>
        </div>
        <div className="my-8 flex justify-center flex-wrap gap-5">
          {dataPortfolio.map((d, i) => (
            <ScrollAnimation
              animateIn="fadeIn"
              animateOut="fadeOut"
              delay={i * 100}
            >
              <PortfolioUtils data={d} />
            </ScrollAnimation>
          ))}
        </div>
      </section>

      <section className="flex gap-2 bg-gradient-to-br from-green-400 to-blue-500 p-2 flex-wrap-reverse">
        <div className="flex-1 sm:p-4 text-gray-100">
          <div className="font-bold text-xl">KOPJASFAS</div>
          <div className="my-5 text-sm flex flex-col gap-3">
            <a
              className="flex gap-3"
              href="https://wa.me/62881022157439?text=Hallo saya memiliki pertanyaan untuk diajukan."
              target="_blank"
            >
              <span>
                <WhatsAppOutlined />
              </span>
              <span>0881 - 0221 - 57439</span>
            </a>
            <a className="flex gap-3" href="tel:02263175461" target="_blank">
              <span>
                <PhoneOutlined />
              </span>
              <span>(022) - 6317 - 5461</span>
            </a>
            <a
              className="flex gap-3"
              href="mailto:kopjasfas@kpfi.co.id"
              target="_blank"
            >
              <span>
                <MailOutlined />
              </span>
              <span>kopjasfas@kpfi.co.id</span>
            </a>
            <a className="flex gap-3" href="/" target="_blank">
              <span>
                <GlobalOutlined />
              </span>
              <span>www.kpfi.co.id</span>
            </a>
            <div className="flex gap-3">
              <span>
                <ClockCircleOutlined />
              </span>
              <span>Senin - Jum'at, 08:00 - 17:00</span>
            </div>
          </div>
        </div>
        <div className="flex-1 min-w-[300px] min-h-[300px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3357.244159001333!2d107.66571237074423!3d-6.935957552540499!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68c2a80b351c59%3A0xdc3a3a307f39ab3c!2sJl.%20Gading%20Bar.%20II%2018%2C%20Cisaranten%20Endah%2C%20Kec.%20Arcamanik%2C%20Kota%20Bandung%2C%20Jawa%20Barat%2040292!5e1!3m2!1sid!2sid!4v1740470117250!5m2!1sid!2sid"
            width="100%"
            height="100%"
            style={{ border: 0, borderRadius: 10 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </div>
  );
}
