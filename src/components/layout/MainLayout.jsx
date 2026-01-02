import React from 'react';
import {Outlet, useMatches} from "react-router";
import Sidebar from "../commen/Sidebar.jsx";
import Theme from "../commen/Theme.jsx";
import Footer from "../commen/Footer.jsx";

function MainLayout() {
    const matches = useMatches();

    const showFooter = matches.at(-1).handle?.showFooter;

    return (
        <>
            <main>
                <Sidebar />
                <Outlet />
            </main>
            <Theme/>
            {showFooter && <Footer/>}
        </>
    );
}

export default MainLayout;