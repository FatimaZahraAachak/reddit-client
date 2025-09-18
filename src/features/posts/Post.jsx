import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import PostList from "../../componenets/PostList";

import {
    loadPosts,
    selectPost,
    selectLoading,
    selectfailedToLoad
} from "./postsSlice";

export default function Post() {
    const dispatch = useDispatch();
    const posts = useSelector(selectPost);
    const isLoading = useSelector(selectLoading);
    const failed = useSelector(selectfailedToLoad);

    useEffect(() => {
        dispatch(loadPosts());
    }, [dispatch]);

    if (isLoading) return <p>chargement...</p>
    
    if (failed) {
        return (
            <div style={{ background: "#fee", padding: 12, borderRadius: 8 }}>
                <p>❌ Impossible de charger les posts.</p>
                <button onClick={() => dispatch(loadPosts())}>Réessayer</button>
            </div>
        );
    }
    return <PostList posts={posts} />;




}