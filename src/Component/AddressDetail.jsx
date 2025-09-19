import { useFormik } from "formik";
import * as Yup from "yup";
import { incrementStep, decrementStep, storeCurrentStep } from "../Store/formReducer";
import { fillAddress, restoreAddress } from "../Store/addressReducer";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

function AddressDetail(props) {
  const dispatch = useDispatch();

  const AddressValues = useSelector((store) => store.addressRed.formAd.addressInfo);
  useEffect(() => { dispatch(restoreAddress()) }, []);

  const formik = useFormik({
    initialValues: {
      street: AddressValues.street ? AddressValues.street : "",
      city: AddressValues.city ? AddressValues.city : "",
      state: AddressValues.state ? AddressValues.state : "",
      country: AddressValues.country ? AddressValues.country : "",
      pincode: AddressValues.pincode ? AddressValues.pincode : "",
    },
    enableReinitialize: true,

    validationSchema: Yup.object().shape({
      street: Yup.string().required("*Required"),
      city: Yup.string().required("*Required"),
      state: Yup.string().required("*Required"),
      country: Yup.string().required("*Required").oneOf(["india", "japan", "usa", "russia"]),
      pincode: Yup.string().required("*Required").length(6, "Pincode must be of 6 digits"),
    }),

    validateOnChange: false,

    onSubmit: (values) => {
      dispatch(fillAddress(values));
      dispatch(incrementStep());
      dispatch(storeCurrentStep());
      console.log("Form Submitted");
    },
  });

  return (
    <div className="form-container">
      <div className="step-header">
        <h2>Address Details</h2>
      </div>

      <form onSubmit={formik.handleSubmit}>
        <div className="form-group">
          <label htmlFor="streetId">Street Address</label>
          <input type="text" name="street" id="streetId" className="form-control" placeholder="Enter your street address" {...formik.getFieldProps("street")} />
          {formik.touched.street && formik.errors.street ? (<div className="error-message">{formik.errors.street}</div>) : null}
        </div>

        <div className="row">
          <div className="col-md-6">
            <div className="form-group">
              <label htmlFor="cityId">City</label>
              <input type="text" name="city" id="cityId" className="form-control" placeholder="Enter your city" {...formik.getFieldProps("city")} />
              {formik.touched.city && formik.errors.city ? (<div className="error-message">{formik.errors.city}</div>) : null}
            </div>
          </div>

          <div className="col-md-6">
            <div className="form-group">
              <label htmlFor="stateId">State</label>
              <input type="text" name="state" id="stateId" className="form-control" placeholder="Enter your state" {...formik.getFieldProps("state")} />
              {formik.touched.state && formik.errors.state ? (<div className="error-message">{formik.errors.state}</div>) : null}
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6">
            <div className="form-group">
              <label htmlFor="countryId">Country</label>
              <select name="country" id="countryId" className="form-select" {...formik.getFieldProps('country')}>
                <option value="">Please Select Country</option>
                <option value="india">India</option>
                <option value="japan">Japan</option>
                <option value="usa">USA</option>
                <option value="russia">Russia</option>
              </select>
              {formik.touched.country && formik.errors.country ? (<div className="error-message">{formik.errors.country}</div>) : null}
            </div>
          </div>

          <div className="col-md-6">
            <div className="form-group">
              <label htmlFor="pincodeId">Pincode</label>
              <input type="text" name="pincode" id="pincodeId" className="form-control" placeholder="Enter 6-digit pincode" {...formik.getFieldProps("pincode")} />
              {formik.touched.pincode && formik.errors.pincode ? (<div className="error-message">{formik.errors.pincode}</div>) : null}
            </div>
          </div>
        </div>

        <div className="btn-group space-between">
          <button type="button" className="btn-custom btn-secondary-custom" onClick={() => { dispatch(decrementStep()); dispatch(storeCurrentStep()); }}>← Previous</button>
          <button type="submit" className="btn-custom btn-primary-custom">Next Step →</button>
        </div>
      </form>
    </div>
  );
}

export default AddressDetail;