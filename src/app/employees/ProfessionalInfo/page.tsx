import "../style.css"
export default function ProfessionalInfo({ onNext, onBack }: any) {
  return (
    <div className="form-wrapper">
      <div className="grid-two">
        <input placeholder="Employee ID" />
        <input placeholder="User Name" />
        <select><option>Select Employee Type</option></select>
        <input placeholder="Email Address" />
        <select><option>Select Department</option></select>
        <input placeholder="Enter Designation" />
        <select><option>Select Working Days</option></select>
       <input placeholder="Select Joining Date" type="text" onFocus={(e) => e.target.type = 'date'} onBlur={(e) => !e.target.value && (e.target.type = 'text')} />


      </div>
      <input placeholder="Select Office Location" className="full-width" />
      <div className="button-row">
        <button className="secondary-btn" onClick={onBack}>Cancel</button>
        <button className="primary-btn" onClick={onNext}>Next</button>
      </div>
    </div>
  );
}
 