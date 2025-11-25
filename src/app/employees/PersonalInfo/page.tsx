

'use client';
import '../style.css';


export default function PersonalInfo({ onNext }: { onNext: () => void,
 }) {
  return (
    <div className="form-wrapper">
      {/* Profile Image Icon */}
      <div className="profile-icon">
        <img src="/images/camera.webp" alt="Profile Icon" />
      </div>

      <div className="grid-two">
        <input placeholder="First Name" />
        <input placeholder="Last Name" />
        <input placeholder="Mobile Number" />
        <input placeholder="Email Address" />
        <input type="date" placeholder="Date of Birth" />
        <select><option>Marital Status</option></select>
        <select><option>Gender</option></select>
        <select><option>Nationality</option></select>
      </div>

      <input placeholder="Address" className="full-width" />
      <div className="grid-three">
        <select><option>City</option></select>
        <input placeholder="State" />
        <input placeholder="ZIP Code" />
      </div>

      <div className="button-row">
        <button className="secondary-btn">Cancel</button>
        <button className="primary-btn" onClick={onNext}>Next</button>
      </div>
    </div>
  );
}
 