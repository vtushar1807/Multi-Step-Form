import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    formA:{
        academicsInfo: {
            degree: '',
            university: '',
            year: '',
            skill: '',
            experience: ''
    },
    }
}

export const AcademicsSliceReducer = createSlice({
    initialState,
    name:"AcademicsSliceReducer",
    reducers:{
        fillAcademics:(state, action)=>{
            state.formA.academicsInfo=action.payload;
            window.localStorage.setItem("academics", JSON.stringify(state.formA.academicsInfo));
            console.log(state.formA.academicsInfo);
            
        },

        restoreAcademics:(state)=>{
            const academicsStorage = JSON.parse(window.localStorage.getItem("academics"));
            state.formA.academicsInfo = academicsStorage ? academicsStorage : state.formA.academicsInfo;
        }
    }
})

export const {fillAcademics,restoreAcademics} = AcademicsSliceReducer.actions;