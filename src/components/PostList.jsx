import React from "react";
import PostCard from "./PostCard";

export default function PostList({ posts }) {
    if (!posts || posts.length === 0) {
        return <p className="post-list"> aucun post pour le moment</p>
    }
    return posts.map((p) => <PostCard key={p.id} post={p} />);
}