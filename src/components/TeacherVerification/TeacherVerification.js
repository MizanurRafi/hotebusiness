const TeacherVerification = () => {
  const [checklist, setChecklist] = React.useState({
    profileComplete: true,
    identityVerified: false,
    parentNumberVerified: false,
    mobileNumberVerified: true,
  });

  const getProgress = () => {
    const totalItems = Object.keys(checklist).length;
    const completedItems = Object.values(checklist).filter(Boolean).length;
    return (completedItems / totalItems) * 100;
  };

  return (
    <div className="verification-container">
      <h1 className="title">Teacher Account Verification</h1>
      <p className="instruction-text">
        To verify your account, click the Verify Request button and make a payment of 100 BDT.
        Once your verification is complete, a blue tick will appear on your profile, and all the items below will show a check mark.
      </p>

      <div className="progress-bar-container">
        <div className="progress-bar" style={{ width: `${getProgress()}%` }}>
          {getProgress()}%
        </div>
      </div>

      <div className="checklist">
        <div className="check-item">
          <span>1️⃣ Profile must be 100% complete</span>
          <span className={checklist.profileComplete ? 'check' : 'cross'}>{checklist.profileComplete ? '✔' : '✖'}</span>
        </div>
        <div className="check-item">
          <span>2️⃣ Identity Information Verification</span>
          <span className={checklist.identityVerified ? 'check' : 'cross'}>{checklist.identityVerified ? '✔' : '✖'}</span>
        </div>
        <div className="check-item">
          <span>3️⃣ Parent’s Number Verified</span>
          <span className={checklist.parentNumberVerified ? 'check' : 'cross'}>{checklist.parentNumberVerified ? '✔' : '✖'}</span>
        </div>
        <div className="check-item">
          <span>4️⃣ Mobile Number Verified</span>
          <span className={checklist.mobileNumberVerified ? 'check' : 'cross'}>{checklist.mobileNumberVerified ? '✔' : '✖'}</span>
        </div>
      </div>

      <div className="action-section">
        <button className="verify-button">Verify Request</button>
      </div>
    </div>
  );
};
