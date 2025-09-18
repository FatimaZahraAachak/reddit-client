import React from "react";
export default function ({ post }) {
    return (
        <article style={{ border: "1px solid #eee", borderRadius: 12, padding: 16, marginBottom: 12 }}>
            <h3 style={{ marginTop: 0 }}>{post.title}</h3>
            {post.author && <p style={{ opacity: 7, margin: "4px 0" }} >by {post.author} </p>}
            {post.content && <p> {post.content} </p>}
            {post.imageUrl && (
                <div style={{ width: "100%", aspectRatio: "16/9", background: "#0e172a", overflow: "hidden" }}>
                    <img
                        src={post.imageUrl}           // 🟢 l'URL préparée par transformPost
                        alt={post.title}              // 🟢 accessibilité (texte alternatif)
                        loading="lazy"                // 🟢 perf : charge quand visible
                        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                </div>
            )}
            {post.score && <p> {post.score} </p>}
            {post.permalink && (
                <a href={`https://reddit.com${post.permalink}`} target="_blank" rel="noreferrer">
                    Ouvrir sur Reddit
                </a>
            )}


        </article>
    );

}