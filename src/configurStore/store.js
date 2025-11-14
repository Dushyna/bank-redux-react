import {createStore} from "redux";
import {accountReducer} from "../actions/accountReducer.js";

const initialState = {
    balance: 0,
}

export const store= createStore(accountReducer, initialState);