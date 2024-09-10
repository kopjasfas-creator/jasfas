import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { API_URL, DataBlog } from "../data";
import { Divider, Pagination, Spin } from "antd";
import { Helmet } from "react-helmet";

export default function ArticleByCategory() {
  const params = useParams();
  const [categoryName, setCategoryName] = useState("");
  const [categoryDesc, setCategoryDesc] = useState("");
  const [data, setData] = useState<DataBlog[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const res = await fetch(
        `${API_URL}/api/article/blogs?slug=${params.slug}&page=${page}`
      );
      const result = await res.json();
      const { data, name, total, desc } = result;
      setData(data);
      setCategoryName(name);
      setTotal(total);
      setCategoryDesc(desc);
      setLoading(false);
    })();
  }, [page, params]);
  return (
    <Spin spinning={loading}>
      <Helmet>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta
          name="keywords"
          content={`koperasi pemasaran fadillah, kpf, kpfi, koperasi fadillah, fadillah koperasi, koperasi kpf, kpf blog, kpf blogs, kpf informasi, informasi kpf, informasi, kpf blog, kpf artikel, artikel kpf, daftar artikel, daftar kategori, kategori ${categoryName}, ${params.slug}, kpf ${categoryName}, artikel ${categoryName}`}
        />
        <link
          rel="canonical"
          href={`https://kpfi.co.id/artikel/kategori/${params.slug}`}
        />
        <meta property="og:type" content={`article`} />
        <meta
          property="og:title"
          content={`DAFTAR ARTIKEL ${
            categoryName ? categoryName.toUpperCase() : "NO NAME"
          }`}
        />
        <meta
          property="og:url"
          content={`https://kpfi.co.id/artikel/kategori/${params.slug}`}
        />
        <meta
          property="og:image"
          content="https://kpfi.co.id/images/logo.png"
        />
        <meta
          property="og:site_name"
          content={`DAFTAR ARTIKEL ${
            categoryName ? categoryName.toUpperCase() : "NO NAME"
          }`}
        />
        <meta name="description" content={categoryDesc} />
        <title>
          ARTIKEL {categoryName ? categoryName.toUpperCase() : "NO NAME"}
        </title>
      </Helmet>
      <section title={`Daftar artikel dengan kategori ${categoryName}`}>
        <div className="title-category">
          <h1>{categoryName ? categoryName.toUpperCase() : "NO NAME"}</h1>
        </div>
        <div className="article-wrap">
          {data &&
            data.map((e, i) => (
              <article key={i} className="article-item">
                <a
                  href={`/artikel/kategori/${e.Category.slug}/${e.slug}`}
                  target="_blank"
                  title={e.title}
                >
                  <img
                    src={`${API_URL}/${e.image}`}
                    style={{ borderRadius: 5 }}
                  />
                  <h2>{e.title}</h2>
                  <div>
                    <p>{e.description}</p>
                  </div>
                  <div className="btn-read">
                    <span>baca ...</span>
                  </div>
                </a>
              </article>
            ))}
        </div>
      </section>
      <Pagination
        pageSize={20}
        total={total}
        align="end"
        style={{ marginTop: 40 }}
        onChange={(page, pageSize) => {
          setPage(page);
        }}
      />
      <Divider />
    </Spin>
  );
}
