import { createSlice } from "@reduxjs/toolkit";

export type UserType = "admin" | "user";

interface AuthState{
    userType: UserType
}

const initialState: AuthState = {
    userType: "admin"
}

const authSlice = createSlice({
    name: "authSlice",
    initialState,
    reducers: {
        toggleUserType: (state) => {
            state.userType = state.userType === "admin" ? "user" : "admin"
        }
    }
})

export const { toggleUserType } = authSlice.actions;
export default authSlice.reducer;