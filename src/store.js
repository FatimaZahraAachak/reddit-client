import { configureStore } from "@reduxjs/toolkit";
import postsReducer from "./features/posts/postsSlice.jsx";
import loginReducer from "./features/posts/loginSlice.jsx"



export default configureStore({
    reducer: {
        posts: postsReducer,
        login:loginReducer,
    }
})