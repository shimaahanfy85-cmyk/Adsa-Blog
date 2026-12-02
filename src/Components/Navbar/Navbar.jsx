import "./Navbar.css"
import { Link, NavLink } from 'react-router-dom';
import logo from '../.././assets/logo.png';

export default function Navbar() {
  return (
    <>
    <nav className="navbar fixed-top">
    <div className="container">

    <div className="navbar-logo">
     <Link to="">
      <img src={logo} alt="" />
      <div className='navbar-logo-text'>
       <h2>عدسة</h2>
       <p>عالم التصوير الفوتغرافي</p>
      </div>

     </Link>
     

    </div>

    <div className="navbar-links">
      <NavLink to="/">الرئيسية</NavLink>
      <NavLink to="/blog">المدونة</NavLink>
      <NavLink to="/about">من نحن</NavLink>

    </div>

    <div className="navbar-actions">
      <button className="search-btn" >
        <i className="fas fa-magnifying-glass"></i>
      </button>
      <Link className="start-reading-btn" to="/blog">أبدا القراءة</Link>
      

    </div>

  </div>
</nav>
    
    
    </>
  )
}
