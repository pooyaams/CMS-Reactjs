import {createBrowserRouter} from "react-router";
import MainLayout from "./components/layout/MainLayout.jsx";
import Home from "./pages/Home.jsx";
import Users from "./pages/Users.jsx";
import Products from "./pages/Products.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout/>,
        children: [
            {
                index: true,
                element: <Home/>,
                handle: {showFooter: true}
            },
            {
                path: "users",
                element: <Users/>
            },
            {
                path: "products",
                element: <Products/>
            }
        ]
    }
]);

export default router;