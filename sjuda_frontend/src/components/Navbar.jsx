import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        width: "100%",
        background: scrolled ? "rgba(255,255,255,0.95)" : "white",
        transition: "background 0.3s ease",
      }}
    >
      {/* CONTENEDOR */}
      <div style={{maxWidth: "1200px",margin: "0 auto",padding: "15px 20px",display: "flex",alignItems: "center",gap: "30px",flexWrap: "nowrap"}}>
        <div className="nav-home">
          <h1 className="rajdhani-regular">SJUDA EIRL</h1>
          <img className="logo"src="/logoSJuda.png"alt="logo"style={{ width: "35px", flexShrink: 0 }}/>
        </div>
          <Link className="link" to="/" style={{linkStyle}}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="25"
              height="25"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M 12 2 A 1 1 0 0 0 11.289062 2.296875 L 1.203125 11.097656 A 0.5 0.5 0 0 0 1 11.5 A 0.5 0.5 0 0 0 1.5 12 L 4 12 L 4 20 C 4 20.552 4.448 21 5 21 L 9 21 C 9.552 21 10 20.552 10 20 L 10 14 L 14 14 L 14 20 C 14 20.552 14.448 21 15 21 L 19 21 C 19.552 21 20 20.552 20 20 L 20 12 L 22.5 12 A 0.5 0.5 0 0 0 23 11.5 A 0.5 0.5 0 0 0 22.796875 11.097656 L 12.716797 2.3027344 Z" />
            </svg>
            <span>Inicio</span>
          </Link>
          <Link className="link" to="/nosotros" style={{linkStyle}}>
          <svg
            viewBox="0 0 100 82.428"
            width="26"
            height="26"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M90.702,27.135c-3.131,0-5.673,2.541-5.673,5.661c0,3.119,2.542,5.661,5.673,5.661c3.119,0,5.66-2.542,5.66-5.661C96.362,29.676,93.821,27.135,90.702,27.135z" />
            <path d="M9.31,27.135c-3.131,0-5.673,2.541-5.673,5.661c0,3.119,2.542,5.661,5.673,5.661c3.119,0,5.661-2.542,5.661-5.661C14.971,29.676,12.429,27.135,9.31,27.135z" />
            <path d="M73.853,16.837c-4.648,0-8.418,3.782-8.418,8.431c0,4.643,3.77,8.419,8.418,8.419c4.649,0,8.431-3.776,8.431-8.419C82.283,20.619,78.502,16.837,73.853,16.837z" />
            <path d="M26.147,16.837c-4.649,0-8.431,3.782-8.431,8.431c0,4.643,3.781,8.419,8.431,8.419c4.637,0,8.418-3.776,8.418-8.419C34.565,20.619,30.784,16.837,26.147,16.837z" />
            <path d="M49.994,0c-6.865,0-12.453,5.588-12.453,12.453c0,6.871,5.588,12.465,12.453,12.465s12.465-5.594,12.465-12.465C62.459,5.588,56.859,0,49.994,0z" />
            <path d="M30.459,82.428h39.07V47.766c0-10.773-8.769-19.535-19.535-19.535c-10.779,0-19.535,8.762-19.535,19.535V82.428z" />
            </svg>
            <span>Nosotros</span>
          </Link>
          <Link className="link" to="/servicios" style={{linkStyle}}>
            <svg
              viewBox="0 0 1000 1000"
              width="40"
              height="40"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M167.104,625.565h41.37c0,36.54,29.62,66.16,66.16,66.16s66.17-29.62,66.17-66.16h8.41h126.9h40.08h151.65c0,36.54,29.63,66.16,66.17,66.16c36.54,0,66.16-29.62,66.16-66.16h28.84h1.91c9.3,0,16.84-7.54,16.84-16.84v-1.91v-42.44V342.103c0-0.012,0.002-0.024,0.002-0.036v-15.04c0-0.012-0.002-0.024-0.002-0.036v-1.875c0-9.3-7.54-16.84-16.84-16.84h-314.73H349.215c-10.355,0-18.749,8.395-18.749,18.749v15.04c0,10.354,8.394,18.749,18.749,18.749h150.139v184.809h-23.24v-144.15c0-10.66-8.64-19.31-19.3-19.31h-103.15c-7.48,0-14.3,4.33-17.48,11.11l-29.45,62.75c-4.21,8.96-12.22,15.57-21.82,17.99l-77.2,19.45c-11.23,2.83-20.16,11.34-23.53,22.421l-16.13,53.1-10.2,8.1c-3.55,2.83-5.62,7.11-5.62,11.65v21.96C152.234,618.905,158.884,625.565,167.104,625.565z" />
              <path d="M734.014,604.455c-11.66,0-21.11,9.45-21.11,21.11c0,11.66,9.45,21.11,21.11,21.11c11.65,0,21.1-9.45,21.1-21.11C755.114,613.905,745.664,604.455,734.014,604.455z" />
              <path d="M274.634,646.675c11.66,0,21.11-9.45,21.11-21.11c0-11.66-9.45-21.11-21.11-21.11c-11.65,0-21.1,9.45-21.1,21.11C253.534,637.225,262.984,646.675,274.634,646.675z" />
            </svg>
            <span>Servicios</span>
          </Link>
          <Link className="link" to="/contacto" style={{linkStyle}}>
             <svg
                width="18"
                height="18"
                viewBox="0 0 12 12"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <polygon points="6,6.3818359 12,2.0180664 12,1 0,1 0,2.0181274"/>
                <polygon points="6,7.6181641 0,3.2543335 0,11 12,11 12,3.2542725"/>
              </svg>
              <span>Contacto</span>
          </Link>
          <Link className="link" to="/blog" style={{linkStyle}}>
              <svg 
                viewBox="0 0 14 14"
                width="18"
                height="18"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                >
                <path d="M1,9h3v1H1V9z"/>
                <path d="M12.004,0H2.996C2.445,0,2,0.45,2,1.007V3h2c0.557,0,1,0.447,1,0.999v1.002C5,5.557,4.553,6,4,6H2v2
                h2c0.557,0,1,0.447,1,0.999v1.002C5,10.558,4.553,11,4,11H2v1.993C2,13.549,2.445,14,2.996,14h9.008C12.555,14,13,13.55,13,12.993
                V1.007C13,0.451,12.555,0,12.004,0z"/>
                <path d="M1,4h3v1H1V4z"/>
              </svg>
              <span>Blog</span>
          </Link>
      </div>
    </nav>
  );
}

const linkStyle = {
  textDecoration: "none",
  fontWeight: "500",
  color: "black",
  whiteSpace: "nowrap",
};

