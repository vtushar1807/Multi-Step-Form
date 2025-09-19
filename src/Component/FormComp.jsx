import { useFormik, validateYupSchema } from "formik";
import * as Yup from "yup";

import { PersonalDetail } from "./PersonalDetail";
import AddressDetail from "./AddressDetail";
import { AcademicDetail } from "./AcademicDetail";
import { useSelector, useDispatch } from "react-redux";
import { ReviewSubmit } from "./ReviewSubmit";
import { useEffect } from "react";
import { restoreCurrentStep } from "../Store/formReducer";

export const FormComp = () => {
  const dispatch = useDispatch();
  const currentStepValue = useSelector((store) => store.currentStepRed.form.currentStep);

  useEffect(() => {
    dispatch(restoreCurrentStep());
  }, []);

  const getProgressWidth = () => {
    return `${(currentStepValue / 4) * 100}%`;
  };


  return (
    <>
      <div style={{ textAlign: "center", marginBottom: "30px" }}>

        <div className="step-counter">Step {currentStepValue} of 4</div>
        <div className="progress-container"> 
          <div className="progress-bar-custom">
           <div className="progress-fill" style={{ width: getProgressWidth() }}></div>
           </div>
          </div>

      </div>

      {currentStepValue===1 ?<PersonalDetail /> : currentStepValue===2 ?<AddressDetail />:currentStepValue===3 ?<AcademicDetail />:<ReviewSubmit />}
    </>
  );
};