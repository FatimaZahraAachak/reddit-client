import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import PostList from "../../components/PostList";

import {
    loadPosts,
    selectPost,
    selectLoadingPosts,
    selectfailedToLoad
} from "./postsSlice";

export default function Post() {
    const dispatch = useDispatch();
    const posts = useSelector(selectPost);
    const isLoading = useSelector(selectLoadingPosts);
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
    console.log('posts from redux:', posts);
    return <PostList posts={posts} />;




}