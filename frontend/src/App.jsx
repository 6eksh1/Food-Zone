import { createBrowserRouter, Outlet, RouterProvider } from "react-router";
import Home from "./pages/Home";
import NavBar from "./components/Navbar";
import Body from "./pages/body";
import Contact from "./pages/Contact";
import Menu from "./pages/Menu";

function App()
{
    function AppLayout()
    {
        return (<div>
            <NavBar/>
            <Outlet/>
        </div>)
    }
    let a=createBrowserRouter([
        {
            path:"/",
            element:<AppLayout/>,
            children:[
            {

                path:"/",
                element:<Home/>
            },
            {
                path:"/Contact",
                element:<Contact/>
            },
            
            {
                path:"/Menu",
                element:<Menu/>
            }
            ]
        },
       
    ])
    return <div>
       <RouterProvider router={a}></RouterProvider>
    </div>
}
export default App;