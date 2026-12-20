import { BankOutlined } from "@ant-design/icons";
import { Helmet } from "react-helmet";
import { dataPartner, PartnerUtil } from "./components/utils/PartnerUtils";

export default function Partner() {
  return (
    <div>
      <Helmet>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta
          name="keywords"
          content="mitra kpf, sumber dana kpf, mitra kpfi, produk kpfi, mitra kerja, kpf bds, kpf sip, bpr bds, bpr sip, kpf taspen, dp taspen, kerja sama kpf, kerja sama bds, mitra bpr, mitra bpr bina dana swadaya, mitra bpr sentral investasi prima, partner kopjasfas, mitra kopjasfas, mitra kerja kopjasfas, bpr sip, bpr bds, bpr dp taspen, kopdit, kopdit wahana, kopjas fas"
        />
        <link rel="canonical" href="https://kpfi.co.id/partner" />
        <meta property="og:title" content="Partner KOPJASFAS" />
        <meta property="og:url" content="https://kpfi.co.id/partner" />
        <meta
          property="og:image"
          content="https://kpfi.co.id/images/logo.png"
        />
        <meta property="og:site_name" content="Partner KOPJASFAS" />
        <meta
          name="description"
          content="KOPJASFAS memiliki mitra kerja atau partner yang berpengalaman di bidang pembiayaan Pensiun, sehingga setiap proses pengajuan dapat berjalan dengan baik dan cepat. BPR BDS, BPR SIP, BPR DP TASPEN dan KOPDIT Wahana menjadi bagian dari kami yang berjuang bersama dalam menyalurkan pembiayaan kepada para pensiunan. jadikan hari tua mu sejahtera!"
        />
        <title>Mitra Kerjasama | KOPJASFAS</title>
      </Helmet>

      <div className="pageLayout">
        <section className="bg-gradient-to-br from-emerald-900 via-slate-900 to-emerald-950 text-white py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-emerald-200 mb-4">
              <BankOutlined />
              <span>Sinergi Perbankan &amp; Lembaga Keuangan</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Mitra Kerjasama Kami
            </h1>
            <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              &ldquo;Dengan sinergi yang kuat, mari kita bersama-sama menciptakan
              nilai tambah dan memberikan manfaat nyata.&rdquo;
            </p>
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6">
          <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs text-slate-600 text-sm sm:text-base leading-relaxed text-justify">
            Terima kasih banyak kami ucapkan kepada para mitra kerjasama kami yang
            telah memberikan dukungan selama jalinan kerjasama ini terjalin.
            Dukungan dan bantuan mitra kerja sangat berarti bagi kami dalam
            mewujudkan visi misi dan keinginan kami untuk terus maju 
            berkembang.
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
          <div className="flex flex-wrap justify-center gap-6">
            {dataPartner.map((d) => (
              <PartnerUtil key={d.name} data={d} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
