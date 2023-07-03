import Posts from "@/components/Posts";
import PostSearch from "@/components/PostSearch";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
};

const Gallery = async () => {
  return (
    <>
      <h1>Gallery page</h1>
      <PostSearch />
      <Posts />
    </>
  );
};

export default Gallery;
