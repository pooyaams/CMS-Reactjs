import React from 'react';
import {Link} from "react-router";

function BreadCrumb({location}) {
    return (
        <div className="breadcrumbs">
            <Link className="breadcrumb" to="/">داشبورد</Link>
            <span>{location}</span>
        </div>
    );
}

export default BreadCrumb;