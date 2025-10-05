import SearchBox from "../components/SearchBox"
import { FaReddit } from "react-icons/fa"
import Post from "../features/posts/post"
export default function PostsPage() {
    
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
