import { MenuOutlined, WhatsAppOutlined, CloseOutlined } from "@ant-design/icons";
import { Drawer } from "antd";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Beranda" },
  { to: "/about", label: "Tentang Kami" },
  { to: "/product", label: "Produk" },
  { to: "/partner", label: "Mitra" },
  { to: "/blog", label: "Artikel" },
  { to: "/contact", label: "Kontak" },
];

export default function MenuLayout() {
  const [open, setOpen] = useState(false);

  return (
    <header className="glass-nav fixed top-0 left-0 right-0 z-30 border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <img
            src="/images/logo.png"
            alt="Logo KOPJASFAS"
            className="w-10 h-10 object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="block font-extrabold text-slate-900 tracking-tight text-base sm:text-lg">
              KOPJASFAS
            </span>
            <span className="block text-[11px] font-medium text-emerald-700 tracking-wide">
              Pembiayaan Pensiun Terpercaya
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-150 ${
                  isActive
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://wa.me/62881022157439?text=Hallo%20saya%20memiliki%20pertanyaan%20untuk%20diajukan."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm shadow-emerald-600/20 transition-all duration-150 hover:-translate-y-0.5"
          >
            <WhatsAppOutlined />
            <span>Konsultasi Gratis</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Buka menu navigasi"
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors"
        >
          <MenuOutlined />
        </button>
      </div>

      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        width={300}
        closeIcon={<CloseOutlined className="text-slate-600" />}
        title={
          <div className="flex items-center gap-2.5">
            <img src="/images/logo.png" alt="Logo KOPJASFAS" className="w-8 h-8 object-contain" />
            <span className="font-extrabold text-slate-900">KOPJASFAS</span>
          </div>
        }
      >
        <div className="flex flex-col justify-between h-full">
          <ul className="flex flex-col gap-1.5">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-emerald-50 text-emerald-700"
                        : "text-slate-700 hover:bg-slate-100"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="pt-6 border-t border-slate-200 mt-6">
            <a
              href="https://wa.me/62881022157439?text=Hallo%20saya%20memiliki%20pertanyaan%20untuk%20diajukan."
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm"
            >
              <WhatsAppOutlined />
              <span>Hubungi via WhatsApp</span>
            </a>
          </div>
        </div>
      </Drawer>
    </header>
  );
}
