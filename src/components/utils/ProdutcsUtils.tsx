import {
  CalendarOutlined,
  CheckCircleOutlined,
  UserOutlined,
  WalletOutlined,
  WhatsAppOutlined,
} from "@ant-design/icons";

export interface IProduct {
  name: string;
  age: string;
  plafond: string;
  tenor: string;
}

const tierStyles: Record<string, { badge: string; accent: string }> = {
  Gold: {
    badge: "bg-amber-100 text-amber-800 border-amber-200",
    accent: "from-amber-500 to-orange-500",
  },
  Platinum: {
    badge: "bg-emerald-100 text-emerald-800 border-emerald-200",
    accent: "from-emerald-500 to-teal-600",
  },
  "Platinum Lintas": {
    badge: "bg-sky-100 text-sky-800 border-sky-200",
    accent: "from-sky-500 to-blue-600",
  },
  "Platinum Plus": {
    badge: "bg-indigo-100 text-indigo-800 border-indigo-200",
    accent: "from-indigo-500 to-violet-600",
  },
  "Flash (Sisa Gaji)": {
    badge: "bg-rose-100 text-rose-800 border-rose-200",
    accent: "from-orange-500 to-rose-500",
  },
};

export const ProductUtils = ({ data }: { data: IProduct }) => {
  const style = tierStyles[data.name] || tierStyles.Platinum;

  return (
    <div className="group relative flex flex-col justify-between w-full sm:w-[330px] rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      <div className={`h-1.5 w-full bg-gradient-to-r ${style.accent}`} />

      <div className="p-6">
        <div className="flex items-center justify-between gap-2 mb-5">
          <h4 className="font-extrabold text-xl text-slate-900 tracking-tight">
            {data.name}
          </h4>
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${style.badge}`}
          >
            Taspen / Asabri
          </span>
        </div>

        <div className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-100">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">
            Plafond Maksimal
          </p>
          <p className="text-2xl font-extrabold text-emerald-700">
            <span className="text-sm font-semibold text-slate-500 mr-1">Rp</span>
            {data.plafond}
          </p>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between py-2 border-b border-slate-100">
            <span className="flex items-center gap-2 text-slate-500">
              <UserOutlined className="text-emerald-600" />
              Usia Nasabah
            </span>
            <span className="font-bold text-slate-800">{data.age} Tahun</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-slate-100">
            <span className="flex items-center gap-2 text-slate-500">
              <CalendarOutlined className="text-emerald-600" />
              Jangka Waktu
            </span>
            <span className="font-bold text-slate-800">
              Hingga {data.tenor} Bulan
            </span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="flex items-center gap-2 text-slate-500">
              <WalletOutlined className="text-emerald-600" />
              Proses Monitoring
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
              <CheckCircleOutlined /> Realtime
            </span>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6">
        <a
          href={`https://wa.me/62881022157439?text=Hallo%20saya%20ingin%20mengajukan%20pembiayaan%20dengan%20produk%20${encodeURIComponent(
            data.name
          )}.`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-sm shadow-emerald-600/20 transition-colors"
        >
          <WhatsAppOutlined />
          <span>Ajukan Sekarang</span>
        </a>
      </div>
    </div>
  );
};

export const dataProduct: IProduct[] = [
  { name: "Gold", age: "60 - 77", plafond: "200.000.000", tenor: "120" },
  { name: "Platinum", age: "77 - 79", plafond: "200.000.000", tenor: "60" },
  {
    name: "Platinum Lintas",
    age: "78 - 80",
    plafond: "150.000.000",
    tenor: "60",
  },
  { name: "Platinum Plus", age: "80 - 85", plafond: "50.000.000", tenor: "36" },
  {
    name: "Flash (Sisa Gaji)",
    age: "65 - 85",
    plafond: "15.000.000",
    tenor: "18",
  },
];
