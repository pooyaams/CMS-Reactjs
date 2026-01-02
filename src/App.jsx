import React from 'react';
import {RouterProvider} from "react-router";
import router from "./routes.jsx";
import {Toaster} from "react-hot-toast";

function App() {
    return (
        <>
            <RouterProvider router={router}/>

            <Toaster position="top-center" toastOptions={{duration: 4000}}/>
        </>
    );
}

export default App;