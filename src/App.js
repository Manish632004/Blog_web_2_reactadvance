import "./App.css";
import { useContext, useEffect } from "react";
import { AppContext } from "./context/AppContext";
import Header from "./components/Header";
import Blogs from "./components/Blogs";
import Pagination from "./components/Pagination";
import { Route, Routes, useLocation, useSearchParams } from "react-router-dom";
import Home from "./Pages/Home";
import BlogPage from "./Pages/BlogPage";
import TagPage from "./Pages/TagPage";
import CategoryPage from "./Pages/CategoryPage";
export default function App() {
  const { fetchBlogPosts } = useContext(AppContext);

  
  const [searchPharams,setSearchPharams] = useSearchParams();

  const location =useLocation();

  useEffect(() => {
    const page = searchPharams.get("page") ?? 1;

    if(location.pathname.includes("tags")){
      // iska matlab tag wala page show karna hai 

      const tag = location.pathname.split("/").at(-1).replaceAll("_"," ");

      fetchBlogPosts(Number(page),tag);
    }
    else if(location.pathname.includes("category")){
      const category = location.pathname.split("/").at(-1).replaceAll("_"," ");
      fetchBlogPosts(Number(page),null,category);
    }
    else{
      fetchBlogPosts(Number(page));
    }
  }, [location.pathname, location.search]);

  return (
    <Routes>

    <Route path="/" element={<Home/>} / >
    <Route path="/blog/:blogId" element={<BlogPage/>} / >
    <Route path="/tag/:tag" element={<TagPage/>} / >
    <Route path="/category/:category" element={<CategoryPage/>} />

  

    </Routes>
  );
}
