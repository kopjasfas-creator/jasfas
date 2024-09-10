import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useEffect, useState } from "react";
import AOS from "aos";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

import "./App.css";
import "./Module.css";
import App from "./App";
import AboutUs from "./AboutUs";
import MitraKerja from "./MitraKerja";
import Produk from "./Produk";
import AppBlog from "./informations/AppBlog";
import { Icon } from "leaflet";

export default function AppRoutes() {
  const [scroll, setScroll] = useState<boolean>(false);
  const [url, setUrl] = useState<string>("/");
  const icon = new Icon({
    iconUrl: "/images/marker.png",
    shadowUrl: "/images/shadow.png",
  });

  const handleMenu = () => {
    document.getElementById("drawer-menu")?.classList.toggle("hide");
  };

  useEffect(() => {
    setUrl(window.location.pathname);
    window.addEventListener("scroll", () => {
      if (window.pageYOffset > 20) {
        setScroll(true);
      } else {
        setScroll(false);
      }
    });
  });
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <BrowserRouter>
      <div
        className="header-wrap"
        style={{
          backgroundImage:
            url === "/"
              ? scroll
                ? "linear-gradient(to right,rgba(0, 0, 0, 0.43),rgba(58, 14, 255, 0.73))"
                : "transparent"
              : "linear-gradient(to right,rgba(0, 0, 0, 0.43),rgba(58, 14, 255, 0.73))",
          opacity: scroll ? 0.9 : 1,
        }}
      >
        <div className="header-left">
          <a href="/" style={{ textDecoration: "none" }}>
            <div data-aos="fade-up">
              <img src="/images/logo.png" alt="Logo KPF" />
            </div>
            <div
              className="header-left-text"
              style={{
                color: scroll ? "red" : url === "/" ? "white" : "white",
                fontStyle: "italic",
              }}
            >
              <span>KOPERASI PEMASARAN FADILLAH</span>
            </div>
          </a>
        </div>
        <div className="header-right">
          <div className="menu-windows">
            <a
              href="/"
              style={{
                color: "white",
              }}
            >
              BERANDA
            </a>
            <a
              href="/tentang"
              style={{
                color: "white",
              }}
            >
              TENTANG KAMI
            </a>
            <a
              href="/produk"
              style={{
                color: "white",
              }}
            >
              PRODUK
            </a>
            <a
              href="/artikel"
              style={{
                color: "white",
              }}
            >
              ARTIKEL
            </a>
            <a
              href="/mitra"
              style={{
                color: "white",
              }}
            >
              MITRA KERJA
            </a>
            <a
              href="/kontak"
              style={{
                color: "white",
              }}
            >
              KONTAK
            </a>
          </div>
          <div className="menu-mobile">
            <button className="btn-menu" onClick={() => handleMenu()}>
              <div className="bar1"></div>
              <div className="bar2"></div>
              <div className="bar3"></div>
            </button>
          </div>
        </div>
        <div className="drawer-menu hide" id="drawer-menu">
          <div className="drawer-header">
            <span>MENU</span>
            <button onClick={() => handleMenu()}>x</button>
          </div>
          <div className="drawer-body">
            <a href="/">BERANDA</a>
            <a href="/tentang">TENTANG KAMI</a>
            <a href="/produk">PRODUK</a>
            <a href="/artikel">ARTIKEL</a>
            <a href="/mitra">MITRA KERJA</a>
            <a href="/kontak">KONTAK</a>
          </div>
        </div>
      </div>
      <Routes>
        <Route path="/" index element={<App />} />
        <Route path="/tentang" index element={<AboutUs />} />
        <Route path="/mitra" index element={<MitraKerja />} />
        <Route path="/produk" index element={<Produk />} />
        <Route
          path="/kontak"
          index
          element={<div style={{ marginTop: 100 }}></div>}
        />
        <Route path="/artikel/*" index element={<AppBlog />} />
        <Route
          path="*"
          index
          element={
            <div
              className="body"
              style={{
                height: "42vh",
                textAlign: "center",
                color: "red",
                opacity: 0.5,
                paddingTop: 100,
              }}
            >
              <h1>PAGE NOT FOUND</h1>
            </div>
          }
        />
      </Routes>
      {/* Footer */}
      <footer className="footer-wrapper">
        <div className="address">
          <div
            className="address-line"
            style={{ padding: "0 30px", boxSizing: "border-box" }}
          >
            <span style={{ fontWeight: "bold" }}>
              KOPERASI PEMASARAN FADILLAH (KPF)
            </span>
            <div style={{ marginTop: 20 }}>
              <div style={{ display: "flex", gap: 10 }}>
                <span>Alamat</span>
                <div className="maps" style={{ width: 20 }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="size-6"
                  >
                    <path
                      fill-rule="evenodd"
                      d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </div>
                :
              </div>
              <div
                style={{
                  lineHeight: 0.5,
                }}
              >
                <p>Jl. Moch Toha No. 244 B,</p>
                <p>Kel. Karasak, Kec. Astana Anyar,</p>
                <p>Kota Bandung Jawa Barat 40243</p>
              </div>
            </div>
            <div style={{ marginTop: 30 }}>
              <a
                className="contact-item"
                href="mailto:koperasipemasaranfadillah@kpfi.co.id"
              >
                <div className="contact-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    width={18}
                    height={18}
                    className="size-6"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M6.912 3a3 3 0 0 0-2.868 2.118l-2.411 7.838a3 3 0 0 0-.133.882V18a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3v-4.162c0-.299-.045-.596-.133-.882l-2.412-7.838A3 3 0 0 0 17.088 3H6.912Zm13.823 9.75-2.213-7.191A1.5 1.5 0 0 0 17.088 4.5H6.912a1.5 1.5 0 0 0-1.434 1.059L3.265 12.75H6.11a3 3 0 0 1 2.684 1.658l.256.513a1.5 1.5 0 0 0 1.342.829h3.218a1.5 1.5 0 0 0 1.342-.83l.256-.512a3 3 0 0 1 2.684-1.658h2.844Z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </div>
                <span>koperasipemasaranfadillah@kpfi.co.id</span>
              </a>
              <a className="contact-item" href="https://wa.me/612242835402">
                <div className="contact-icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    width={15}
                    height={15}
                    className="size-6"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M19.5 9.75a.75.75 0 0 1-.75.75h-4.5a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 1 1.5 0v2.69l4.72-4.72a.75.75 0 1 1 1.06 1.06L16.06 9h2.69a.75.75 0 0 1 .75.75Z"
                      clip-rule="evenodd"
                    />
                    <path
                      fill-rule="evenodd"
                      d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </div>
                <span>022 - 4283 - 5402</span>
              </a>
            </div>
          </div>
          <div id="map">
            <MapContainer
              center={[-6.9495133, 107.6096715]}
              zoom={13}
              scrollWheelZoom={false}
            >
              <TileLayer
                attribution="&copy; Koperasi Pemasaran Fadillah"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={[-6.9495133, 107.6096715]} icon={icon}>
                <Popup>
                  <a
                    href="https://maps.app.goo.gl/X4Cf43LGnztc2fnk7"
                    style={{ textDecoration: "none", color: "black" }}
                  >
                    <p style={{ fontWeight: "bold" }}>Graha Trijasa Office</p>
                    <div>Jl. Moch. Toha No.244b, Karasak,</div>
                    <div>Kec. Astanaanyar, Kota Bandung,</div>
                    <div>Jawa Barat 40243</div>
                  </a>
                </Popup>
              </Marker>
            </MapContainer>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Copyright &copy; 2024</span>
          <span>Koperasi Pemasaran Fadillah</span>
          <span>.</span>
          <span>All right reserved</span>
        </div>
      </footer>
    </BrowserRouter>
  );
}
