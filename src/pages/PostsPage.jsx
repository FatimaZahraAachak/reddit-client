import SearchBox from "../components/SearchBox"
import { FaReddit } from "react-icons/fa"
import Post from "../features/posts/post"
import { useNavigate } from "react-router-dom"
import { useEffect } from "react"

export default function PostsPage() {

    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    useEffect(() => {
        if (!token) {
            navigate("/")
        }
    },[token,navigate])
    
    return (
        <div>
            <header className="app-header">
                <div className="brand">
                    <FaReddit size={32} color="#ff4500" />
                    <h1>Reddit Minimal</h1>
                </div>
                <SearchBox />
            </header>
            <main className="container">
                <Post />
            </main>
        </div>
    )
}
