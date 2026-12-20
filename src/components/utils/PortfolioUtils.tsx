import { BankOutlined } from "@ant-design/icons";

export interface IPortfolio {
  metode: string;
  name: string;
  noa: number;
  icon?: string;
  codeName: string;
}

const metodeStyle: Record<string, string> = {
  "Dana Internal": "bg-orange-50 text-orange-700 border-orange-200",
  Channelling: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Fronting: "bg-sky-50 text-sky-700 border-sky-200",
};

export const PortfolioUtils = ({ data }: { data: IPortfolio }) => {
  return (
    <div className="flex flex-col justify-between w-full sm:w-[360px] rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center p-1.5 shrink-0">
            {data.icon ? (
              <img
                src={data.icon}
                alt={data.name}
                className="w-full h-full object-contain"
              />
            ) : (
              <BankOutlined className="text-lg text-emerald-600" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider truncate">
              {data.codeName}
            </p>
            <h4 className="font-bold text-slate-900 text-base leading-snug">
              {data.name}
            </h4>
          </div>
        </div>
        <span
          className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
            metodeStyle[data.metode] || "bg-slate-100 text-slate-700 border-slate-200"
          }`}
        >
          {data.metode}
        </span>
      </div>

      <div className="pt-4 border-t border-slate-100">
        <div className="bg-slate-50 rounded-xl p-3 flex items-center justify-between">
          <p className="text-xs font-medium text-slate-500">Jumlah Debitur</p>
          <p className="text-lg font-extrabold text-slate-900">
            {data.noa}{" "}
            <span className="text-xs font-medium text-slate-500">NOA</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export const dataPortfolio: IPortfolio[] = [
  {
    metode: "Dana Internal",
    name: "KOPJAS Fadillah Aqila Sejahtra",
    noa: 53,
    icon: "/images/logo.png",
    codeName: "KOPJASFAS",
  },
  {
    metode: "Channelling",
    name: "BPR Bina Dana Swadaya",
    noa: 31,
    icon: "/images/bds.webp",
    codeName: "BPR BDS",
  },
  {
    metode: "Channelling",
    name: "BPR Sentral Investasi Prima",
    noa: 138,
    icon: "/images/sip.png",
    codeName: "BPR SIP",
  },
  {
    metode: "Channelling",
    name: "KOPDIT Wahana",
    noa: 16,
    icon: "/images/wahana.png",
    codeName: "KOPDIT",
  },
  {
    metode: "Fronting",
    name: "BPR DP TASPEN",
    noa: 4,
    icon: "/images/dptaspen.png",
    codeName: "DP TASPEN",
  },
  {
    metode: "Channelling",
    name: "BPR Niaga Mandiri",
    noa: 22,
    icon: "/images/bnm.png",
    codeName: "BPR BNM",
  },
  {
    metode: "Channelling",
    name: "BPR Dassa",
    noa: 0,
    icon: "/images/logo_bpr_dassa.png",
    codeName: "BPR DASSA",
  },
  {
    metode: "Channelling",
    name: "BPR Nusantara Bona Pasogit 29",
    noa: 28,
    icon: "/images/logo_bpr_nbp.png",
    codeName: "BPR NBP 29",
  },
  {
    metode: "Channelling",
    name: "BPR Brata Bhakti Sejahtera",
    noa: 0,
    icon: "/images/logo_bpr_bbs.png",
    codeName: "BPR BBS",
  },
  {
    metode: "Channelling",
    name: "BPR Central Artha Rezeki",
    noa: 21,
    icon: "/images/logo_bpr_car.png",
    codeName: "BPR CAR",
  },
  {
    metode: "Channelling",
    name: "BPR Ekadharma",
    noa: 1,
    icon: "/images/EKADHARMA.png",
    codeName: "BPR EKADHARMA",
  },
  {
    metode: "Channelling",
    name: "BPR Surya Arthaguna Abadi",
    noa: 65,
    icon: "/images/logo_bpr_saga.png",
    codeName: "BPR SAA",
  },
  {
    metode: "Channelling",
    name: "Koperasi Multi Artha Utama",
    noa: 7,
    icon: "/images/KOP MAU.png",
    codeName: "KOP MAU",
  },
  {
    metode: "Channelling",
    name: "BPR Hasamitra",
    noa: 135,
    icon: "/images/logo_bpr_hasamitra.png",
    codeName: "BPR HASAMITRA",
  },
  {
    metode: "Channelling",
    name: "BPR Multi Artha Bersama",
    noa: 8,
    icon: "/images/logo_bpr_mab.png",
    codeName: "BPR MAB",
  },
  {
    metode: "Channelling",
    name: "BPR Harta Mulia",
    noa: 0,
    icon: "/images/logo_bpr_hm.png",
    codeName: "BPR HM",
  },
  {
    metode: "Channelling",
    name: "BPR Sinar Terang",
    noa: 0,
    icon: "/images/logo_bpr_sinarterang.png",
    codeName: "BPR SINAR TERANG",
  },
  {
    metode: "Channelling",
    name: "PT BPR Prima Nusantara",
    noa: 0,
    icon: "/images/logo_bpr_pnt.png",
    codeName: "BPR PRIMA NUSANTARA",
  },
  {
    metode: "Channelling",
    name: "BPR Nusantara Bona Pasogit 27",
    noa: 0,
    icon: "/images/logo_bpr_nbp.png",
    codeName: "BPR NBP 27",
  },
  {
    metode: "Channelling",
    name: "BPR Depo Mitra Mandiri",
    noa: 0,
    icon: "/images/logo_bpr_dmm.jpg",
    codeName: "BPR DMM",
  },
  {
    metode: "Channelling",
    name: "Nusantara Bona Pasogit 12",
    noa: 0,
    icon: "/images/logo_bpr_nbp.png",
    codeName: "NBP 12",
  },
  {
    metode: "Channelling",
    name: "BPR Nusantara Bona Pasogit 28",
    noa: 0,
    icon: "/images/logo_bpr_nbp.png",
    codeName: "BPR NBP 28",
  },
];
