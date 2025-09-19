import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    formAd:{
        addressInfo: {
            street: '',
            city: '',
            state: '',
            country: '',
            pincode: '',
    }
    }
}


export const AddressSliceReducer = createSlice({
    initialState,
    name:"AddressSliceReducer",
    reducers:{
        fillAddress:(state, action)=>{
            state.formAd.addressInfo=action.payload;
            window.localStorage.setItem("address", JSON.stringify(state.formAd.addressInfo));
            console.log(state.formAd.addressInfo);
        },
        restoreAddress:(state)=>{   
            const addressStorage = JSON.parse(window.localStorage.getItem("address"));
            state.formAd.addressInfo=addressStorage ? addressStorage:state.formAd.addressInfo;
        }
    }
})

export const {fillAddress, restoreAddress} = AddressSliceReducer.actions;