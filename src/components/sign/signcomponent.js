import { React } from "exports";

import "./signcomponent.css";

function Signcomponent() {
  function addSignMode() {
    document.querySelector(".container").classList.add("sign-up-mode");
  }
  function removeSignMode() {
    document.querySelector(".container").classList.remove("sign-up-mode");
  }
  return (
    <div class="section">
      <div class="container">
        <div class="forms-container">
          <div class="signin-signup">
            <form action="#" class="sign-in-form">
              <h2 class="title">Sign in</h2>
              <div class="input-field">
                <i class="bx bx-user"></i>
                <input type="text" placeholder="Username" />
              </div>
              <div class="input-field">
                <i class="bx bx-lock-alt"></i>
                <input type="password" placeholder="Password" />
              </div>
              <input type="submit" value="Login" class="btn solid" />
              <p class="social-text">Or Sign in with social platforms</p>
              <div class="social-media">
                <a href="#" class="social-icon">
                  <i class="bx bxl-facebook"></i>
                </a>
                <a href="#" class="social-icon">
                  <i class="bx bxl-twitter"></i>
                </a>
                <a href="#" class="social-icon">
                  <i class="bx bxl-google"></i>
                </a>
                <a href="#" class="social-icon">
                  <i class="bx bxl-linkedin"></i>
                </a>
              </div>
            </form>
            <form action="#" class="sign-up-form">
              <h2 class="title">Sign up</h2>
              <div class="input-field">
                <i class="bx bx-user"></i>
                <input type="text" placeholder="Username" />
              </div>
              <div class="input-field">
                <i class="bx bx-envelope"></i>
                <input type="email" placeholder="Email" />
              </div>
              <div class="input-field">
                <i class="bx bx-lock-alt"></i>
                <input type="password" placeholder="Password" />
              </div>
              <input type="submit" class="btn" value="Sign up" />
              <p class="social-text">Or Sign up with social platforms</p>
              <div class="social-media">
                <a href="#" class="social-icon">
                  <i class="bx bxl-facebook"></i>
                </a>
                <a href="#" class="social-icon">
                  <i class="bx bxl-twitter"></i>
                </a>
                <a href="#" class="social-icon">
                  <i class="bx bxl-google"></i>
                </a>
                <a href="#" class="social-icon">
                  <i class="bx bxl-linkedin"></i>
                </a>
              </div>
            </form>
          </div>
        </div>

        <div class="panels-container">
          <div class="panel left-panel">
            <div class="content">
              <h3>New here ?</h3>
              <p>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                Debitis, ex ratione. Aliquid!
              </p>
              <button
                onClick={addSignMode}
                class="btn transparent"
                id="sign-up-btn"
              >
                Sign up
              </button>
            </div>
          </div>
          <div class="panel right-panel">
            <div class="content">
              <h3>One of us ?</h3>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum
                laboriosam ad deleniti.
              </p>
              <button
                onClick={removeSignMode}
                class="btn transparent"
                id="sign-in-btn"
              >
                Sign in
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signcomponent;
