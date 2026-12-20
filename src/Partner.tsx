import ScrollAnimation from "react-animate-on-scroll";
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
        <title>Partner | KOPJASFAS</title>
      </Helmet>
      <div className="pageLayout p-3 bg-gradient-to-br from-orange-100 to-green-100 sm:px-32">
        <ScrollAnimation
          animateIn="flipInY"
          animateOut="flipOutY"
          initiallyVisible={true}
        >
          <div className="my-8 mt-22 font-bold text-center text-2xl italic">
            <h1>Our Partnership</h1>
          </div>
        </ScrollAnimation>
        <div className="my-22 text-sm text-justify">
          <p style={{ lineHeight: 2 }}>
            Terima kasih banyak kami ucapkan kepada para mitra kerjasama kami
            yang telah memberikan dukungan selama jalinan kerjasama ini
            terjalin. Dukungan dan bantuan mitra kerja sangat berarti bagi kami
            dalam mewujudkan visi misi dan keinginan kami untuk terus maju dan
            berkembang.
          </p>
          <p className="italic font-bold text-center my-14 opacity-70">
            {
              '"Dengan sinergi yang kuat, mari kita bersama-sama menciptakan nilai tambah dan memberikan manfaat nyata"'
            }
          </p>
        </div>
        <div className="mt-20 flex flex-wrap justify-around gap-5">
          {dataPartner.map((d, i) => (
            <ScrollAnimation key={i} animateIn="bounceInLeft" delay={i * 150}>
              <PartnerUtil data={d} />
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </div>
  );
}
