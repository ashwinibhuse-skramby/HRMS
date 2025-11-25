import "../style.css";
export default function AccountAccess({ onBack }: any) {
  return (
    <div className="form-wrapper">
      <div className="grid-two">
        <input placeholder="Enter Email Address" />
        <input placeholder="Enter Slack ID" />
        <input placeholder="Enter Skype ID" />
        <input placeholder="Enter Github ID" />
      </div>
      <div className="button-row">
        <button className="secondary-btn" onClick={onBack}>Cancel</button>
        <button className="primary-btn">Add</button>
      </div>
    </div>
  );
}
 