import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { API_URL, DataBlog } from "../data";
import moment from "moment";
import { Image, Modal, notification, Spin } from "antd";
import {
  DislikeFilled,
  EyeFilled,
  InstagramFilled,
  LikeFilled,
  LoadingOutlined,
} from "@ant-design/icons";
import { Helmet } from "react-helmet";

export default function BlogBySlug() {
  const params = useParams();
  const [data, setData] = useState<DataBlog>();
  const [relevanData, setRelevanData] = useState<DataBlog[]>([]);
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    (async () => {
      await getData();
    })();
  }, []);

  const getData = async () => {
    setLoading(true);
    const res = await fetch(
      `${API_URL}/api/article/blogs/blog?slug=${params.blogslug}`
    );
    const resRelevan = await fetch(
      `${API_URL}/api/article/blogs?page=1&pageSize=5`
    );
    const result = await res.json();
    const resultRelevance = await resRelevan.json();
    const { data } = await result;
    setRelevanData(resultRelevance.data);
    setData(data);
    setLoading(false);
  };

  const onLike = async () => {
    setLoading(true);
    if (count > 40) {
      setLoading(false);
      Modal.error({
        title: <span className="text-red-500">Spamming</span>,
        footer: [],
        closable: true,
        children: (
          <div>
            <p>
              Mohon maaf anda terdeteksi untuk melakukan spam like ataupun
              dislike ke artikel ini. Mohon refresh dan jangan spam halaman ini!
            </p>
            <p className="text-center my-2">Terima kasih atas perhatiannya</p>
          </div>
        ),
      });
      return;
    }
    const res = await fetch(
      `${API_URL}/api/article/blogs/like?id=${data ? data.id : ""}&action=like`
    );
    if (res.ok) {
      await getData();
    } else {
      notification.error({
        message: "Aksi menyukai post ini gagal. Coba lagi nanti!",
      });
    }
    setCount((prev) => prev + 1);
    return setLoading(false);
  };
  const onDislike = async () => {
    setLoading(true);
    if (count > 40) {
      setLoading(false);
      Modal.error({
        title: <span className="text-red-500">Spamming</span>,
        footer: [],
        closable: true,
        children: (
          <div>
            <p>
              Mohon maaf anda terdeteksi untuk melakukan spam like ataupun
              dislike ke artikel ini. Mohon refresh dan jangan spam halaman ini!
            </p>
            <p className="text-center my-2">Terima kasih atas perhatiannya</p>
          </div>
        ),
      });
      return;
    }
    const res = await fetch(
      `${API_URL}/api/article/blogs/like?id=${
        data ? data.id : ""
      }&action=dislike`
    );
    if (res.ok) {
      await getData();
    } else {
      notification.error({
        message: "Aksi tidak menyukai post ini gagal. Coba lagi nanti!",
      });
    }
    setCount((prev) => prev + 1);
    return setLoading(false);
  };

  return (
    <Spin spinning={loading}>
      <Helmet>
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
        <meta
          name="keywords"
          content={`koperasi pemasaran fadillah, kpf, kpfi, koperasi fadillah, fadillah koperasi, koperasi kpf, kpf blog, kpf blogs, kpf informasi, informasi kpf, informasi, kpf blog, kpf artikel, artikel kpf, ${
            data && data.keyword
          }`}
        />
        <link
          rel="canonical"
          href={`https://kpfi.co.id/artikel/kategori/${
            data && data.Category.slug
          }/${params.slug}`}
        />
        <meta property="og:type" content={`article`} />
        <meta property="og:title" content={data && data.title} />
        <meta
          property="og:url"
          content={`https://kpfi.co.id/artikel/kategori/${
            data && data.Category.slug
          }/${params.slug}`}
        />
        <meta
          property="og:image"
          content="https://kpfi.co.id/images/logo.png"
        />
        <meta property="og:site_name" content={data && data.title} />
        <meta name="ig:description" content={data && data.description} />
        <meta name="description" content={data && data.description} />
        <title>{data ? data.title : "NO TITLE"}</title>
      </Helmet>
      <section title={data && data.title}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Image
            src={data ? `${API_URL}/${data.image}` : "/images/book.webp"}
            alt={data?.title}
            style={{ borderRadius: 8 }}
          />
        </div>
        <article title={data ? data.title : "TITLE"}>
          <h1 className="blog-title" style={{ letterSpacing: 2 }}>
            {data ? data.title : "TITLE"}
          </h1>
          <div className="creator-img-view">
            <div className="creator-wrapper">
              <div className="image-creator">
                <img src="/images/logo.png" alt="Logo KPF" width={"100%"} />
              </div>
              <div>
                <article>
                  <h4>Koperasi Pemasaran Fadillah</h4>
                  <time
                    dateTime={
                      data && data.updated_at
                        ? data.updated_at
                        : data
                        ? data.created_at
                        : new Date().toISOString()
                    }
                  >
                    {moment(
                      data && data.updated_at
                        ? data.updated_at
                        : data && data.created_at
                        ? data.created_at
                        : new Date()
                    ).format("DD MMMM YYYY")}
                  </time>
                </article>
              </div>
            </div>
            <div style={{ fontWeight: "bold" }}>
              <EyeFilled />{" "}
              <span style={{ paddingLeft: 6 }}>{data ? data.view : 0}</span>
            </div>
          </div>
          <div
            dangerouslySetInnerHTML={{ __html: data ? data.body : "" }}
            style={{
              lineHeight: 2,
              textAlign: "justify",
              marginTop: 50,
              letterSpacing: 1.1,
            }}
          />
        </article>
        <div style={{ marginTop: 30 }}>
          <p>
            <span style={{ color: "blue", fontWeight: "bold" }}>Tags</span> :{" "}
            {data && data.keyword}
          </p>
        </div>
        <div className="like-dislike-wrapper">
          <div className="like-items" onClick={() => onLike()}>
            <LikeFilled />
            {loading ? (
              <LoadingOutlined />
            ) : (
              <span>{data ? data.like : 0}</span>
            )}
          </div>
          <div className="dislike-items" onClick={() => onDislike()}>
            <DislikeFilled />
            {loading ? (
              <LoadingOutlined />
            ) : (
              <span>{data ? data.dislike : 0}</span>
            )}
          </div>
        </div>
        <div style={{ margin: "30px 0" }}>
          <div>Bagikan :</div>
          <div
            className="like-dislike-wrapper"
            style={{ alignItems: "center" }}
          >
            <a
              href={`https://www.threads.net/intent/post?text=https%3A%2F%2Fkpfi.co.id%2Fartikel%2Fkategori%2F${
                data ? data.Category.slug : "pengetahuan"
              }%2F${data ? data.slug : "slug"}`}
              style={{
                border: "1px solid #aaa",
                color: "black",
                padding: "2px 8px",
                borderRadius: 5,
                display: "flex",
                gap: 4,
                alignItems: "center",
                fontSize: 12,
              }}
            >
              <InstagramFilled />
              <span>Share</span>
            </a>
            <iframe
              src={`https://www.facebook.com/plugins/share_button.php?href=https%3A%2F%2Fkpfi.co.id%2Fartikel%2Fkategori%2F${
                data ? data.Category.slug : "pengetahuan"
              }%2F${
                data ? data.slug : "slug"
              }&layout&size&width=77&height=20&appId`}
              width="77"
              height="20"
              style={{
                border: "1px solid blue",
                borderRadius: 5,
                overflow: "hidden",
              }}
              scrolling="no"
              frameBorder="0"
              allowFullScreen={true}
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            ></iframe>
          </div>
        </div>
      </section>
      <section
        title="Artikel serupa"
        className="article-wrap"
        style={{ marginTop: 50 }}
      >
        {relevanData &&
          relevanData.map((e, i) => (
            <article key={i} className="article-item">
              <a
                href={`/artikel/kategori/${e.Category.slug}/${e.slug}`}
                target="_blank"
                title={e.title}
              >
                <img src={`${API_URL}/${e.image}`} />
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
      </section>
    </Spin>
  );
}
