import { Input, Pagination, Spin } from "antd";
import { Helmet } from "react-helmet";
import { API_URL, CategoryUtil, ICategory } from "./components/utils/BlogUtils";
import { useEffect, useState } from "react";
import ScrollAnimation from "react-animate-on-scroll";

export default function Blog() {
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState<string>();
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [resData, setData] = useState<ICategory[]>([]);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const result = await fetch(`${API_URL}/api/article?page=${page}`);
      const res = await result.json();
      const { data, total } = res;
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
      setTotal(total);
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
        <title>Blog | KOPJASFAS</title>
      </Helmet>
      <Spin spinning={loading}>
        <section
          title="Daftar Kategori Artikel KOPJASFAS"
          className="pageLayout p-3 bg-gradient-to-br from-orange-100 to-green-100 sm:px-32"
        >
          <ScrollAnimation
            animateIn="flipInY"
            animateOut="flipOutY"
            initiallyVisible={true}
          >
            <div className="my-8 mt-22 font-bold text-center text-2xl italic">
              <h1>Categories</h1>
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
            {resData.map((d, i) => (
              <ScrollAnimation
                key={i}
                delay={i * 100}
                animateIn="bounceInLeft"
                initiallyVisible={true}
              >
                <CategoryUtil data={d} />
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
