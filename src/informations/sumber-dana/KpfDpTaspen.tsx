import TemplateSumdan from "./TemplateSumdan";

export default function KpfDpTaspen() {
  return (
    <>
      <TemplateSumdan data={blogDpTaspen} />
    </>
  );
}

export const blogDpTaspen = {
  title: "KPF Bekerjasama Dengan BPR DP Taspen",
  slug: "mitra-kerja-dptaspen",
  image: "/images/kpf_taspen.png",
  excerp:
    "Dengan segenap usaha yang telah kami lakukan, saat ini jalinan kerja sama KPF dengan mitra bertambah lagi. kami berhasil menjalin kerjasama dengan Bank Perkreditan Rakyat (BPR) yang handal dan berpengalaman dalam kredit pensiunan yaitu PT BPR DP Taspen.",
  created_at: new Date().toDateString(),
  updated_at: new Date().toDateString(),
};
