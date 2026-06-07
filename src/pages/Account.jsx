import "../App.css";

function Account() {
  return (
    <div className="mobile-container">
      <div className="account-page">

        <div className="account-header">
          Account Settings
        </div>

        <div className="profile-section">

          <div className="profile-image-wrapper">
            <img
              src="https://i.pravatar.cc/150?img=5"
              alt="profile"
              className="profile-image"
            />
            <div className="camera-icon">📷</div>
          </div>

          <div className="profile-info">
            <h3>Marry Doe</h3>
            <p>Marrydoe@gmail.com</p>
          </div>

        </div>

        <p className="account-description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore
          Magna Aliquyam Erat, Sed Diam.
        </p>

      </div>
    </div>
  );
}

export default Account;