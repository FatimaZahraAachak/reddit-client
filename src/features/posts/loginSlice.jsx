import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const generatToken = createAsyncThunk(
    'login/userLogin',
    async (code) => {
        try {
            const response = await fetch("http://localhost:3000/exchange-reddit-code", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    code
                })
            });
            if (!response.ok) {
                throw new Error("Erreur API Reddit");
            }
            const json = await response.json();
            const token = json.access_token;
            localStorage.setItem("token", token);
            return token;
        } catch (error) {
            console.error(error);
        }

    }
)





export const loginSlice = createSlice({
    name: "login",
    initialState: {
        token: null,
        
    },

})
export const selectToken = (state) => state.login.token;

export default loginSlice.reducer;
