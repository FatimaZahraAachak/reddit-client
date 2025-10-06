import { useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import { searchPosts } from "../features/posts/postsSlice";
import { useNavigate } from "react-router-dom";

const CATEGORIES = ["all", "news", "funny", "pics", "technology"];

export default function SearchBox() {
    const dispatch = useDispatch();
    const [inputValue, setInputValue] = useState("");
    const [category, setCategory] = useState("all");
    const token = localStorage.getItem("token");
    const navigate = useNavigate();

    // === AJOUT : pré-remplir l'input + le select depuis l'URL au montage ===
    useEffect(() => {
        const currentUrl = new URL(window.location);
        const searchFromUrl = currentUrl.searchParams.get("search");
        // si l'URL contient des valeurs, on pré-remplit les states locaux
        setInputValue(searchFromUrl);
    }, []); // <- s'exécute une seule fois au montage


    function handleChange(e) {
        setInputValue(e.target.value);
    }
    function handleCategoryChange(e) {
        setCategory(e.target.value);
    }

    function onSubmit(e) {
        e.preventDefault();
        const q = inputValue.trim();
        if (!q) return;
        dispatch(searchPosts({ searchTerm: inputValue, category }))
        const currentUrl = new URL(window.location);
        currentUrl.searchParams.set("search", inputValue);
        window.history.pushState({}, "", currentUrl);
    }
    const handleLogOut = () => {

        localStorage.removeItem("token");
        navigate("/");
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
                {token && <button onClick={handleLogOut}> log out </button>}

            </form>
        );
    }