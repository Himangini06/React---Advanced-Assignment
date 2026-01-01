import { configureStore } from "@reduxjs/toolkit";
import userreducer from "./reducer";
import counterreducer from "./counterSlice"


 export const store = configureStore(
    {reducer : {
        userdata : userreducer,
        counter: counterreducer,
    }}
 )