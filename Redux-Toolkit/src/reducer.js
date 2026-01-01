import { createSlice } from "@reduxjs/toolkit";
import {users} from "./data"


const userSlice = createSlice({
    name : 'userdetails',
    initialState: users,
    reducers: {
        add: (state,action)=>{
            // console.log(state) //Proxy(Array) {0: {…}}
            // console.log (action) //{type: 'userdetails/add', payload: {…}}
            state.push(action.payload)
        },
        deluser : (state, action)=>{
            return state.filter(user=> user.id !==action.payload.id)
        },

        update : (state, action)=>{
            console.log(action.payload)

           const {id, email, password} = action.payload;

           const index =  state.find(user=>user.id==id)
           
           if(index)
           {
            index.email = email;
            index.password = password
           }

        }
    }
})

export const {add, deluser, update} = userSlice.actions;
export default userSlice.reducer