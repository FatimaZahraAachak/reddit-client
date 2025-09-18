import { configureStore } from "@reduxjs/toolkit";
import postsReducer from "./features/posts/postsSlice.jsx";


export default configureStore({
    reducer: {
        posts: postsReducer,
    }
})