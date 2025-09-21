import { useDispatch, useSelector } from "react-redux";
import { selectSearchTerm, setSearchTerm, searchPosts } from "../features/posts/postsSlice";
import { useState } from "react";
export default function SearchBox() {
    const dispatch = useDispatch();
    const [inputValue, setInputValue] = useState("");

    function handleChange(e) {
        setInputValue(e.target.value);

    }

    function onSubmit(e) {
        e.preventDefault();
        const q = inputValue.trim();
        if (!q) return;
        dispatch(setSearchTerm(q));
    }
    return (
        <form className="search" onSubmit={onSubmit}>
            <input
                type="search"
                name="search"
                placeholder="Rechercher un post..."
                value={inputValue}
                onChange={handleChange}
                aria-label="Rechercher les posts" />
            <button type="submit">
                Effacer
            </button>

        </form>
    );
}