export interface IProduct {
  name: string;
  age: string;
  plafond: string;
  tenor: string;
}

export const ProductUtils = ({ data }: { data: IProduct }) => {
  return (
    <div className="border rounded shadow p-3 bg-gradient-to-br from-blue-400 to-green-500 text-gray-100">
      <p className="font-bold text-xl mt-2 mb-4 flex gap-2 items-center border-b">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="size-6"
        >
          <path d="M12.378 1.602a.75.75 0 0 0-.756 0L3 6.632l9 5.25 9-5.25-8.622-5.03ZM21.75 7.93l-9 5.25v9l8.628-5.032a.75.75 0 0 0 .372-.648V7.93ZM11.25 22.18v-9l-9-5.25v8.57a.75.75 0 0 0 .372.648l8.628 5.033Z" />
        </svg>
        {data.name}
      </p>
      <div className="flex flex-col gap-2">
        <div className="flex gap-2">
          <div className="w-28">Usia</div>
          <div className="w-5">:</div>
          <div>
            {data.age} <span className="text-xs opacity-50">Tahun</span>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="w-28">Plafond</div>
          <div className="w-5">:</div>
          <div>
            <span className="text-xs opacity-50">Rp.</span> {data.plafond}
          </div>
        </div>
        <div className="flex gap-2">
          <div className="w-28">Jangka Waktu</div>
          <div className="w-5">:</div>
          <div>
            {data.tenor} <span className="text-xs opacity-50">Bulan</span>
          </div>
        </div>
      </div>
      <div className="mt-8 bg-blue-500 p-2 rounded shadow text-center hover:bg-blue-600">
        <a
          href={`https://wa.me/62881022157439?text=Hallo saya ingin mengajukan pembiayaan dengan produk ${data.name}.`}
          target="_blank"
        >
          PENGAJUAN
        </a>
      </div>
    </div>
  );
};

export const dataProduct: IProduct[] = [
  { name: "Gold", age: "65 - 74", plafond: "250.000.000", tenor: "120" },
  { name: "Platinum", age: "74 - 76", plafond: "150.000.000", tenor: "60" },
  {
    name: "Platinum Lintas",
    age: "76 - 80",
    plafond: "100.000.000",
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
