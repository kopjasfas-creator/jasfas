import {
  ClockCircleOutlined,
  CustomerServiceOutlined,
  EnvironmentOutlined,
  GlobalOutlined,
  MailOutlined,
  PhoneOutlined,
  WhatsAppOutlined,
} from "@ant-design/icons";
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
        <title>Kontak | KOPJASFAS</title>
      </Helmet>

      <div className="pageLayout">
        <section className="bg-gradient-to-br from-emerald-900 via-slate-900 to-emerald-950 text-white py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-emerald-200 mb-4">
              <CustomerServiceOutlined />
              <span>Layanan Informasi &amp; Konsultasi</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Hubungi Kami
            </h1>
            <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              Kunjungi kantor operasional kami atau hubungi tim layanan pelanggan
              KOPJASFAS untuk informasi produk dan pengajuan pembiayaan pensiun.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 mb-2">
                  KOPJASFAS
                </h2>
                <p className="text-sm text-slate-500 mb-8">
                  Koperasi Jasa Fadillah Aqila Sejahtra
                </p>

                <div className="space-y-5 text-sm">
                  <a
                    className="flex items-center gap-4 text-slate-700 hover:text-emerald-700 transition-colors"
                    href="https://wa.me/62881022157439?text=Hallo%20saya%20ingin%20mengajukan%20pertanyaan."
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 text-lg">
                      <WhatsAppOutlined />
                    </span>
                    <div>
                      <p className="text-xs text-slate-400">WhatsApp</p>
                      <p className="font-semibold">0896-1963-8946</p>
                    </div>
                  </a>

                  <a
                    className="flex items-center gap-4 text-slate-700 hover:text-emerald-700 transition-colors"
                    href="tel:02263175461"
                  >
                    <span className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 text-lg">
                      <PhoneOutlined />
                    </span>
                    <div>
                      <p className="text-xs text-slate-400">Telepon Kantor</p>
                      <p className="font-semibold">(022) - 6317 - 5461</p>
                    </div>
                  </a>

                  <a
                    className="flex items-center gap-4 text-slate-700 hover:text-emerald-700 transition-colors"
                    href="mailto:kopjasfas@kpfi.co.id"
                  >
                    <span className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0 text-lg">
                      <MailOutlined />
                    </span>
                    <div>
                      <p className="text-xs text-slate-400">Email</p>
                      <p className="font-semibold">kopjasfas@kpfi.co.id</p>
                    </div>
                  </a>

                  <a
                    className="flex items-center gap-4 text-slate-700 hover:text-emerald-700 transition-colors"
                    href="/"
                  >
                    <span className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 text-lg">
                      <GlobalOutlined />
                    </span>
                    <div>
                      <p className="text-xs text-slate-400">Website</p>
                      <p className="font-semibold">www.kpfi.co.id</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 text-slate-700">
                    <span className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0 text-lg">
                      <EnvironmentOutlined />
                    </span>
                    <div>
                      <p className="text-xs text-slate-400">Alamat Kantor</p>
                      <p className="font-semibold leading-relaxed">
                       Komplek Gading Regency Blok B1 No. 13, RT 08 RW 11, Kel. Cisaranten Endah, Kec. Arcamanik, Kota Bandung, Jawa Barat 40293
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-slate-700">
                    <span className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0 text-lg">
                      <ClockCircleOutlined />
                    </span>
                    <div>
                      <p className="text-xs text-slate-400">Jam Operasional</p>
                      <p className="font-semibold">
                        Senin - Jum&apos;at, 08:00 - 17:00 WIB
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 min-h-[380px] rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-white">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d848.8031739144246!2d107.67130992927859!3d-6.936670541585336!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68c3005ef4272f%3A0xcec644e440109123!2sKOPJAS%20FAS!5e0!3m2!1sid!2sid!4v1797782497054!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "380px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Peta Lokasi Kantor KOPJASFAS"
              ></iframe>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
