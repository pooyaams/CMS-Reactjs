import React from 'react';
import {FaBox, FaUsers, FaUserTie} from "react-icons/fa";
import {FaTicket} from "react-icons/fa6";

function Summary({usersCount, productsCount, adminsCount, ticketsCount}) {
    return (
        <section className="hero-cards">
            <article>
                <span className="ui-border emerald top"></span>
                <span className="ui-border emerald bottom"></span>
                <span className="hero-card-icon products-icon">
                    <FaBox/>
                </span>
                <div>
                    <p className="hero-card-title">محصولات</p>
                    <p className="hero-card-data products-data">{productsCount ? productsCount : "-"}</p>
                </div>
            </article>
            <article>
                <span className="ui-border indigo top"></span>
                <span className="ui-border indigo bottom"></span>
                <span className="hero-card-icon users-icon">
                    <FaUsers/>
                </span>
                <div>
                    <p className="hero-card-title">کاربران</p>
                    <p className="hero-card-data users-data">{usersCount ? usersCount : "-"}</p>
                </div>
            </article>
            <article>
                <span className="ui-border red top"></span>
                <span className="ui-border red bottom"></span>
                <span className="hero-card-icon admins-icon">
                    <FaUserTie/>
                </span>
                <div>
                    <p className="hero-card-title">مدیران</p>
                    <p className="hero-card-data moderators-data">{adminsCount}</p>
                </div>
            </article>
            <article>
                <span className="ui-border yellow top"></span>
                <span className="ui-border yellow bottom"></span>
                <span className="hero-card-icon tickets-icon">
                    <FaTicket/>
                </span>
                <div>
                    <p className="hero-card-title">تیکت‌ها</p>
                    <p className="hero-card-data ticket-data">{ticketsCount}</p>
                </div>
            </article>
        </section>
    );
}

export default Summary;