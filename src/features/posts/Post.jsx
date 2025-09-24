import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import PostList from "../../components/PostList";

import {
    loadPosts,
    selectLoadingPosts,
    selectfailedToLoad,
    selectPosts,
    selectLoadingSearchPosts,
    selectFailedSearchPosts,
} from "./postsSlice";

export default function Post() {
    const dispatch = useDispatch();
    const isLoading = useSelector(selectLoadingPosts);
    const failed = useSelector(selectfailedToLoad);
    const posts = useSelector(selectPosts);
    const loadingSrch = useSelector(selectLoadingSearchPosts);
    const failedSrch = useSelector(selectFailedSearchPosts);

    useEffect(() => {
        dispatch(loadPosts());
    }, [dispatch])

    if (isLoading) return <p>chargement...</p>

    if (failed) {
        return (
            <div style={{ background: "#fee", padding: 12, borderRadius: 8 }}>
                <p>❌ Impossible de charger les posts.</p>
                <button onClick={() => dispatch(loadPosts())}>Réessayer</button>
            </div>
        );
    }
    if (loadingSrch) return <p>chargement des resultats de recherche...</p>
    if (failedSrch) {
        return (
            <div style={{ background: "#fee", padding: 12, borderRadius: 8 }}>
                <p>❌ Impossible de charger la recherche.</p>
            </div>
        );
    }
    console.log('posts from redux:', posts);
    return (
        <div>

            <PostList posts={posts} />

        </div>
    )





}