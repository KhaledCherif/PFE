import "../../assets/scss/login/forget.scss";
import Header from "../../components/login/header"

const forget = () => {
  return (
    <body className="background">
    <Header/>
    <div className="container">
      <h2>Reset your password</h2>
      <p>Enter the email address associated with your account, and we'll send you a link to reset your password.</p>
      <input type="email" placeholder="Email"/>
      <button className="button">Continue</button>
      <a href="/login" className="back-link">← Back to sign in</a>
    </div>
    </body>    
  );
};

export default forget;
