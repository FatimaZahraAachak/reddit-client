import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import PostList from "../../components/PostList";
import SearchBox from "../../components/SearchBox";

import {
    loadPosts,
    selectLoadingPosts,
    selectfailedToLoad,
    selectFilteredPosts,
    searchPosts,
    selectLoadingSearchPosts,
    selectFailedSearchPosts,
    selectSearchTerm
} from "./postsSlice";

export default function Post() {
    const dispatch = useDispatch();
    const isLoading = useSelector(selectLoadingPosts);
    const failed = useSelector(selectfailedToLoad);
    const posts = useSelector(selectFilteredPosts);
    const loadingSrch = useSelector(selectLoadingSearchPosts);
    const failedSrch = useSelector(selectFailedSearchPosts);
    const searchTerm = useSelector(selectSearchTerm);

    useEffect(() => {
        const q = String(searchTerm).trim();
        if (q.length === 0) {
            dispatch(loadPosts());
        } else {
            dispatch(searchPosts(q));
        }
    },[dispatch,searchTerm])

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
                {/* tu peux réessayer avec la dernière recherche */}
                <button onClick={() => dispatch(searchPosts(searchTerm))}>Réessayer</button>
            </div>
        );
    }
    console.log('posts from redux:', posts);
    return (
        <div>
            <SearchBox />
            <PostList posts={posts} />;

        </div>
    )





}