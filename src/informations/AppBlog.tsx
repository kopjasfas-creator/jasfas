import { Route, Routes } from "react-router-dom";
import MainBlog from "./MainBlog";
import "./AppBlog.css";
import ProdukAdds from "../ProdukAdds";
import { Helmet } from "react-helmet";
import ArticleByCategory from "./ArticleByCategory";
import BlogBySlug from "./BlogBySlug";

export default function AppBlog() {
  return (
    <section title="Artikel KPF" className="informasi-wrapper">
      <Helmet>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta
          name="keywords"
          content="koperasi pemasaran fadillah, kpf, kpfi, koperasi fadillah, fadillah koperasi, koperasi kpf, kpf blog, kpf blogs, kpf informasi, informasi kpf, informasi, kpf blog, kpf artikel, artikel kpf, daftar artikel, daftar kategori"
        />
        <link rel="canonical" href="https://kpfi.co.id/artikel" />
        <meta property="og:title" content="KPF ARTIKEL" />
        <meta property="og:url" content="https://kpfi.co.id/artikel" />
        <meta
          property="og:image"
          content="https://kpfi.co.id/images/logo.png"
        />
        <meta property="og:site_name" content="KPF ARTIKEL" />
        <meta
          name="description"
          content="KPF memiliki blog atau artikel yang membahas tentang perkembangan kami yang mungkin dibutuhkan oleh pembaca sebagai penyediaan informasi dan juga sebagai cara kami menyampaikan informasi terbaru."
        />
        <title>KPF ARTIKEL</title>
      </Helmet>
      <Routes>
        <Route path="/" index element={<MainBlog />} />
        <Route path="/kategori/:slug" index element={<ArticleByCategory />} />
        <Route
          path="/kategori/:slug/:blogslug"
          index
          element={<BlogBySlug />}
        />
      </Routes>
      <div className="adds">
        <div style={{ width: 300, margin: "20px auto" }}>
          <ProdukAdds />
        </div>
        <div style={{ width: 300, margin: "20px auto" }} className="adds2">
          <ProdukAdds />
        </div>
      </div>
    </section>
  );
}
