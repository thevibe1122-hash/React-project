import { Link } from "react-router-dom";


function Navbar() {

  const Nav = document.getElementById("nav")

  
 
return (
  <>
  <nav id="nav"><Link to="/"><button>Home</button></Link>
      <Link to="/Product"><button>Products</button></Link>
      <Link to="/Carts"><button>Cart</button></Link>
      <Link to="/About"><button>About us</button></Link>
      <Link to="/contact"><button>contact us</button></Link>
      <Link to="/Terms"><button>Terms and Conditions</button></Link>
      <p>🏠</p>
    </nav>
  </>
)
}


export default Navbar;