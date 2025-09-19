import { createSlice } from "@reduxjs/toolkit";

const initialState = {


  form:{

    currentStep:1,

  }

}

export const FormSliceReducer = createSlice({
        initialState,
        name:"FormSliceReducer",
        reducers:{
                incrementStep:(state)=>{
                        state.form.currentStep<4 ? state.form.currentStep++:null;
                },

                 decrementStep:(state)=>{
                        state.form.currentStep>1 ? state.form.currentStep--:null;
                },
                resetForm:(state)=>{
                        state.form.currentStep=1;
                        window.location.reload();
                        localStorage.clear();
                },
                storeCurrentStep:(state)=>{
                        window.localStorage.setItem("currentStep", JSON.stringify(state.form.currentStep));
                },
                restoreCurrentStep:(state)=>{
                        const currentStepStorage = JSON.parse(window.localStorage.getItem("currentStep"));
                        state.form.currentStep=currentStepStorage?currentStepStorage:state.form.currentStep;
                },
                editPersonal:(state)=>{
                        state.form.currentStep=1;
                },
                editAddress:(state)=>{
                        state.form.currentStep=2;
                },
                editAcademics:(state)=>{
                        state.form.currentStep=3;
                }
        }
       
})
export const {incrementStep, decrementStep, resetForm, storeCurrentStep, restoreCurrentStep, editPersonal, editAcademics,editAddress} = FormSliceReducer.actions;