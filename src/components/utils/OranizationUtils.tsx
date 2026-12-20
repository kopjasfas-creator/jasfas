import { DoubleRightOutlined } from "@ant-design/icons";
import { Image } from "antd";
import ScrollAnimation from "react-animate-on-scroll";

export interface IOrganization {
  position: string;
  name: string;
  gender: "L" | "P";
  experience: string[];
}

export const OrganizationUtil = ({ data }: { data: IOrganization }) => (
  <section
    title={data.position}
    className="p-2 bg-gradient-to-br from-orange-400 to-blue-500 text-gray-200 rounded shadow w-full sm:w-[400px]"
  >
    <ScrollAnimation animateIn="flipInY" animateOut="flipOutY">
      <div className="flex justify-center mb-4">
        <Image
          src={
            data.gender === "P"
              ? "/images/user-female.jpg"
              : "/images/user-male.jpg"
          }
          style={{ borderRadius: 5, width: 180, height: 180 }}
        />
      </div>
      <div className="text-center">
        <p className="font-bold text-xs opacity-80">{data.position}</p>
        <p className="font-bold">{data.name}</p>
      </div>
      <ul className="flex flex-col gap-2 text-sm my-4">
        {data.experience.map((d, i) => (
          <li className="flex gap-2" key={i}>
            <span>
              <DoubleRightOutlined />
            </span>
            <p>{d}</p>
          </li>
        ))}
      </ul>
    </ScrollAnimation>
  </section>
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
      "Staff Operasoinal Maybank Indonesia KCI, Bandung 2001 s/d 2008",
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
      // "Kepala IT KOPJASFAS, Bandung 2025 s/d 2025",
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
