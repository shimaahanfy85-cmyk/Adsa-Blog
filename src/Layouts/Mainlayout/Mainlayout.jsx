import { Outlet } from "react-router-dom";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";

export default function Mainlayout() {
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
