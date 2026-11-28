import React from 'react';

const Login = () => {
  return (
   
    
<>



  <header className="header">
    <div className="overlay">
      <h1>Login</h1>
    </div>
  </header>


 
  <div className="d-flex justify-content-center align-items-center custum-height bg-light">
  <div className="card p-4 shadow-lg" style={{ width: "100%", maxWidth: 400 }}>
    <h3 className="text-center mb-4">Login</h3>
    <form>
      <div className="mb-3">
        <label htmlFor="email" className="form-label">
          Email
        </label>
        <input
          type="email"
          className="form-control p-3"
          id="email"
          placeholder="Enter your email"
          required=""
        />
      </div>
      <div className="mb-3">
        <label htmlFor="password" className="form-label">
          Password
        </label>
        <input
          type="password"
          className="form-control p-3"
          id="password"
          placeholder="Enter your password"
          required=""
        />
      </div>
      <button type="submit" className="btn btn-primary w-100 p-2">
        Login
      </button>
      <div className="text-center mt-3">
        <a href="#">Forgot Password?</a>
      </div>
    </form>
    <div className="text-center mt-3">
      <p>
        Don't have an account? <a href="/sign-up">Sign up</a>
      </p>
    </div>
  </div>
</div>







  {/* Back to Top */}
  <a href="#" className="btn btn-primary py-3 fs-4 back-to-top">
    <i className="bi bi-arrow-up" />
  </a>
  {/* JavaScript Libraries */}
  {/* Template Javascript */}


</>
  );

};

export default Login;
