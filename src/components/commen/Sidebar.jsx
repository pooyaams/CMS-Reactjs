import React, {useState} from 'react';
import {Link, NavLink} from "react-router";
import {FaBox, FaChevronLeft, FaUser} from "react-icons/fa";
import {FaHouse} from "react-icons/fa6";
import clsx from "clsx";

function Sidebar() {
    const [open, setOpen] = useState(false);

    return (
        <aside className={clsx("sidebar", {"open": open})}>
            <header>
                <Link to="/">
                    <img src="/images/logo.png" className="website-logo" alt="logo"/>
                </Link>
            </header>
            <main className="side-menu">
                <ul className="side-container">
                    <li>
                        <NavLink to="/" className="navlink">
                            <span className="navicon"><FaHouse /></span>
                            <span className="title">داشبورد</span>
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/products" className="navlink">
                            <span className="navicon"><FaBox /></span>
                            <span className="title">محصولات</span>
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/users" className="navlink">
                            <span className="navicon"><FaUser /></span>
                            <span className="title">کاربران</span>
                        </NavLink>
                    </li>
                </ul>
            </main>
            <button className="toggle-sidebar" onClick={()=>setOpen(!open)}>
                <FaChevronLeft />
            </button>
        </aside>
    );
}

export default Sidebar;