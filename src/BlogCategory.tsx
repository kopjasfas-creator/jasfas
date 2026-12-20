import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { API_URL, ArticleUtil, IArticle } from "./components/utils/BlogUtils";
import { Helmet } from "react-helmet";
import { Input, Pagination, Spin } from "antd";
import ScrollAnimation from "react-animate-on-scroll";

interface IBlogCategory {
  name: string;
  slug: string;
  desc: string;
  image: string;
}

export default function BlogCategory() {
  const params = useParams();
  const [category, setCategory] = useState<IBlogCategory>();
  const [search, setSearch] = useState<string>();
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [resData, setResData] = useState<IArticle[]>();

  useEffect(() => {
    (async () => {
      setLoading(true);
      const res = await fetch(
        `${API_URL}/api/article/blogs?slug=${params.slug}&page=${page}`
      );
      const result = await res.json();
      const { data, name, total, desc, image } = result;
      if (search) {
        setResData(
          data &&
            data.filter(
              (d: IArticle) =>
                d.title.toLocaleLowerCase().includes(search.toLowerCase()) ||
                d.slug.toLocaleLowerCase().includes(search.toLowerCase()) ||
                d.description
                  .toLocaleLowerCase()
                  .includes(search.toLowerCase()) ||
                d.keyword.toLocaleLowerCase().includes(search.toLowerCase())
            )
        );
      } else {
        setResData(data);
      }
      setTotal(total);
      setCategory({
        name,
        desc,
        image,
        slug: params.slug as string,
      });
      setLoading(false);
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
        <title>{category?.name} | KOPJASFAS</title>
      </Helmet>
      <Spin spinning={loading}>
        <section
          title={
            "Daftar Artikel KOPJASFAS Kategori " + category && category?.name
          }
          className="pageLayout p-3 bg-gradient-to-br from-orange-100 to-green-100 sm:px-32"
        >
          <ScrollAnimation
            animateIn="flipInY"
            animateOut="flipOutY"
            initiallyVisible={true}
          >
            <div className="my-8 mt-22 font-bold text-center text-2xl italic">
              <h1>{category && category.name.toUpperCase()}</h1>
            </div>
          </ScrollAnimation>
          <div className="mb-5 flex justify-end">
            <div className="w-[300px]">
              <Input.Search
                placeholder="Search"
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {resData &&
              resData.map((d, i) => (
                <ScrollAnimation
                  key={i}
                  delay={i * 100}
                  animateIn="bounceInLeft"
                  initiallyVisible={true}
                >
                  <ArticleUtil data={d} />
                </ScrollAnimation>
              ))}
          </div>
          <div className="flex justify-end my-4">
            <Pagination
              className="bg-gray-50"
              pageSize={10}
              total={total}
              onChange={(page) => {
                setPage(page);
              }}
            />
          </div>
        </section>
      </Spin>
    </div>
  );
}
