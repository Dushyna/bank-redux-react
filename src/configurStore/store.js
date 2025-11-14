import {createStore} from "redux";
import {accountReducer} from "../reducer/accountReducer.js";

const initialState = {
    balance: 0,
    quote:'Winter is comming....'
}

export const store= createStore(accountReducer, initialState);