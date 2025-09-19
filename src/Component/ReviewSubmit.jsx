import { useSelector, useDispatch } from "react-redux";
import { decrementStep, storeCurrentStep,editPersonal, editAddress, editAcademics } from "../Store/formReducer";
import { resetForm } from "../Store/formReducer";
import { useEffect } from "react";

import { restorePersonal } from "../Store/personalReducer";
import { restoreAddress } from "../Store/addressReducer";
import { restoreAcademics } from "../Store/academicsReducer";

export const ReviewSubmit = () => {
  const dispatch = useDispatch();
  
  useEffect(() => {
    dispatch(restorePersonal());
    dispatch(restoreAddress());
    dispatch(restoreAcademics());
  }, []);

  const PersonalValues = useSelector((store) => store.personalRed.formP.personalInfo);
  const AddressValues = useSelector((store) => store.addressRed.formAd.addressInfo);
  const AcademicsValues = useSelector((store) => store.academicsRed.formA.academicsInfo);

  return (
    <div className="review-container">
      <div className="step-header">
        <h2>Review & Submit</h2>
      </div>


{/* Personal Section */}
      <div className="review-section">
        <div className="review-header">
          <h3>Personal Details</h3>
          <button className="edit-btn" onClick={()=>{dispatch(editPersonal()), dispatch(storeCurrentStep())}}>✏️ Edit</button>
        </div>
        <div className="review-content">
          <div className="review-item">
            <span className="review-label">First Name:</span>
            <span className="review-value">{PersonalValues.fname}</span>
          </div>
          <div className="review-item">
            <span className="review-label">Last Name:</span>
            <span className="review-value">{PersonalValues.lname}</span>
          </div>
          <div className="review-item">
            <span className="review-label">Email Address:</span>
            <span className="review-value">{PersonalValues.email}</span>
          </div>
          <div className="review-item">
            <span className="review-label">Phone Number:</span>
            <span className="review-value">{PersonalValues.phone}</span>
          </div>
          <div className="review-item">
            <span className="review-label">Date of Birth:</span>
            <span className="review-value">{PersonalValues.dob}</span>
          </div>
          <div className="review-item">
            <span className="review-label">Gender:</span>
            <span className="review-value" style={{ textTransform: 'capitalize' }}>
              {PersonalValues.gender}
            </span>
          </div>
        </div>
      </div>

{/* Address section */}
      <div className="review-section">
        <div className="review-header">
          <h3>Address Details</h3>
          <button className="edit-btn" onClick={()=>{dispatch(editAddress()), dispatch(storeCurrentStep())}} >✏️ Edit</button>
        </div>
        <div className="review-content">
          <div className="review-item">
            <span className="review-label">Street Address:</span>
            <span className="review-value">{AddressValues.street}</span>
          </div>
          <div className="review-item">
            <span className="review-label">City:</span>
            <span className="review-value">{AddressValues.city}</span>
          </div>
          <div className="review-item">
            <span className="review-label">State:</span>
            <span className="review-value">{AddressValues.state}</span>
          </div>
          <div className="review-item">
            <span className="review-label">Country:</span>
            <span className="review-value" style={{ textTransform: 'capitalize' }}>
              {AddressValues.country}
            </span>
          </div>
          <div className="review-item">
            <span className="review-label">Pincode:</span>
            <span className="review-value">{AddressValues.pincode}</span>
          </div>
        </div>
      </div>

      {/* Academic Details Section */}
      <div className="review-section">
        <div className="review-header">
          <h3>Academic Details</h3>
          <button className="edit-btn" onClick={()=>{dispatch(editAcademics()), dispatch(storeCurrentStep())}}>✏️ Edit</button>
        </div>
        <div className="review-content">
          <div className="review-item">
            <span className="review-label">Highest Degree:</span>
            <span className="review-value">{AcademicsValues.degree}</span>
          </div>
          <div className="review-item">
            <span className="review-label">University:</span>
            <span className="review-value">{AcademicsValues.university}</span>
          </div>
          <div className="review-item">
            <span className="review-label">Year of Passing:</span>
            <span className="review-value">{AcademicsValues.year}</span>
          </div>
          <div className="review-item">
            <span className="review-label">Skills:</span>
            <span className="review-value">{AcademicsValues.skill}</span>
          </div>
          <div className="review-item">
            <span className="review-label">Experience:</span>
            <span className="review-value">
              {AcademicsValues.experience ? `${AcademicsValues.experience} years` : 'Not specified'}
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="btn-group space-between">
        <button 
          className="btn-custom btn-secondary-custom"
          onClick={() => { dispatch(decrementStep()); dispatch(storeCurrentStep()); }}>Previous</button>
        <div style={{ display: 'flex', gap: '15px' }}>
          <button className="btn-custom btn-danger-custom" onClick={() => { dispatch(resetForm()); dispatch(storeCurrentStep()); }}>🔄 Reset Form</button>
          <button className="btn-custom btn-success-custom">✅ Submit Application</button>
        </div>
      </div>
    </div>
  );
};