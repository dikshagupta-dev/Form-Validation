import React from 'react';

const Sign_up = () => {
  return (
   
    
<>


  <header className="header">
    <div className="overlay">
      <h1>Sign-up</h1>
    </div>
  </header>


 
  <div className="container d-flex align-items-center justify-content-center custum-height">
  <div className="card p-5 shadow-lg" style={{ maxWidth: 400, width: "100%" }}>
    <h2 className="text-center mb-4">Sign Up</h2>
    <form action="#" method="POST">
      <div className="mb-3">
        <input
          type="text"
          className="form-control p-3"
          placeholder="Name"
          required=""
        />
      </div>
      <div className="mb-3">
        <input
          type="email"
          className="form-control p-3"
          placeholder="Email"
          required=""
        />
      </div>
      <div className="mb-3">
        <input
          type="tel"
          className="form-control p-3"
          placeholder="Mobile"
          required=""
        />
      </div>
      <div className="mb-3">
        <input
          type="password"
          className="form-control p-3"
          placeholder="Password"
          required=""
        />
      </div>
      <div className="mb-3">
        <input
          type="password"
          className="form-control p-3"
          placeholder="Re Enter Password"
          required=""
        />
      </div>
      <button type="submit" className="btn btn-dark w-100 py-2">
        Sign Up
      </button>
      <p className="text-center mt-3 mb-0">
        Already have an account?{" "}
        <a href="login.php" className="text-decoration-none">
          Login here
        </a>
      </p>
    </form>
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

export default Sign_up;
