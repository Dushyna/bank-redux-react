import {createSlice} from "@reduxjs/toolkit";
import {fetchQuote} from "../api/quoteAction.js";

const quoteSlice = createSlice({
    name: "quote",
    initialState: 'Winter is comming...',
    reducers: {},
   extraReducers: builder => {
        builder
            .addCase(fetchQuote.pending, ()=> 'Loading...')
            .addCase(fetchQuote.rejected, ()=> 'Error...')
            .addCase(fetchQuote.fulfilled, (state, action)=> action.payload)
   },
})
export default quoteSlice.reducer;