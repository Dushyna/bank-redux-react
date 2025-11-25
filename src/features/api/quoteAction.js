import {createAsyncThunk} from "@reduxjs/toolkit";

export const fetchQuote = createAsyncThunk(
     'quote/fetch',
         async ()=> {
         const response = await fetch('https://api.gameofthronesquotes.xyz/v1/random', {})
             const data = await response.json();
         return data.sentence;
         }
 )

// export const fetchQuote = () => {
//
//     return dispatch => {
//         dispatch(putQuote('Loading...'));
//         fetch('https://api.gameofthronesquotes.xyz/v1/random')
//             .then(res => res.json())
//             .then(data => dispatch(put Quote(data.sentence)))
//             .catch(() => dispatch(putQuote('Error fetching quote.')));
//     }
// }