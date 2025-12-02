
import {createBrowserRouter, RouterProvider} from 'react-router-dom';
import {Home} from "./pages/Home";
import {About} from "./pages/About";
import {More} from "./pages/More";
import {Contact} from "./pages/Contact";
export const  App=()=> {
  const router =createBrowserRouter([
{
  path:"/",
  element:"<Home />"
},
{
  path:"/about",
  element:"<about />"
},
{
  path:"/contact",
  element:"<Contact />"
},
{
  path:"/more",
  element:"<more />"
}

  ]);

  return(

  
<RouterProvider router={router} />
  
  )


};