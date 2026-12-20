import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { API_URL, ArticleUtil, IArticle } from "./components/utils/BlogUtils";
import { Image, notification, Spin } from "antd";
import moment from "moment";
import {
  ArrowLeftOutlined,
  CalendarOutlined,
  DislikeFilled,
  EyeFilled,
  LikeFilled,
  TagOutlined,
} from "@ant-design/icons";
import { Helmet } from "react-helmet";

export default function Article() {
  const params = useParams();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<IArticle>();
  const [relevance, setRelevance] = useState<IArticle[]>();

  const handleAction = async ({ type }: { type: "LIKE" | "DISLIKE" }) => {
    setLoading(true);
    try {
      const res = await fetch(
        `${API_URL}/api/article/blogs/like?id=${
          data ? data.id : ""
        }&action=${type.toLowerCase()}`
      );
      if (res.ok) {
        await getData();
      } else {
        notification.error({
          message: `Aksi ${type.toLowerCase()} post ini gagal. Coba lagi nanti!`,
        });
      }
    } catch {
      notification.error({
        message: "Terjadi kesalahan jaringan. Coba lagi nanti!",
      });
    } finally {
      setLoading(false);
    }
  };

  const getData = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${API_URL}/api/article/blogs/blog?slug=${params.slug}`
      );
      const { data: articleData } = await res.json();
      setData(articleData);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await getData();
      try {
        const res = await fetch(`${API_URL}/api/article/blogs?page=1&pageSize=5`);
        const { data: relData } = await res.json();
        setRelevance(relData);
      } catch {
        setRelevance([]);
      }
    })();
  }, [params.slug]);

  return (
    <div className="pageLayout bg-slate-50">
      <Helmet>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta name="keywords" content={data && data?.keyword} />
        <link
          rel="canonical"
          href={`https://kpfi.co.id/${data?.Category?.slug}/${data?.slug}`}
        />
        <meta property="og:title" content={data?.title} />
        <meta
          property="og:url"
          content={`https://kpfi.co.id/${data?.Category?.slug}/${data?.slug}`}
        />
        <meta
          property="og:image"
          content={
            data && data.image
              ? API_URL + data?.image
              : "https://kpfi.co.id/images/logo.png"
          }
        />
        <meta property="og:site_name" content={data?.title} />
        <meta name="description" content={data?.description} />
        <title>{data ? `${data.title} | KOPJASFAS` : "Artikel | KOPJASFAS"}</title>
      </Helmet>

      <Spin spinning={loading}>
        <article
          title={data && data.title}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14"
        >
          <div className="mb-6">
            <Link
              to={data?.Category?.slug ? `/blog/${data.Category.slug}` : "/blog"}
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
            >
              <ArrowLeftOutlined />
              <span>Kembali ke Artikel</span>
            </Link>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            {data?.image && (
              <div className="bg-slate-100 flex justify-center max-h-[460px] overflow-hidden">
                <Image
                  src={API_URL + data.image}
                  alt={data.title}
                  className="w-full object-cover"
                />
              </div>
            )}

            <div className="p-6 sm:p-10">
              {data?.Category?.name && (
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-4">
                  {data.Category.name}
                </span>
              )}

              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight mb-6">
                {data && data.title}
              </h1>

              <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-slate-100 mb-8 text-xs sm:text-sm text-slate-500">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/logo.png"
                    alt="KOPJASFAS Team"
                    className="w-9 h-9 rounded-lg object-contain bg-slate-50 p-1 border border-slate-200"
                  />
                  <div>
                    <p className="font-bold text-slate-800">KOPJASFAS TEAM</p>
                    <p className="text-xs text-slate-400">Penulis Resmi</p>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <span className="inline-flex items-center gap-1.5">
                    <EyeFilled className="text-emerald-600" />
                    <span>{data?.view ?? 0} dilihat</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarOutlined className="text-emerald-600" />
                    <time>
                      {moment(
                        data?.updated_at || data?.created_at || new Date()
                      ).format("DD MMMM YYYY")}
                    </time>
                  </span>
                </div>
              </div>

              <div
                className="prose-article text-sm sm:text-base text-justify"
                dangerouslySetInnerHTML={{ __html: data?.body as TrustedHTML }}
              />

              <div className="mt-10 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleAction({ type: "LIKE" })}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <LikeFilled />
                    <span>{data?.like ?? 0}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAction({ type: "DISLIKE" })}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-600 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <DislikeFilled />
                    <span>{data?.dislike ?? 0}</span>
                  </button>
                </div>

                {data?.keyword && (
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <TagOutlined className="text-emerald-600 text-sm" />
                    <span>{data.keyword}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </article>

        {relevance && relevance.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-6 border-t border-slate-200">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 text-center mb-8">
              Artikel Terkait Lainnya
            </h2>
            <div className="flex flex-wrap justify-center gap-6">
              {relevance.map((r) => (
                <ArticleUtil key={r.id || r.slug} data={r} />
              ))}
            </div>
          </section>
        )}
      </Spin>
    </div>
  );
}
