import {
  ClockCircleOutlined,
  GlobalOutlined,
  MailOutlined,
  PhoneOutlined,
  WhatsAppOutlined,
} from "@ant-design/icons";
import ScrollAnimation from "react-animate-on-scroll";
import { Helmet } from "react-helmet";

export default function Contact() {
  return (
    <div>
      <Helmet>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta
          name="keywords"
          content="kontak kopjasfas, kontak, contact kopjasfas, whastapp kopjasfas, email kopjas fas, email kopjasfas, kontak kpf, kontak koperasi kpf, kontak koperasi pemasaran fadillah, kontak koperasi jasa fadillah aqila sejahtra, alamat kopjas fas"
        />
        <link rel="canonical" href="https://kpfi.co.id/contact" />
        <meta property="og:title" content="Contact KOPJASFAS" />
        <meta property="og:url" content="https://kpfi.co.id/contact" />
        <meta
          property="og:image"
          content="https://kpfi.co.id/images/logo.png"
        />
        <meta property="og:site_name" content="Contact KOPJASFAS" />
        <meta
          name="description"
          content="Ingin mengetahui informasi tentang KOPJASFAS lebih lanjut? atau ingin secara langsung menghubungi KOPJASFAS?. Kami memiliki beberapa media sosial yang dijadikan sebagai media penyedia informasi bagi anda yang ingin mengenal KOPJASFAS lebih lanjut"
        />
        <title>Contact | KOPJASFAS</title>
      </Helmet>
      <div className="pageLayout p-3 bg-gradient-to-br from-orange-100 to-green-100 sm:px-32">
        <ScrollAnimation
          animateIn="flipInY"
          animateOut="flipOutY"
          initiallyVisible={true}
        >
          <div className="my-8 mt-22 font-bold text-center text-2xl italic">
            <h1>Contacts</h1>
          </div>
        </ScrollAnimation>
        <section className="flex gap-2 bg-gradient-to-br from-green-400 to-blue-500 p-2 flex-wrap-reverse">
          <div className="flex-1 sm:p-4 text-gray-100">
            <div className="font-bold text-xl">KOPJASFAS</div>
            <div className="my-5 text-sm flex flex-col gap-3">
              <a
                className="flex gap-3"
                href={`https://wa.me/62881022157439?text=Hallo saya ingin mengajukan pertanyaan.`}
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
    </div>
  );
}
