import React from "react";
import "./Hero.css";

const Hero = () => {
    return (
        <section className="hero d-flex align-items-center">

            <div className="overlay"></div>

            <div className="container position-relative">
                <div className="row">
                    <div className="col-lg-6 text-white text-center text-lg-start">
                        <h1 className="hero-title">
                            Upgrade Your Style
                        </h1>
                        <p className="hero-text">
                            Premium oversized t-shirts for bold looks.
                        </p>
                        <button className="btn hero-btn">
                            Shop Now
                        </button>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;