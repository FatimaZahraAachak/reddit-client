import { useDispatch, useSelector } from "react-redux";
import { selectSearchTerm, setSearchTerm, searchPosts } from "../features/posts/postsSlice";
export default function SearchBox() {
    const dispatch = useDispatch();
    const value = useSelector(selectSearchTerm);

    function onSubmit(e) {
        e.preventDefault();
        const q = e.target.elements.search.value.trim();
        if (!q) return;
        dispatch(setSearchTerm(q));
        dispatch(searchPosts(q));
    }
    return (
        <form className="search" onSubmit={onSubmit}>
            <input
                type="search"
                name="search"
                placeholder="Rechercher un post..."
                defaultValue={value}
                aria-label="Rechercher les posts" />
            <button type="submit">
                Effacer
            </button>

        </form>
    );
}