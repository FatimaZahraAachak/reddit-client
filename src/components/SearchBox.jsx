import { useDispatch, useSelector } from "react-redux";
import { setSearchTerm, setActiveCategory } from "../features/posts/postsSlice";
import { useState } from "react";

const CATEGORIES = ["all", "news", "funny", "pics", "technology"];

export default function SearchBox() {
    const dispatch = useDispatch();
    const [inputValue, setInputValue] = useState("");
    const [category, setCategory] = useState("all");

    function handleChange(e) {
        setInputValue(e.target.value);
    }
    function handleCategoryChange(e) {
        setActiveCategory(e.target.value);
    }

    function onSubmit(e) {
        e.preventDefault();
        const q = inputValue.trim();
        if (!q) return;
        dispatch(setSearchTerm(q));
        dispatch(setActiveCategory(category));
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
            <select name="category"
                value={category}
                onChange={handleCategoryChange}
                aria-label="choisir une catégorie"
            >
                {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                        {cat}
                    </option>
                ))}

            </select>
            <button type="submit">
                chercher
            </button>

        </form>
    );
}