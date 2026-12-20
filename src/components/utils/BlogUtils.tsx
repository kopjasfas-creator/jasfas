import { EyeOutlined } from "@ant-design/icons";
import { Image, Typography } from "antd";
import moment from "moment";
const { Paragraph } = Typography;
export const API_URL = "https://sipboss.kpfi.co.id";

export interface ICategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  is_active: boolean;
  Blog: IArticle[];
}
export interface IArticle {
  id: string;
  title: string;
  slug: string;
  image: string;
  description: string;
  body: string;
  view: number;
  like: number;
  dislike: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  keyword: string;
  Category: ICategory;
}

export const CategoryUtil = ({ data }: { data: ICategory }) => (
  <article className="relative w-[350px] h-[220px] rounded shadow-2xl">
    <Image
      src={API_URL + "/" + data.image}
      className="rounded"
      width={"100%"}
      height={"100%"}
    />
    <a href={"/blog/" + data.slug}>
      <div className="absolute w-full top-45 font-bold italic text-center bg-gradient-to-br from-orange-400 to-green-500 p-2 text-gray-100 drop-shadow-2xl shadow rounded hover:top-43 hover:scale-95">
        <h2>{data.name.toUpperCase()}</h2>
      </div>
    </a>
  </article>
);
export const ArticleUtil = ({ data }: { data: IArticle }) => (
  <a href={"/blog/" + data.Category.slug + "/" + data.slug}>
    <div className="w-[350px] bg-gradient-to-br from-orange-400 to-green-500 text-gray-200 rounded shadow-2xl">
      <div>
        <Image
          src={API_URL + "/" + data.image}
          className="rounded"
          width={"100%"}
        />
      </div>
      <div className="p-3">
        <p className="text-center font-bold">{data.title}</p>
        <Paragraph
          ellipsis={{
            rows: 2,
            expandable: "collapsible",
          }}
        >
          <p className="text-gray-200 my-2">{data.description}</p>
        </Paragraph>
        <div className="text-xs flex justify-between opacity-90">
          <div className="flex gap-2">
            <EyeOutlined />
            <p>{data.view}</p>
          </div>
          <p>
            {moment(data.updated_at || data.created_at).format("DD/MM/YYYY")}
          </p>
        </div>
      </div>
    </div>
  </a>
);
