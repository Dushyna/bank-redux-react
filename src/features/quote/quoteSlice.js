import {createSlice} from "@reduxjs/toolkit";

const quoteSlice = createSlice({
    name: "quote",
    initialState: 'Winter is comming...',
    reducers: {
        putQuote: (state, action) => action.payload,
    }
})
export const {putQuote} = quoteSlice.actions;
export default quoteSlice.reducer;