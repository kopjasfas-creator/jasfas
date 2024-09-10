import TemplateSumdan from "./TemplateSumdan";

export default function KpfBds() {
  return (
    <>
      <TemplateSumdan data={blogBds} />
    </>
  );
}

export const blogBds = {
  title: "KPF Bekerjasama Dengan BPR Bina Dana Swadaya",
  slug: "mitra-kerja-bds",
  image: "/images/kpf_bds.png",
  excerp:
    "Dengan segenap usaha yang telah kami lakukan, saat ini jalinan kerja sama KPF dengan mitra bertambah lagi. kami berhasil menjalin kerjasama dengan Bank Perkreditan Rakyat (BPR) yang handal dan berpengalaman dalam kredit pensiunan yaitu PT. Bina Dana Swadaya.",
  created_at: new Date().toLocaleDateString(),
  updated_at: new Date().toLocaleDateString(),
};
