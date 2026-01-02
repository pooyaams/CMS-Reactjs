import React, {useEffect} from 'react';
import useLocalStorage from "../../hooks/useLocalStorage.jsx";
import {FaMoon, FaSun} from "react-icons/fa";

function Theme() {

    const [theme, setTheme] = useLocalStorage("theme", "light");

    useEffect(() => {
        if (theme === "light")
            document.querySelector("html").classList.remove("dark");
        else
            document.querySelector("html").classList.add("dark");

    }, []);

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
        document.querySelector("html").classList.toggle("dark");
    }

    return (
        <button className="theme-button" onClick={toggleTheme}>
            {
                theme === "light" ? <FaMoon /> : <FaSun />
            }
        </button>
    );
}

export default Theme;