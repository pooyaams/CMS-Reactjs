import React from 'react';
import {FaChevronLeft} from "react-icons/fa";
import {Link} from "react-router";
import UserRow from "./components/UserRow.jsx";
import Loader from "../../components/commen/Loader.jsx";

function LastUsers({users, isLoading}) {
    return (
        <section className="latest-users">
            <span className="ui-border top indigo"></span>
            <div className="section-header">
                <p className="section-title">جدیدترین کاربران</p>
                <Link to="/users" className="section-link">
                    بیشتر
                    <FaChevronLeft/>
                </Link>
            </div>
            {
                isLoading ?
                    (<Loader/>) :
                    (
                        [...users].reverse().slice(0, 5).map((user) => <UserRow key={user.id} {...user} />)
                    )
            }
        </section>
    );
}

export default LastUsers;