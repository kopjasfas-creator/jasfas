import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CopyrightCircleOutlined } from "@ant-design/icons";
import "animate.css/animate.compat.css";
import Homepage from "../Homepage";
import MenuLayout from "./MenuLayout";
import About from "../About";
import Product from "../Product";
import Partner from "../Partner";
import Contact from "../Contact";
import Blog from "../Blog";
import BlogCategory from "../BlogCategory";
import Article from "../Article";

export default function Layout() {
  return (
    <BrowserRouter>
      <MenuLayout />
      <div className="min-h-[575px]">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/about" element={<About />} />
          <Route path="/product" element={<Product />} />
          <Route path="/partner" element={<Partner />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogCategory />} />
          <Route path="/blog/:slug/:slug" element={<Article />} />
          <Route
            path="/*"
            element={
              <div className="pt-[40vh] text-center font-bold text-2xl">
                <h1 className="opacity-50 text-red-500 mb-5">Page Not Found</h1>
                <a
                  href="/"
                  className="p-3 text-sm mt-8 bg-blue-500 text-gray-100 rounded shadow hover:bg-blue-600"
                >
                  Back to homepage
                </a>
              </div>
            }
          />
        </Routes>
      </div>
      <div className="flex gap-2 text-xs p-2 bg-gradient-to-br from-gray-50 to-gray-100 opacity-60 font-bold">
        <span>
          Copyright <CopyrightCircleOutlined /> By
        </span>
        <span>KOPJASFAS 2025</span>
      </div>
    </BrowserRouter>
  );
}
