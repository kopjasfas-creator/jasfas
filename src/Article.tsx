import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { API_URL, ArticleUtil, IArticle } from "./components/utils/BlogUtils";
import { Image, notification, Spin } from "antd";
import moment from "moment";
import {
  DislikeFilled,
  EyeFilled,
  LikeFilled,
  TagOutlined,
} from "@ant-design/icons";
import ScrollAnimation from "react-animate-on-scroll";
import { Helmet } from "react-helmet";

export default function Article() {
  const params = useParams();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<IArticle>();
  const [relevance, setRelevance] = useState<IArticle[]>();

  const handleAction = async ({ type }: { type: "LIKE" | "DISLIKE" }) => {
    setLoading(true);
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
    setLoading(false);
  };

  const getData = async () => {
    setLoading(true);
    const res = await fetch(
      `${API_URL}/api/article/blogs/blog?slug=${params.slug}`
    );
    const { data } = await res.json();
    setData(data);
    setLoading(false);
  };

  useEffect(() => {
    (async () => {
      await getData();
      const res = await fetch(`${API_URL}/api/article/blogs?page=1&pageSize=5`);
      const { data } = await res.json();
      setRelevance(data);
    })();
  }, []);
  return (
    <section
      title={data && data.title}
      className="pt-22 bg-gradient-to-br from-orange-300 to-green-400 text-gray-50 p-4"
    >
      <Helmet>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta name="keywords" content={data && data?.keyword} />
        <link
          rel="canonical"
          href={`https://kpfi.co.id/${data?.Category.slug}/${data?.slug}`}
        />
        <meta property="og:title" content={data?.title} />
        <meta
          property="og:url"
          content={`https://kpfi.co.id/${data?.Category.slug}/${data?.slug}`}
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
        <title>{data && data.title}</title>
      </Helmet>
      <article title={data && data.title}>
        <Spin spinning={loading}>
          <div className="flex justify-center">
            <Image src={API_URL + data?.image} className="rounded-xl" />
          </div>
          <div className="mt-10 my-5 text-center text-2xl font-bold w-full sm:w-[50%] mx-auto">
            <h1 style={{ lineHeight: 2 }}>
              {data && data.title.toUpperCase()}
            </h1>
            <div className="text-sm font-normal italic my-5 flex justify-between opacity-80 border-b border-gray-200">
              <div className="flex gap-2 items-center text-xs">
                <Image src="/images/logo.png" width={40} />
                <div className="text-left">
                  <p>Created By</p>
                  <p>KOPJASFAS TEAM</p>
                </div>
              </div>
              <div className="text-right">
                <p>
                  <EyeFilled /> {data?.view}
                </p>
                <time>
                  {moment(
                    data?.updated_at || data?.created_at || new Date()
                  ).format("DD/MM/YYYY")}
                </time>
              </div>
            </div>
            <article
              className="text-sm font-normal text-justify my-10"
              style={{ lineHeight: 2 }}
              dangerouslySetInnerHTML={{ __html: data?.body as TrustedHTML }}
            ></article>
            <div className="flex gap-2 text-sm">
              <div
                className="text-blue-500 border rounded p-2 cursor-pointer hover:scale-95"
                onClick={() => handleAction({ type: "LIKE" })}
              >
                <LikeFilled /> {data && data.like}
              </div>
              <div
                className="text-red-500 border rounded p-2 cursor-pointer hover:scale-95"
                onClick={() => handleAction({ type: "DISLIKE" })}
              >
                <DislikeFilled /> {data && data.dislike}
              </div>
            </div>
            <div className="text-xs font-normal text-left my-2 text-gray-200 flex gap-3 items-center">
              <p className="text-xl">
                <TagOutlined />
              </p>
              <p>{data && data.keyword}</p>
            </div>
          </div>
          <div className="border-t mt-10 flex justify-center gap-5 flex-wrap p-4">
            {relevance &&
              relevance.map((r, i) => (
                <ScrollAnimation key={i} animateIn="fadeIn" delay={i * 100}>
                  <ArticleUtil data={r} />
                </ScrollAnimation>
              ))}
          </div>
        </Spin>
      </article>
    </section>
  );
}
