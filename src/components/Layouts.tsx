import { useEffect } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import {
  ClockCircleOutlined,
  EnvironmentOutlined,
  MailOutlined,
  PhoneOutlined,
  WhatsAppOutlined,
} from "@ant-design/icons";
import { ConfigProvider } from "antd";
import "animate.css/animate.compat.css";
import Homepage from "../Homepage";
import MenuLayout from "./MenuLayout";
import About from "../About";
import Product from "../Product";
import Partner from "../Partner";
import Contact from "../Contact";
import Blog from "../Blog";
import BlogCategory from "../BlogCategory";
import Article from "../Article";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
}

export default function Layout() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#059669",
          borderRadius: 12,
          fontFamily:
            "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        },
      }}
    >
      <BrowserRouter>
        <ScrollToTop />
        <MenuLayout />
        <main className="min-h-screen bg-slate-50">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/about" element={<About />} />
            <Route path="/product" element={<Product />} />
            <Route path="/partner" element={<Partner />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogCategory />} />
            <Route path="/blog/:slug/:slug" element={<Article />} />
            <Route
              path="/*"
              element={
                <div className="pageLayout flex flex-col items-center justify-center min-h-[75vh] px-4 text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-emerald-50 text-emerald-600 font-extrabold text-3xl mb-6">
                    404
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
                    Halaman Tidak Ditemukan
                  </h1>
                  <p className="text-slate-600 max-w-md mb-8 text-sm sm:text-base">
                    Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
                  </p>
                  <Link
                    to="/"
                    className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm transition-colors"
                  >
                    Kembali ke Beranda
                  </Link>
                </div>
              }
            />
          </Routes>
        </main>

        <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              <div className="lg:col-span-1">
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src="/images/logo.png"
                    alt="Logo KOPJASFAS"
                    className="w-10 h-10 object-contain"
                  />
                  <div>
                    <p className="font-extrabold text-white text-base">KOPJASFAS</p>
                    <p className="text-xs text-emerald-400">
                      Koperasi Jasa Fadillah Aqila Sejahtra
                    </p>
                  </div>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Penyedia jasa pemasaran penyaluran pembiayaan pensiun yang aman,
                  cepat, dan terpercaya dengan dukungan SDM berpengalaman lebih dari 10 tahun.
                </p>
              </div>

              <div>
                <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
                  Navigasi
                </h3>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link to="/" className="hover:text-emerald-400 transition-colors">
                      Beranda
                    </Link>
                  </li>
                  <li>
                    <Link to="/about" className="hover:text-emerald-400 transition-colors">
                      Tentang Kami
                    </Link>
                  </li>
                  <li>
                    <Link to="/product" className="hover:text-emerald-400 transition-colors">
                      Produk &amp; Layanan
                    </Link>
                  </li>
                  <li>
                    <Link to="/partner" className="hover:text-emerald-400 transition-colors">
                      Mitra Kerjasama
                    </Link>
                  </li>
                  <li>
                    <Link to="/blog" className="hover:text-emerald-400 transition-colors">
                      Artikel &amp; Informasi
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
                  Hubungi Kami
                </h3>
                <ul className="space-y-3 text-sm">
                  <li>
                    <a
                      href="https://wa.me/62881022157439?text=Hallo%20saya%20memiliki%20pertanyaan%20untuk%20diajukan."
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 hover:text-emerald-400 transition-colors"
                    >
                      <WhatsAppOutlined className="text-emerald-400" />
                      <span>0881 - 0221 - 57439</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="tel:02263175461"
                      className="flex items-center gap-2.5 hover:text-emerald-400 transition-colors"
                    >
                      <PhoneOutlined className="text-emerald-400" />
                      <span>(022) - 6317 - 5461</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:kopjasfas@kpfi.co.id"
                      className="flex items-center gap-2.5 hover:text-emerald-400 transition-colors"
                    >
                      <MailOutlined className="text-emerald-400" />
                      <span>kopjasfas@kpfi.co.id</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
                  Kantor Operasional
                </h3>
                <div className="space-y-3 text-sm text-slate-400">
                  <div className="flex items-start gap-2.5">
                    <EnvironmentOutlined className="text-emerald-400 mt-1 shrink-0" />
                    <span>
                      Jl. Gading Barat II No. 18, Gading Regensi, Cisaranten Endah,
                      Arcamanik, Kota Bandung, Jawa Barat 40292
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <ClockCircleOutlined className="text-emerald-400 shrink-0" />
                    <span>Senin - Jum&apos;at, 08:00 - 17:00 WIB</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-800 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
              <p>
                &copy; {new Date().getFullYear()} Koperasi Jasa Fadillah Aqila Sejahtra (KOPJASFAS). All rights reserved.
              </p>
              <p>www.kpfi.co.id</p>
            </div>
          </div>
        </footer>
      </BrowserRouter>
    </ConfigProvider>
  );
}
