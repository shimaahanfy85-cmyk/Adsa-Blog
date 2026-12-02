import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";

export default function Mainlayout() {
  const location = useLocation();

useEffect(() => {
  window.scrollTo(0, 0);
}, [location.pathname]);
  return (
    <>
    <Navbar/>
   <main className="pt-5">
     <Outlet/>
   </main>
    <Footer/>

    </>



  )
}
