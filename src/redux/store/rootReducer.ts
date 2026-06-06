import { combineReducers } from "@reduxjs/toolkit";
import productSlice from "../guest-slice/product.slice";

const rootReducer = combineReducers({
  productSlice
})

export default rootReducer