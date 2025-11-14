import {DEPOSIT, WITHDRAW} from "./accaountActions.js";

export const accountReducer = (state, action) => {
 /*
 type State = {
 balance: number,
 owner: string,
 accNumber:number
 }
  */

    switch (action.type) {
        case DEPOSIT:
            return {...state, balance: state.balance + action.payload};
        case WITHDRAW:
            return {...state, balance: state.balance >= action.payload? state.balance - action.payload : state.balance};

        default:
            return state;

    }
}