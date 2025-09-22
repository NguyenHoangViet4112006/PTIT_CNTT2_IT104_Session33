import { combineReducers } from "redux";
import { cartReducer } from "./cart";
import { listProductsReducer } from "./productList";

export const rootReducer = combineReducers({
    listProducts: listProductsReducer,
    cart: cartReducer,
});