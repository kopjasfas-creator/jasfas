import { LoadingOutlined } from "@ant-design/icons";
import { Divider, Pagination, Spin } from "antd";
import { useEffect, useState } from "react";
import { API_URL, DataCategory } from "../data";

export default function MainBlog() {
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [data, setData] = useState<DataCategory[]>([]);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const result = await fetch(`${API_URL}/api/article?page=${page}`);
      const res = await result.json();
      const { data, total } = res;
      setData(data);
      setTotal(total);
      setLoading(false);
    })();
  }, [page]);

  return (
    <Spin spinning={loading} indicator={<LoadingOutlined />}>
      <section title="Daftar kategori KPF Artikel">
        <h1 className="title">KATEGORI ARTIKEL</h1>
        <div className="data-category">
          <div className="category-wrap">
            {data &&
              data.map((e, i) => (
                <article key={i} title={e.name} className="category-item">
                  <a href={`/artikel/kategori/${e.slug}`} target="_blank">
                    <img
                      src={`${API_URL}/${e.image}`}
                      alt={e.name}
                      className="category-image"
                      style={{ borderRadius: 5 }}
                    />
                    <div className="category-name">
                      <h2>{e.name}</h2>
                    </div>
                  </a>
                </article>
              ))}
          </div>
          <Pagination
            align="center"
            pageSize={10}
            total={total}
            onChange={(page, pageSize) => {
              setPage(page);
            }}
          />
        </div>
      </section>
      <Divider />
    </Spin>
  );
}
