import { useDispatch, useSelector } from "react-redux";
import { selectSearchTerm, setSearchTerm } from "../features/posts/postsSlice";
export default function SearchBox() {
    const dispatch = useDispatch();
    const value = useSelector(selectSearchTerm);

    function onChange(e) {
        dispatch(setSearchTerm(e.target.value));
    }
    function onClear() {
        dispatch(setSearchTerm(""));
    }
    return (
        <div className="search">
            <input
                type="search"
                placeholder="Rechercher un post..."
                value={value}
                onChange={onChange}
                aria-label="Rechercher les posts" />
            {value && (
                <button type="button" onClick={onClear}>
                    Effacer
                </button>)
            }
        </div>
    );
}