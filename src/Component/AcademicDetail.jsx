import { useFormik } from "formik";
import * as Yup from "yup";
import { incrementStep, decrementStep, storeCurrentStep } from "../Store/formReducer";
import { fillAcademics, restoreAcademics } from "../Store/academicsReducer";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";


export const AcademicDetail = () => {

  const AcademicsValues = useSelector((store) => store.academicsRed.formA.academicsInfo);
  const dispatch = useDispatch();

  useEffect(() => { dispatch(restoreAcademics()) }, []);

  const formik = useFormik({
    initialValues: {
      degree: AcademicsValues.degree ? AcademicsValues.degree : "",
      university: AcademicsValues.university ? AcademicsValues.university : "",
      year: AcademicsValues.year ? AcademicsValues.year : "",
      skill: AcademicsValues.skill ? AcademicsValues.skill : "",
      experience: AcademicsValues.experience ? AcademicsValues.experience : "",
    },

    validationSchema: Yup.object().shape({
      degree: Yup.string().oneOf(["10th", "12th", "UG", "PG"]).required("*Required"),
      university: Yup.string().required("*Required"),
      year: Yup.number().required("*Required").max(new Date().getFullYear(), "*Year of passing cannot be of future").min(1980, "Year of passing must be between 1980-2025"),
      skill: Yup.string().required("*Required"),
      experience: Yup.number(),
    }),
    enableReinitialize: true,

    validateOnChange: false,

    onSubmit: (values) => {
      dispatch(fillAcademics(values));
      dispatch(incrementStep());
      dispatch(storeCurrentStep());
      console.log("Form Submitted");
    },
  });

  return (
    <div className="form-container">
      <div className="step-header">
        <h2>Academic Details</h2>        
      </div>

      <form onSubmit={formik.handleSubmit}>
        <div className="row">
          <div className="col-md-6">
            <div className="form-group">
              <label htmlFor="degreeId">Highest Degree</label>
              <select name="degree" id="degreeId" className="form-select" {...formik.getFieldProps("degree")}>
                <option value="">Please Select Degree</option>
                <option value="10th">10th Grade</option>
                <option value="12th">12th Grade</option>
                <option value="UG">Undergraduate</option>
                <option value="PG">Postgraduate</option>
              </select>
              {formik.touched.degree && formik.errors.degree ? (<div className="error-message">{formik.errors.degree}</div>) : null}
            </div>
          </div>

          <div className="col-md-6">
            <div className="form-group">
              <label htmlFor="yearId">Year of Passing</label>
              <input type="number" name="year" id="yearId" className="form-control" placeholder="e.g. 2020" {...formik.getFieldProps("year")} />
              {formik.touched.year && formik.errors.year ? (<div className="error-message">{formik.errors.year}</div>) : null}
            </div>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="universityId">University/Institution Name</label>
          <input type="text" name="university" id="universityId" className="form-control" placeholder="Enter your university or institution name" {...formik.getFieldProps("university")} />
          {formik.touched.university && formik.errors.university ? (<div className="error-message">{formik.errors.university}</div>) : null}
        </div>

        <div className="form-group">
          <label htmlFor="skillId">Skills</label>
          <input type="text" name="skill" id="skillId" className="form-control" placeholder="e.g. JavaScript, Python, React, etc." {...formik.getFieldProps("skill")} />
          {formik.touched.skill && formik.errors.skill ? (<div className="error-message">{formik.errors.skill}</div>) : null}
        </div>

        <div className="form-group">
          <label htmlFor="experienceId">Work Experience (in years) <span className="optional-indicator">Optional</span></label>
          <input type="number" name="experience" id="experienceId" className="form-control" placeholder="Enter years of experience" {...formik.getFieldProps("experience")} />
        </div>

        <div className="btn-group space-between">
          <button type="button" className="btn-custom btn-secondary-custom" onClick={() => { dispatch(decrementStep()); dispatch(storeCurrentStep()); }}>← Previous</button>
          <button type="submit" className="btn-custom btn-danger-custom">Review Details →</button>
        </div>
      </form>
    </div>
  );
};