import { ReadOutlined } from "@ant-design/icons";
import { Empty, Input, Pagination, Spin } from "antd";
import { Helmet } from "react-helmet";
import { API_URL, CategoryUtil, ICategory } from "./components/utils/BlogUtils";
import { useEffect, useState } from "react";

export default function Blog() {
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState<string>("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [resData, setData] = useState<ICategory[]>([]);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const result = await fetch(`${API_URL}/api/article?page=${page}`);
        const res = await result.json();
        const { data = [], total: totalCount = 0 } = res || {};
        if (search) {
          setData(
            data.filter(
              (e: ICategory) =>
                e.name.toLowerCase().includes(search.toLowerCase()) ||
                e.description.toLowerCase().includes(search.toLowerCase()) ||
                e.slug.toLowerCase().includes(search.toLowerCase())
            )
          );
        } else {
          setData(data);
        }
        setTotal(totalCount);
      } catch {
        setData([]);
      } finally {
        setLoading(false);
      }
    })();
  }, [page, search]);

  return (
    <div>
      <Helmet>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta
          name="keywords"
          content="blog kpf, blog koperai fadillah, blog koperasi pemasaran fadillah, blog koperasi jasa fadillah aqila sejahtra, blog kopjasfas, blog kopjas fas, artikel kopjasfas, informasi kopjasfas, kegiatan kopjasfas"
        />
        <link rel="canonical" href="https://kpfi.co.id/blog" />
        <meta property="og:title" content="Blog KOPJASFAS" />
        <meta property="og:url" content="https://kpfi.co.id/blog" />
        <meta
          property="og:image"
          content="https://kpfi.co.id/images/logo.png"
        />
        <meta property="og:site_name" content="Blog KOPJASFAS" />
        <meta
          name="description"
          content="Segala informasi yang ingin kami sampaikan akan berada disini, kami bagi menjadi beberapa kategori untuk memudahkan anda dalam pencairan informasi termasuk informasi kegiatan, mitra kerja, teknologi, keuangan dan lainnya"
        />
        <title>Artikel &amp; Informasi | KOPJASFAS</title>
      </Helmet>

      <div className="pageLayout">
        <section className="bg-gradient-to-br from-emerald-900 via-slate-900 to-emerald-950 text-white py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-emerald-200 mb-4">
              <ReadOutlined />
              <span>Berita, Edukasi &amp; Kegiatan</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Kategori Artikel
            </h1>
            <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              Temukan informasi seputar kegiatan KOPJASFAS, mitra kerja,
              teknologi, edukasi keuangan, dan berita terbaru lainnya.
            </p>
          </div>
        </section>

        <Spin spinning={loading}>
          <section
            title="Daftar Kategori Artikel KOPJASFAS"
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-20"
          >
            <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm font-semibold text-slate-600">
                Menampilkan {resData.length} kategori
              </p>
              <div className="w-full sm:w-[320px]">
                <Input.Search
                  placeholder="Cari kategori..."
                  allowClear
                  size="large"
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            {resData.length > 0 ? (
              <div className="flex flex-wrap justify-center gap-6">
                {resData.map((d) => (
                  <CategoryUtil key={d.id || d.slug} data={d} />
                ))}
              </div>
            ) : (
              !loading && (
                <div className="py-16 bg-white rounded-2xl border border-slate-200">
                  <Empty description="Belum ada kategori yang ditemukan" />
                </div>
              )
            )}

            {total > 10 && (
              <div className="flex justify-center mt-10">
                <Pagination
                  current={page}
                  pageSize={10}
                  total={total}
                  onChange={(newPage) => setPage(newPage)}
                />
              </div>
            )}
          </section>
        </Spin>
      </div>
    </div>
  );
}
