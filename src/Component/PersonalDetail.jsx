import { useFormik } from "formik";
import * as Yup from "yup";
import { incrementStep, storeCurrentStep } from "../Store/formReducer";
import { useDispatch, useSelector } from "react-redux";
import { fillPersonal, restorePersonal } from "../Store/personalReducer.js";
import { useEffect } from "react";

export const PersonalDetail = () => {
  const dispatch = useDispatch();

  const PersonalValues = useSelector((store) => store.personalRed.formP.personalInfo);
  useEffect(() => { dispatch(restorePersonal()) }, []);

  const formik = useFormik({
    initialValues: {
      fname: PersonalValues.fname ? PersonalValues.fname : "",
      lname: PersonalValues.lname ? PersonalValues.lname : "",
      email: PersonalValues.email ? PersonalValues.email : "",
      phone: PersonalValues.phone ? PersonalValues.phone : "",
      dob: PersonalValues.dob ? PersonalValues.dob : "",
      gender: PersonalValues.gender ? PersonalValues.gender : "",
    },

    enableReinitialize: true,
    validateOnChange: false,

    validationSchema: Yup.object().shape({
      fname: Yup.string().required("*Required").min(2, "First name is too short"),
      lname: Yup.string().required("*Required"),
      email: Yup.string().required("*Required").email("Enter a valid email"),
      phone: Yup.string().required("*Required").length(10, "Phone should be of 10 digit"),
      dob: Yup.date().required("*Required").max(new Date(), "Date must be of past"),
      gender: Yup.string().oneOf(["male", "female", "others"]).required("*Required"),
    }),

    onSubmit: (values) => {
      dispatch(fillPersonal(values));
      dispatch(incrementStep());
      dispatch(storeCurrentStep());
      console.log("Form Submitted");
    },
  });

  return (
    <div className="form-container">
      <div className="step-header">
        <h2>Personal Details</h2>
      </div>

      <form onSubmit={formik.handleSubmit}>
        <div className="row">
          <div className="col-md-6">
            <div className="form-group">
              <label htmlFor="fnameId">First Name</label>
              <input type="text" name="fname" id="fnameId" className="form-control" placeholder="Enter your first name" {...formik.getFieldProps("fname")} />
              {formik.touched.fname && formik.errors.fname ? (<div className="error-message">{formik.errors.fname}</div>) : null}
            </div>
          </div>

          <div className="col-md-6">
            <div className="form-group">
              <label htmlFor="lnameId">Last Name</label>
              <input type="text" name="lname" id="lnameId" className="form-control" placeholder="Enter your last name" {...formik.getFieldProps("lname")} />
              {formik.touched.lname && formik.errors.lname ? (<div className="error-message">{formik.errors.lname}</div>) : null}
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6">
            <div className="form-group">
              <label htmlFor="emailId">Email Address</label>
              <input type="email" name="email" id="emailId" className="form-control" placeholder="Enter your email address" {...formik.getFieldProps("email")} />
              {formik.touched.email && formik.errors.email ? (<div className="error-message">{formik.errors.email}</div>) : null}
            </div>
          </div>

          <div className="col-md-6">
            <div className="form-group">
              <label htmlFor="phoneId">Phone Number</label>
              <input type="tel" name="phone" id="phoneId" className="form-control" placeholder="Enter your phone number" {...formik.getFieldProps("phone")} />
              {formik.touched.phone && formik.errors.phone ? (<div className="error-message">{formik.errors.phone}</div>) : null}
            </div>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="dobId">Date of Birth</label>
          <input type="date" name="dob" id="dobId" className="form-control" {...formik.getFieldProps("dob")} />
          {formik.touched.dob && formik.errors.dob ? (<div className="error-message">{formik.errors.dob}</div>) : null}
        </div>

        <div className="form-group">
          <label>Gender</label>
          <div className="radio-group">
            <div className="radio-item">
              <input type="radio" name="gender" value="male" onChange={formik.handleChange} checked={formik.values.gender==="male"} id="maleId" /><label htmlFor="maleId">Male</label>
            </div>
            <div className="radio-item">
              <input type="radio" name="gender" value="female" onChange={formik.handleChange} checked={formik.values.gender==="female"} id="femaleId" /><label htmlFor="femaleId">Female</label>
            </div>
            <div className="radio-item">
              <input type="radio" name="gender" value="others" onChange={formik.handleChange} checked={formik.values.gender==="others"} id="othersId" /><label htmlFor="othersId">Others</label>
            </div>
          </div>
          {formik.touched.gender && formik.errors.gender ? (<div className="error-message">{formik.errors.gender}</div>) : null}
        </div>

        <div className="btn-group">
          <button type="submit" className="btn-custom btn-primary-custom">Next Step →</button>
        </div>
      </form>
    </div>
  );
};