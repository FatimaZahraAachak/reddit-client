import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import PostList from "../../components/PostList";
import { selectToken } from "./loginSlice";

import {
    loadPosts,
    selectLoadingPosts,
    selectfailedToLoad,
    selectPosts,
    selectLoadingSearchPosts,
    selectFailedSearchPosts,
    searchPosts,
} from "./postsSlice";

export default function Post() {
    const dispatch = useDispatch();
    const isLoading = useSelector(selectLoadingPosts);
    const failed = useSelector(selectfailedToLoad);
    const posts = useSelector(selectPosts);
    const loadingSrch = useSelector(selectLoadingSearchPosts);
    const failedSrch = useSelector(selectFailedSearchPosts);
    const token = useSelector(selectToken);
    useEffect(() => {
        function syncFromUrl() {
            const currentUrl = new URL(window.location);
            const searchQuery = currentUrl.searchParams.get("search");
            if (searchQuery) {
                // si on a un param "search", on lance la recherche correspondante
                dispatch(searchPosts({ searchTerm: searchQuery,token }));
            } else {
                // sinon on charge le feed "best"
                dispatch(loadPosts(token));
            }

        }
        // 1) exécute une fois au montage (page chargée directement avec ?search=...)
        syncFromUrl();

        // 2) écoute popstate pour back/forward
        window.addEventListener("popstate", syncFromUrl);
        return () => window.removeEventListener("popstate", syncFromUrl);
    }, [dispatch])

    if (isLoading) return <p>chargement...</p>

    if (failed) {
        return (
            <div style={{ background: "#fee", padding: 12, borderRadius: 8 }}>
                <p>❌ Impossible de charger les posts.</p>
                <button onClick={() => dispatch(loadPosts(token))}>Réessayer</button>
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