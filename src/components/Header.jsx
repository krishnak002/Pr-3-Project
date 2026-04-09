import React from "react";
import "./Header.css";
import { FiSearch, FiUser, FiShoppingBag } from "react-icons/fi";


const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg custom-navbar">
            <div className="container">
                <a className="navbar-brand logo" href="#">
                    AVROX
                </a>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navMenu"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navMenu">
                    <ul className="navbar-nav mx-auto">

                        <li className="nav-item">
                            <a className="nav-link" href="#">Home</a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#">Shop</a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#">Best Sellers</a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#">Contact</a>
                        </li>
                    </ul>

                    <div className="nav-icons">
                        <FiSearch />
                        <FiUser />
                        <FiShoppingBag />
                    </div>
                </div>

            </div>
        </nav>
    );
};

export default Navbar;