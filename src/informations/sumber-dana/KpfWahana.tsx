import TemplateSumdan from "./TemplateSumdan";

export default function KpfWahana() {
  return (
    <>
      <TemplateSumdan data={blogWahana} />
    </>
  );
}

export const blogWahana = {
  title: "KPF Bekerjasama Dengan Koperasi Wahana Mulia",
  slug: "mitra-kerja-kopdit",
  image: "/images/kpf_kopdit.png",
  excerp:
    "Dengan segenap usaha yang telah kami lakukan, saat ini jalinan kerja sama KPF dengan mitra bertambah lagi. kami berhasil menjalin kerjasama dengan Badan Koperasi yang handal dan berpengalaman dalam kredit pensiunan yaitu Koperasi Wahana Mulia.",
  created_at: new Date().toDateString(),
  updated_at: new Date().toDateString(),
};
