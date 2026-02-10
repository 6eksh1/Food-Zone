import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import NavBar from "./components/Navbar";
import Menu from "./pages/Menu";
import Payment from "./pages/Payment";
import Feedback from "./pages/Feedback";

function App() {

  function AppLayout() {
    return (
      <div>
        <NavBar />
        <Outlet />
      </div>
    );
  }

  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      children: [
        { path: "/", element: <Home /> },        
        { path: "/menu", element: <Menu /> },      
        { path: "/login", element: <Login /> },    
        { path: "/payment", element: <Payment /> },
        { path: "/feedback", element: <Feedback /> } 
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
