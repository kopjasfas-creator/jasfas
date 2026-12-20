import { ArrowRightOutlined, CalendarOutlined, EyeOutlined } from "@ant-design/icons";
import { Image } from "antd";
import moment from "moment";
import { Link } from "react-router-dom";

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
  <Link
    to={"/blog/" + data.slug}
    className="group flex flex-col w-full sm:w-[350px] rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
  >
    <div className="relative h-48 overflow-hidden bg-slate-100">
      <Image
        src={API_URL + "/" + data.image}
        alt={data.name}
        preview={false}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        width="100%"
        height="100%"
      />
    </div>
    <div className="p-5 flex items-center justify-between gap-3">
      <div className="min-w-0">
        <h2 className="font-extrabold text-slate-900 text-base truncate group-hover:text-emerald-700 transition-colors">
          {data.name.toUpperCase()}
        </h2>
        {data.description && (
          <p className="text-xs text-slate-500 mt-1 line-clamp-2">
            {data.description}
          </p>
        )}
      </div>
      <span className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
        <ArrowRightOutlined />
      </span>
    </div>
  </Link>
);

export const ArticleUtil = ({ data }: { data: IArticle }) => (
  <Link
    to={"/blog/" + data.Category.slug + "/" + data.slug}
    className="group flex flex-col justify-between w-full sm:w-[350px] rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
  >
    <div>
      <div className="h-48 overflow-hidden bg-slate-100">
        <Image
          src={API_URL + "/" + data.image}
          alt={data.title}
          preview={false}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          width="100%"
          height="100%"
        />
      </div>
      <div className="p-5">
        <h3 className="font-extrabold text-slate-900 text-base leading-snug mb-2 line-clamp-2 group-hover:text-emerald-700 transition-colors">
          {data.title}
        </h3>
        <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
          {data.description}
        </p>
      </div>
    </div>

    <div className="px-5 py-3.5 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between text-xs text-slate-500 font-medium">
      <span className="inline-flex items-center gap-1.5">
        <EyeOutlined className="text-emerald-600" />
        <span>{data.view}</span>
      </span>
      <span className="inline-flex items-center gap-1.5">
        <CalendarOutlined className="text-emerald-600" />
        <span>
          {moment(data.updated_at || data.created_at).format("DD/MM/YYYY")}
        </span>
      </span>
    </div>
  </Link>
);
