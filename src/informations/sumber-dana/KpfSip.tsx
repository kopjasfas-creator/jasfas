import TemplateSumdan from "./TemplateSumdan";

export default function KpfSip() {
  return (
    <>
      <TemplateSumdan data={blogSip} />
    </>
  );
}

export const blogSip = {
  title: "KPF Bekerjasama Dengan BPR Sentral Investasi Prima",
  slug: "mitra-kerja-sip",
  image: "/images/kpf_sip.png",
  excerp:
    "Dengan segenap usaha yang telah kami lakukan, saat ini jalinan kerja sama KPF dengan mitra bertambah lagi. kami berhasil menjalin kerjasama dengan Bank Perkreditan Rakyat (BPR) yang handal dan berpengalaman dalam kredit pensiunan yaitu PT. BPR Sentral Investasi Prisma.",
  created_at: new Date().toDateString(),
  updated_at: new Date().toDateString(),
};
