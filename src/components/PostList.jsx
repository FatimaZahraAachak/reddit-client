import React from "react";
import PostCard from "./PostCard";
import PostModal from "./PostModal";

export default function PostList({ posts }) {
    if (!Array.isArray(posts) || posts.length === 0) {
        return <p className="post-list">Aucun post pour le moment.</p>;
    }

    return (
        <div className="post-list">
            {posts.map((p) => (
                <PostCard key={p.id} post={p} />
            ))}
        </div>
    );
}
