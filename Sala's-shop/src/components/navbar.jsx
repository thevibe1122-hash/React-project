import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="site-header">
      <NavLink className="brand" to="/" aria-label="Sala's Shop home">
        <span className="brand-mark">S</span>
        <span>Sala's <strong>Shop</strong></span>
      </NavLink>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/Product">Products</NavLink>
        <NavLink to="/Carts">Cart</NavLink>
        <NavLink to="/About">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/Terms">Terms</NavLink>
      </nav>
    </header>
  )
}


export default Navbar;