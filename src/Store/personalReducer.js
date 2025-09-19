import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    formP:{
        personalInfo: {
            fname: '', 
            lname: '',
            email: '',
            phone: '',
            dob: '',
            gender: '',
    }
}
}

console.log(initialState.formP.personalInfo.fname);

export const PersonalSliceReducer = createSlice({
    
        initialState,
        name:"PersonalSliceReducer",
        reducers:{
            fillPersonal:(state, action)=>{
                state.formP.personalInfo=action.payload;
                window.localStorage.setItem("personal", JSON.stringify(state.formP.personalInfo));
                console.log(action.payload.fname);
                
            },
            restorePersonal:(state)=>{
                const personalStorage = JSON.parse(window.localStorage.getItem("personal"));
                state.formP.personalInfo=personalStorage ? personalStorage:state.formP.personalInfo;
            }
        }

})

export const {fillPersonal, restorePersonal} = PersonalSliceReducer.actions;