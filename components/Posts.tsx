"use client";
import { getAllPosts } from "@/services/getPosts";
// import { shallow } from "zustand/shallow";
// import { usePosts } from "@/store";
import Link from "next/link";
import useSWR from "swr";
// import React, { useEffect } from "react";

const Posts = () => {
  const { data: posts, isLoading } = useSWR("posts", getAllPosts);
  //   const [posts, loading, getAllPosts] = usePosts(
  //     (state) => [state.posts, state.loading, state.getAllPosts],
  //     shallow
  //   );

  //   useEffect(() => {
  //     getAllPosts();
  //   }, [getAllPosts]);

  return isLoading ? (
    <h3>Loading...</h3>
  ) : (
    <ul>
      {posts.map((post: any) => {
        return (
          <li key={post.id}>
            <Link href={`/gallery/${post.id}`}>{post.title}</Link>
          </li>
        );
      })}
    </ul>
  );
};
export default Posts;
