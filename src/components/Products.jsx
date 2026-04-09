import React from "react";
import "./Products.css";
import img1 from "../assets/1.png"
import img2 from "../assets/2.png"
import img3 from "../assets/3.png"
import img4 from "../assets/4.png"

const Products = () => {
    return (
        <section className="products">
            <div className="container">

                <h2 className="section-title text-center">
                    Featured Products
                </h2>

                <div className="row">
                    <div className="col-lg-3 col-md-6 mb-4">
                        <div className="product-card">
                            <div className="product-img">
                                <img src={img1} alt="product" />
                            </div>
                            <div className="product-info text-center">
                                <h5>Oversized Black Tee</h5>
                                <p>₹999</p>
                                <button className="btn product-btn">Add to Cart</button>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-6 mb-4">
                        <div className="product-card">
                            <div className="product-img">
                                <img src={img2} alt="product" />
                            </div>
                            <div className="product-info text-center">
                                <h5>Graphic Street Tee</h5>
                                <p>₹1199</p>
                                <button className="btn product-btn">Add to Cart</button>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-6 mb-4">
                        <div className="product-card">
                            <div className="product-img">
                                <img src={img3} alt="product" />
                            </div>
                            <div className="product-info text-center">
                                <h5>Minimal Brown Tee</h5>
                                <p>₹899</p>
                                <button className="btn product-btn">Add to Cart</button>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-6 mb-4">
                        <div className="product-card">
                            <div className="product-img">
                                <img src={img4} alt="product" />
                            </div>
                            <div className="product-info text-center">
                                <h5>AVROX Printed Tee</h5>
                                <p>₹1299</p>
                                <button className="btn product-btn">Add to Cart</button>
                            </div>
                        </div>
                    </div>

                </div>
                <div className="row">
                    <div className="col-lg-3 col-md-6 mb-4">
                        <div className="product-card">
                            <div className="product-img">
                                <img src={img1} alt="product" />
                            </div>
                            <div className="product-info text-center">
                                <h5>Oversized Black Tee</h5>
                                <p>₹999</p>
                                <button className="btn product-btn">Add to Cart</button>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-6 mb-4">
                        <div className="product-card">
                            <div className="product-img">
                                <img src={img2} alt="product" />
                            </div>
                            <div className="product-info text-center">
                                <h5>Graphic Street Tee</h5>
                                <p>₹1199</p>
                                <button className="btn product-btn">Add to Cart</button>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-6 mb-4">
                        <div className="product-card">
                            <div className="product-img">
                                <img src={img3} alt="product" />
                            </div>
                            <div className="product-info text-center">
                                <h5>Minimal Brown Tee</h5>
                                <p>₹899</p>
                                <button className="btn product-btn">Add to Cart</button>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-6 mb-4">
                        <div className="product-card">
                            <div className="product-img">
                                <img src={img4} alt="product" />
                            </div>
                            <div className="product-info text-center">
                                <h5>AVROX Printed Tee</h5>
                                <p>₹1299</p>
                                <button className="btn product-btn">Add to Cart</button>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default Products;