import { createSlice } from "@reduxjs/toolkit";

const prodSlice = createSlice({
    name: "prod",
    initialState: {
        link:  "https://newskillbridge-production.up.railway.app"
    }
});

export default prodSlice.reducer;