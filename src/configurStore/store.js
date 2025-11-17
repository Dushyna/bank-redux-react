import {applyMiddleware, createStore} from "redux";
import {accountReducer} from "../reducer/accountReducer.js";
import {loggerEnhancer} from "../enhanser/loggerEnhancer.js";
import {thunkEnhancer} from "../enhanser/thunkEnhancer.js";

const initialState = {
    balance: 0,
    quote:'Winter is comming....'
}

export const store= createStore(accountReducer, initialState,
    applyMiddleware(thunkEnhancer, loggerEnhancer));