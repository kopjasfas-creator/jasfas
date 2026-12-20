import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { API_URL, ArticleUtil, IArticle } from "./components/utils/BlogUtils";
import { Helmet } from "react-helmet";
import { Empty, Input, Pagination, Spin } from "antd";
import { ArrowLeftOutlined, FolderOpenOutlined } from "@ant-design/icons";

interface IBlogCategory {
  name: string;
  slug: string;
  desc: string;
  image: string;
}

export default function BlogCategory() {
  const params = useParams();
  const [category, setCategory] = useState<IBlogCategory>();
  const [search, setSearch] = useState<string>("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [resData, setResData] = useState<IArticle[]>([]);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `${API_URL}/api/article/blogs?slug=${params.slug}&page=${page}`
        );
        const result = await res.json();
        const { data = [], name, total: totalCount = 0, desc, image } = result || {};
        if (search) {
          setResData(
            data.filter(
              (d: IArticle) =>
                d.title.toLowerCase().includes(search.toLowerCase()) ||
                d.slug.toLowerCase().includes(search.toLowerCase()) ||
                d.description.toLowerCase().includes(search.toLowerCase()) ||
                d.keyword.toLowerCase().includes(search.toLowerCase())
            )
          );
        } else {
          setResData(data);
        }
        setTotal(totalCount);
        setCategory({
          name,
          desc,
          image,
          slug: params.slug as string,
        });
      } catch {
        setResData([]);
      } finally {
        setLoading(false);
      }
    })();
  }, [page, search, params.slug]);

  return (
    <div>
      <Helmet>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta
          name="keywords"
          content={`blog kopjasfas, blog kopjas fas, ${category?.slug}`}
        />
        <link
          rel="canonical"
          href={`https://kpfi.co.id/blog/${category?.slug}`}
        />
        <meta property="og:title" content={`${category?.name} KOPJASFAS`} />
        <meta
          property="og:url"
          content={`https://kpfi.co.id/blog/${category?.slug}`}
        />
        <meta
          property="og:image"
          content={
            category && category.image
              ? API_URL + category?.image
              : "https://kpfi.co.id/images/logo.png"
          }
        />
        <meta property="og:site_name" content={`${category?.name} KOPJASFAS`} />
        <meta name="description" content={category?.desc} />
        <title>{category?.name || "Kategori"} | KOPJASFAS</title>
      </Helmet>

      <div className="pageLayout">
        <section className="bg-gradient-to-br from-emerald-900 via-slate-900 to-emerald-950 text-white py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-emerald-200 mb-4">
              <FolderOpenOutlined />
              <span>Kategori Artikel</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              {category?.name ? category.name.toUpperCase() : "MEMUAT..."}
            </h1>
            {category?.desc && (
              <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
                {category.desc}
              </p>
            )}
          </div>
        </section>

        <Spin spinning={loading}>
          <section
            title={"Daftar Artikel KOPJASFAS Kategori " + (category?.name || "")}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-20"
          >
            <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
              >
                <ArrowLeftOutlined />
                <span>Kembali ke Semua Kategori</span>
              </Link>

              <div className="w-full sm:w-[320px]">
                <Input.Search
                  placeholder="Cari artikel..."
                  allowClear
                  size="large"
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            {resData && resData.length > 0 ? (
              <div className="flex flex-wrap justify-center gap-6">
                {resData.map((d) => (
                  <ArticleUtil key={d.id || d.slug} data={d} />
                ))}
              </div>
            ) : (
              !loading && (
                <div className="py-16 bg-white rounded-2xl border border-slate-200">
                  <Empty description="Belum ada artikel dalam kategori ini" />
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
