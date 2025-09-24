import React from "react";
import PostModal from "./PostModal";
export default function ({ post }) {
    return (
        <article className="post-card">
            {post.imageUrl && (
                <div className="post-card__media">
                    <img src={post.imageUrl} alt={post.title} loading="lazy" />
                </div>
            )}
            <div className="post-card__body">
                <h3 className="post-card__title">{post.title}</h3>
                <p className="post-card__meta">by {post.author} • ⭐ {post.score}</p>
                {post.content && <p className="post-card__content">{post.content}</p>}
                {post.permalink && <a className="post-card__link" href={`https://reddit.com${post.permalink}`} target="_blank" rel="noreferrer">Ouvrir sur Reddit</a>}
            </div>
            <PostModal post={post} />
        </article>
    );

}