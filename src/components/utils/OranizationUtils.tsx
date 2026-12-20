import { CheckCircleOutlined, UserOutlined } from "@ant-design/icons";
import { Image } from "antd";

export interface IOrganization {
  position: string;
  name: string;
  gender: "L" | "P";
  experience: string[];
}

const OrgNode = ({
  data,
  variant = "default",
}: {
  data: IOrganization;
  variant?: "primary" | "secondary" | "default";
}) => {
  const styles = {
    primary:
      "bg-gradient-to-br from-emerald-700 to-teal-800 text-white border-emerald-600 shadow-lg shadow-emerald-900/15",
    secondary:
      "bg-slate-900 text-white border-slate-800 shadow-md",
    default:
      "bg-white text-slate-900 border-slate-200 hover:border-emerald-300 shadow-xs hover:shadow-md",
  };

  const badgeStyles = {
    primary: "bg-white/15 text-emerald-100",
    secondary: "bg-emerald-500/20 text-emerald-300",
    default: "bg-emerald-50 text-emerald-700",
  };

  const avatarStyles = {
    primary: "border-white/30 bg-white/10",
    secondary: "border-emerald-500/30 bg-slate-800",
    default: "border-emerald-100 bg-slate-50",
  };

  return (
    <div
      className={`relative rounded-2xl border p-4 transition-all duration-200 flex items-center gap-3.5 ${styles[variant]}`}
    >
      <div
        className={`w-12 h-12 rounded-xl overflow-hidden border-2 shrink-0 flex items-center justify-center ${avatarStyles[variant]}`}
      >
        <img
          src={
            data.gender === "P"
              ? "/images/user-female.jpg"
              : "/images/user-male.jpg"
          }
          alt={data.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="min-w-0 text-left">
        <span
          className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold mb-1 ${badgeStyles[variant]}`}
        >
          {data.position}
        </span>
        <p className="font-bold text-sm leading-snug truncate">{data.name}</p>
      </div>
    </div>
  );
};

export const OrganizationChart = () => {
  const ketua = dataPengurus[0];
  const pengurusLain = dataPengurus.slice(1);

  return (
    <div className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-10 shadow-sm">
      {/* Level 1: Pengurus */}
      <div className="flex flex-col items-center">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-5">
          <UserOutlined />
          <span>Pengurus Koperasi</span>
        </span>

        {ketua && (
          <div className="w-full max-w-xs">
            <OrgNode data={ketua} variant="primary" />
          </div>
        )}

        {/* Vertical connector */}
        <div className="w-0.5 h-6 bg-slate-300" />

        {/* Horizontal branch for Sekretaris & Bendahara */}
        <div className="relative w-full max-w-2xl">
          <div className="hidden sm:block absolute top-0 left-1/4 right-1/4 h-0.5 bg-slate-300" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 pt-0 sm:pt-6">
            {pengurusLain.map((item) => (
              <div key={item.position} className="relative flex flex-col items-center">
                <div className="hidden sm:block absolute -top-6 w-0.5 h-6 bg-slate-300" />
                <div className="w-full">
                  <OrgNode data={item} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Vertical connector to Manajemen */}
        <div className="w-0.5 h-8 bg-slate-300" />

        {/* Level 2: Jajaran Manajemen */}
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-bold uppercase tracking-wider mb-5">
          <span>Jajaran Manajemen</span>
        </span>

        <div className="relative w-full">
          <div className="hidden lg:block absolute top-0 left-[16.66%] right-[16.66%] h-0.5 bg-slate-300" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:pt-6">
            {dataManajemen.map((item) => (
              <div key={item.position} className="relative">
                <div className="hidden lg:block absolute -top-6 left-1/2 -translate-x-1/2 w-0.5 h-6 bg-slate-300" />
                <OrgNode data={item} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const OrganizationUtil = ({ data }: { data: IOrganization }) => (
  <article
    title={data.position}
    className="flex flex-col w-full sm:w-[360px] rounded-2xl bg-white border border-slate-200/90 p-6 shadow-xs hover:shadow-lg transition-all duration-200"
  >
    <div className="flex flex-col items-center text-center">
      <div className="w-28 h-28 rounded-2xl overflow-hidden border-2 border-emerald-100 shadow-sm mb-4 bg-slate-50">
        <Image
          src={
            data.gender === "P"
              ? "/images/user-female.jpg"
              : "/images/user-male.jpg"
          }
          alt={data.name}
          width={112}
          height={112}
          className="object-cover"
        />
      </div>
      <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold mb-2">
        {data.position}
      </span>
      <h4 className="font-extrabold text-slate-900 text-lg">{data.name}</h4>
    </div>

    {data.experience.length > 0 && (
      <ul className="mt-5 pt-5 border-t border-slate-100 space-y-2.5 text-xs sm:text-sm text-slate-600">
        {data.experience.map((d, i) => (
          <li className="flex items-start gap-2.5" key={i}>
            <CheckCircleOutlined className="text-emerald-600 mt-1 shrink-0" />
            <span className="leading-relaxed">{d}</span>
          </li>
        ))}
      </ul>
    )}
  </article>
);

export const dataPengurus: IOrganization[] = [
  {
    position: "Ketua Koperasi",
    name: "Eva Fajar Nurhasanah",
    gender: "P",
    experience: [
      "Sarjana Managemen IKOPIN, Bandung",
      "Admin PT. Yakijn, Bandung 2021 s/d 2022",
      "Kepala Keuangan Koperasi Sidang Makmur, Bandung 2022 s/d 2023",
    ],
  },
  {
    position: "Sekretaris Koperasi",
    name: "Faldi Rafsanjani",
    gender: "L",
    experience: [
      "Diploma Tiga Politeknik Kridatama, Bandung",
      "Admin PT. BKU, Bandung 2011 s/d 2016",
      "Kepala Agen Pos, Bandung 2017 s/d 2023",
    ],
  },
  {
    position: "Bendahara Koperasi",
    name: "U Rukmana",
    gender: "L",
    experience: [
      "Kepala Seksi Kredit BTPN Sumedang 2010 s/d 2014",
      "Kepala Kantor KCP Darmaraja, Sumedang 2014 s/d 2015",
      "Leader PT. Bakti Mitra Selaras, Bandung 2019 s/d 2023",
    ],
  },
];

export const dataPengelola: IOrganization[] = [
  {
    position: "Kepala Pengelola",
    name: "Nandang Hermawan",
    gender: "L",
    experience: [
      "Marketing Cabang Ujungberung Koperasi BaktiPos, Bandung 2011 s/d 2012",
      "Marketing Cabang Ujungberung PT. Bhakti Karisma Utama, Bandung 2012 s/d 2013",
      "Kepala Cabang Soreang PT. Bhakti Karisma Utama, Bandung 2013 s/d 2015",
      "Supervisor, POSTRA, Bandung 2018 s/d 2023",
    ],
  },
];

export const dataManajemen: IOrganization[] = [
  {
    position: "Kepala Operasional",
    name: "Adhi Sofyar Pramudya",
    gender: "L",
    experience: [
      "Staff Deposito BANK Internasional Indonesia (BBI), Jakarta 1993 s/d 2001",
      "Staff Operasional Maybank Indonesia KCI, Bandung 2001 s/d 2008",
      "Supervisor Operasional Maybank Indonesia KCI, Bandung 2008 s/d 2011",
      "Manager Operasional Maybank Indonesia Cabang Sumedang 2011 s/d 2016",
    ],
  },
  {
    position: "Kepala Bisnis",
    name: "R. Yuha Margana",
    gender: "L",
    experience: [
      "Branch Manager BTPN Kalijati 2015 s/d 2017",
      "Team Leader Bidang Pensiunan Bank Mandiri Syariah 2017 s/d 2019",
      "KSP Palomak Artha Mas Purwakarta 2019 s/d 2022",
      "Team Leader Fronting PT. Purnabakti Area Purwakarta dan Karawang 2022 s/d 2024",
    ],
  },
  {
    position: "Kepala IT",
    name: "Syihabudin Tsani",
    gender: "L",
    experience: [
      "Kepala IT AMH Cell, Bandung 2021 s/d 2023",
      "Staff IT PT. Lentera Bimbingan Skripsi, Bandung 2023 s/d 2024",
      "IT Koperasi Pemasaran Fadillah, Bandung 2024 s/d 2025",
    ],
  },
  {
    position: "Kepala Keuangan",
    name: "Arifatul Rufaidhah",
    gender: "P",
    experience: [],
  },
  {
    position: "Kepala Dokumen",
    name: "Putri Novi Intani",
    gender: "P",
    experience: [],
  },
  {
    position: "Kepala Analisa Kredit",
    name: "Muhammad Fadillah",
    gender: "L",
    experience: [],
  },
];
