import React from "react";
import "./Bestseller.css";
import img1 from "../assets/1.png"
import img2 from "../assets/2.png"
import img3 from "../assets/3.png"
import img4 from "../assets/4.png"

const Bestseller = () => {
    return (
        <section className="bestseller">
            <div className="container">

                <h2 className="section-title text-center">
                    Best Sellers
                </h2>

                <div id="bestsellerCarousel" className="carousel slide" data-bs-ride="carousel">
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                            <div className="row">
                                <div className="col-md-4">
                                    <div className="product-card">
                                        <img src={img1} alt="" />
                                        <h5>Black Oversized Tee</h5>
                                        <p>₹999</p>
                                    </div>
                                </div>

                                <div className="col-md-4">
                                    <div className="product-card">
                                        <img src={img2} alt="" />
                                        <h5>Graphic Street Tee</h5>
                                        <p>₹1199</p>
                                    </div>
                                </div>

                                <div className="col-md-4">
                                    <div className="product-card">
                                        <img src={img3} alt="" />
                                        <h5>Brown Minimal Tee</h5>
                                        <p>₹899</p>
                                    </div>
                                </div>

                            </div>
                        </div>

                        <div className="carousel-item">
                            <div className="row">
                                <div className="col-md-4">
                                    <div className="product-card">
                                        <img src={img4} alt="" />
                                        <h5>Printed White Tee</h5>
                                        <p>₹1099</p>
                                    </div>
                                </div>

                                <div className="col-md-4">
                                    <div className="product-card">
                                        <img src={img3} alt="" />
                                        <h5>AVROX Special Tee</h5>
                                        <p>₹1299</p>
                                    </div>
                                </div>

                                <div className="col-md-4">
                                    <div className="product-card">
                                        <img src={img2} alt="" />
                                        <h5>Street Black Print</h5>
                                        <p>₹1199</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    <button className="carousel-control-prev" type="button" data-bs-target="#bestsellerCarousel" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon"></span>
                    </button>

                    <button className="carousel-control-next" type="button" data-bs-target="#bestsellerCarousel" data-bs-slide="next">
                        <span className="carousel-control-next-icon"></span>
                    </button>

                </div>

            </div>
        </section>
    );
};

export default Bestseller;