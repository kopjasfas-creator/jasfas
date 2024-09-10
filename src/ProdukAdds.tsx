import { Carousel } from "antd";

export default function ProdukAdds() {
  return (
    <section title="Produk KPF">
      <Carousel autoplay>
        <div className="adds-items">
          <p className="adds-title">GOLD</p>
          <div className="adds-require">
            <span style={{ width: 100 }}>Usia</span>
            <span style={{ width: 20 }}>:</span>
            <span>67 - 75 Tahun</span>
          </div>
          <div className="adds-require">
            <span style={{ width: 100 }}>Plafon</span>
            <span style={{ width: 20 }}>:</span>
            <span>Rp. 100.000.000</span>
          </div>
          <a
            className="adds-btn-wrap"
            href="https://wa.me/612242835402"
            target="_blank"
          >
            <button className="adds-btn">AJUKAN</button>
          </a>
        </div>
        <div className="adds-items">
          <p className="adds-title">PLATINUM</p>
          <div className="adds-require">
            <span style={{ width: 100 }}>Usia</span>
            <span style={{ width: 20 }}>:</span>
            <span>74 - 76 Tahun</span>
          </div>
          <div className="adds-require">
            <span style={{ width: 100 }}>Plafon</span>
            <span style={{ width: 20 }}>:</span>
            <span>Rp. 100.000.000</span>
          </div>
          <a
            className="adds-btn-wrap"
            href="https://wa.me/612242835402"
            target="_blank"
          >
            <button className="adds-btn">AJUKAN</button>
          </a>
        </div>
        <div className="adds-items">
          <p className="adds-title">PLATINUM JELAJAH</p>
          <div className="adds-require">
            <span style={{ width: 100 }}>Usia</span>
            <span style={{ width: 20 }}>:</span>
            <span>76 - 80 Tahun</span>
          </div>
          <div className="adds-require">
            <span style={{ width: 100 }}>Plafon</span>
            <span style={{ width: 20 }}>:</span>
            <span>Rp. 100.000.000</span>
          </div>
          <a
            className="adds-btn-wrap"
            href="https://wa.me/612242835402"
            target="_blank"
          >
            <button className="adds-btn">AJUKAN</button>
          </a>
        </div>
        <div className="adds-items">
          <p className="adds-title">PLATINUM PLUS</p>
          <div className="adds-require">
            <span style={{ width: 100 }}>Usia</span>
            <span style={{ width: 20 }}>:</span>
            <span>80 - 85 Tahun</span>
          </div>
          <div className="adds-require">
            <span style={{ width: 100 }}>Plafon</span>
            <span style={{ width: 20 }}>:</span>
            <span>Rp. 100.000.000</span>
          </div>
          <a
            className="adds-btn-wrap"
            href="https://wa.me/612242835402"
            target="_blank"
          >
            <button className="adds-btn">AJUKAN</button>
          </a>
        </div>
        <div className="adds-items">
          <p className="adds-title">FLASH SISA GAJI</p>
          <div className="adds-require">
            <span style={{ width: 100 }}>Usia</span>
            <span style={{ width: 20 }}>:</span>
            <span>67 - 90 Tahun</span>
          </div>
          <div className="adds-require">
            <span style={{ width: 100 }}>Plafon</span>
            <span style={{ width: 20 }}>:</span>
            <span>Rp. 15.000.000</span>
          </div>
          <a
            className="adds-btn-wrap"
            href="https://wa.me/612242835402"
            target="_blank"
          >
            <button className="adds-btn">AJUKAN</button>
          </a>
        </div>
      </Carousel>
    </section>
  );
}
