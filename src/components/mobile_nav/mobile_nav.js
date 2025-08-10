import { Link, React } from "exports";
import "./mobile_nav.css";
import { useEffect, useState } from "react";
function MobileNav() {
  useEffect(() => {
    const navLinks = window.document.body.querySelector(".nav-links");
    const links = window.document.body.querySelectorAll(".nav-links li");
    var hamburger = window.document.body.querySelector(".hamburger");

    hamburger.addEventListener("click", () => {
      //Animate Links
      navLinks.classList.toggle("open");
      links.forEach((link) => {
        link.classList.toggle("fade");
      });

      //Hamburger Animation
      hamburger.classList.toggle("toggle");
    });
  });

  return (
    <nav>
      <div className="logo" style={{ flex: "wrap" }}>
        <Link to="/">
          <img
            src="https://api.arila.pro/assets/arila2.png"
            alt="Avatar"
            style={{
              height: "50px",
              width: "50px",
              padding: "0.1rem",
              borderRadius: "50%",
            }}
          />
        </Link>

        <h1
          style={{
            textAlign: "center",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          Arila.pro
        </h1>
      </div>

      <div className="hamburger">
        <div className="line1"></div>
        <div className="line2"></div>
        <div className="line3"></div>
      </div>
      <ul className="nav-links">
        <li>
          <a href="/">Home</a>
        </li>
        <li>
          <a href="/cryptos">Cryptos</a>
        </li>
        <li>
          <a href="/news">News</a>
        </li>
        <li>
          <a href="/forex">Forex</a>
        </li>
        <li>
          <a href="/exchanges">Exchanges</a>
        </li>
        <li>
          <a href="/">Forum</a>
        </li>
        <li>
          <a href="/">Token</a>
        </li>
        <li>
          <button
            className="join-button"
            href="https://www.youtube.com/@Arilaland"
          >
            Join Us
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default MobileNav;
