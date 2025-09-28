import React from "react";
import { NavLink } from "react-router-dom";

const BlogDetails = ({post}) => {
    return (
    <div className="mt-[20px]">
        <NavLink to={`/blog/${post.id}`}>
        <span>{post.title}</span>
        </NavLink>
        <p>
            By 
            <span>{post.author}</span>
            on{""}
            <NavLink to={`/category/${post.category.replaceAll("-","_")}`}>
            <span>{post.category}</span>
            </NavLink>
        </p>
        <p>
            Posted on {post.date}
        </p>
        <p>{post.content}</p>
        <div>
            {
                post.tags.map((tag,index)=>(
                    <NavLink key={index} to={`/tag/${tag.replaceAll("-","_")}`}>
                    <span>{`#${tag}`}</span>
                    </NavLink>
                ))
            }
        </div>
    </div>
    );
};

export default BlogDetails;
