import { createBrowserRouter } from "react-router-dom";
import { App } from "../appShell/App";
import { Home } from "../pages/Home";
import { Starred } from "../pages/Starred";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: "starred",
                element: <Starred />,
            },
        ],
    },
]);
