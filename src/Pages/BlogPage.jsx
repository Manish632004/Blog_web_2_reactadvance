import React, { useContext, useState , useEffect } from "react";
import { useLocation ,useNavigate} from "react-router-dom";
import Header from "../components/Header";
import { AppContext } from "../context/AppContext";
import BlogDetails from "../components/BlogDetails";
import { baseUrl } from "../baseUrl";

const BlogPage = () => {
    // const newBaseUrl ="https://codehelp-apis.vercel.app/api/";
    const [blog,setBlog]=useState(null);
    const[relatedblogs,setRealtedBlogs]= useState([]);
    const location = useLocation();
    const blogId = location.pathname.split("/").at(-1);
    const navigation = useNavigate();

    const{loading,setLoading}=useContext(AppContext);

    async function fetchRelatedBlogs(){
        setLoading(true);
        let url =`${baseUrl}?blogId=${blogId}`
        // let url =`${newBaseUrl}get-blog?blogId=${blogId}`;

        console.log("url is :",url)

        try{
            const response = await fetch(url);
            const data = await response.json();
            setBlog(data.blog)
            setRealtedBlogs(data.relatedblogs);
            // setLoading(false);
        }
        catch(error){
            console.log("Error aagya in blog id wali call ");
            setBlog(null);
            setRealtedBlogs([]);
        }
        setLoading(false);
    }

    useEffect(()=>{
        fetchRelatedBlogs();
    },[location.pathname])
    
    

    return <div>
        <Header/>
        <div>
            <button onClick={()=>navigation(-1)}>Back</button>
            {/* <h2>Blog {blogId}</h2> */}
        </div>
        {
            loading ? <p>Loading...</p> : (
            
                blog ? (
                    <div>
                        <BlogDetails posts={blog}/>
                        <h2>Related Blogs</h2>
                        {
                            relatedblogs.map((post)=>{
                                <div key={post.id}>
                                    <BlogDetails posts={post}/>
                                </div>

                            })
                        }
                    </div>
                ) : (
                    <div>
                        <p>Blog not found</p>
                    </div>
                )

            )
        }
    </div>;
};

export default BlogPage;
