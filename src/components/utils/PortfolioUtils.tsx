export interface IPortfolio {
  metode: string;
  name: string;
  os: string;
  noa: number;
  icon: string;
  osNumber: number;
  codeName: string;
}

export const PortfolioUtils = ({ data }: { data: IPortfolio }) => {
  return (
    <div className="bg-gradient-to-br from-orange-400 to-blue-500 p-5 font-bold rounded shadow-xl text-center text-slate-200 w-[350px] sm:w-[400px] text-wrap">
      <p className="opacity-50 text-sm">({data.metode})</p>
      <p className="text-xl mb-5">{data.name}</p>
      <p className="mb-2">
        {data.noa} <span className="opacity-50">Debitur</span>
      </p>
      <p>
        <span className="opacity-50">Rp </span>
        {data.os}
      </p>
    </div>
  );
};

export const dataPortfolio: IPortfolio[] = [
  {
    metode: "Dana Internal",
    name: "KOPJAS Fadillah Aqila Sejahtra",
    noa: 53,
    os: "706.350.000",
    icon: "/images/logo.png",
    osNumber: 706350000,
    codeName: "KOPJASFAS",
  },
  {
    metode: "Channelling",
    name: "BPR Bina Dana Swadaya",
    noa: 31,
    os: "2.169.700.000",
    icon: "/images/bds.webp",
    osNumber: 2169700000,
    codeName: "BPR BDS",
  },
  {
    metode: "Channelling",
    name: "BPR Sentral Investasi Prima",
    noa: 121,
    os: "5.691.650.000",
    icon: "/images/sip.png",
    osNumber: 5691650000,
    codeName: "BPR SIP",
  },
  {
    metode: "Channelling",
    name: "KOPDIT Wahana",
    noa: 16,
    os: "109.730.000",
    icon: "/images/wahana.png",
    osNumber: 109730000,
    codeName: "KOPDIT",
  },
  {
    metode: "Fronting",
    name: "BPR DP TASPEN",
    noa: 4,
    os: "224.000.000",
    icon: "/images/dptaspen.png",
    osNumber: 224000000,
    codeName: "DP TASPEN",
  },
  {
    metode: "Channelling",
    name: "BPR Niaga Mandiri",
    noa: 22,
    os: "1.868.600.000",
    icon: "/images/bnm.png",
    osNumber: 1868600000,
    codeName: "BPR BNM",
  },
  {
    metode: "Channelling",
    name: "BPR Dassa",
    noa: 0,
    os: "0",
    icon: "/images/logo_bpr_dassa.png",
    osNumber: 0,
    codeName: "BPR DASSA",
  },
  {
    metode: "Channelling",
    name: "BPR Nusantara Bona Pasdogit 29",
    noa: 0,
    os: "0",
    icon: "/images/logo_bpr_nbp.png",
    osNumber: 0,
    codeName: "BPR NBP 29",
  },
  {
    metode: "Channelling",
    name: "BPR Brata Bhakti Sejahtera",
    noa: 0,
    os: "0",
    icon: "/images/logo_bpr_bbs.png",
    osNumber: 0,
    codeName: "BPR BBS",
  },
];
