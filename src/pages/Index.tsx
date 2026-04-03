import { Link } from "react-router-dom";
import { useEffect } from "react";
import "leaflet/dist/leaflet.css";

const Index = () => {

  useEffect(() => {
    const loadScript = (src: string) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = false;
      document.body.appendChild(script);
    };

    loadScript("/assets/js/owl-carousel.js");
    loadScript("/assets/js/isotope.min.js");
    loadScript("/assets/js/counter.js");
    loadScript("/assets/js/custom.js");

  }, []);

  return (
    <div>

      {/* Header */}
      <header className="header-area header-sticky">
        <div className="container">
          <nav className="main-nav">

            <Link to="/" className="logo">
              <h1>.BSS.</h1>
            </Link>

            <ul className="nav">
              <li><a href="#top" className="active">Home</a></li>
              <li><a href="#about">About</a></li>

              <li>
                <Link to="/login">CUSTOMER (Login/Signup)</Link>
              </li>

              <li>
                <Link to="/login">BSS OWNER (Login/Signup)</Link>
              </li>

              <li><a href="#contact">Contact</a></li>
            </ul>

          </nav>
        </div>
      </header>

      {/* Banner */}
      <div className="main-banner" id="top">
        <div className="container">
          <div className="row">

            <div className="col-lg-12">
              <div className="owl-carousel owl-banner">

                <div className="item item-1">
                  <div className="header-text">

                    <h2>Efficient and Reliable Battery Swapping Stations</h2>

                    <p>
                      Battery swaps eliminate major roadblocks to faster adoption of electric vehicles.
                      Say goodbye to prolonged charging downtime, unreliable battery life,
                      range anxiety and high upfront costs.
                    </p>

                    <div className="buttons">
                      <div className="main-button">
                        <Link to="/login">Wanna Swap your battery?</Link>
                      </div>
                    </div>

                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

export default Index;