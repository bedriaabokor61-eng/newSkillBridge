import { createSlice } from "@reduxjs/toolkit";

const productionSlice = createSlice({
    name: "prod",
    initialState: {
        link: "http://localhost:4000"
    }
});

export default productionSlice.reducer;