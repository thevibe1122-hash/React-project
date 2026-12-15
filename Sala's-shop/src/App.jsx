import { HashRouter as Router ,Routes,Route } from "react-router-dom"
import Home from "./pages/home"
import About from "./pages/About"
import { Contact } from "./pages/contact"
import Products from "./pages/Product"
import TermsAndConditions from "./pages/Terms"
import { Layout } from "./components/layout"
import { Cart } from "./pages/Carts"
import React,{useState,createContext} from 'react';
export const CartContext = createContext();
export const setCartContext = createContext();

function App() {
  const [cart , setCart] = useState(["zero"])
  return(<>
   
    <Router>
      <Routes>
        <Route element = {<Layout/>}>
          <Route path="/" element={<Home/>} />
          <Route path="/About" element={<About/>} />
          <Route path="/contact" element={<Contact/>} />
         
          <Route path="/Product" element={
                <CartContext.Provider value = {cart}>
                <setCartContext.Provider value = {setCart}>
                          <Products />
                </setCartContext.Provider>
                </CartContext.Provider>
            } />
          <Route path="/Carts" element={
                <CartContext.Provider value = {cart}>
                <setCartContext.Provider value = {setCart}>
                            <Cart/>
                </setCartContext.Provider>
                </CartContext.Provider>
            } />
          
          <Route path="/Terms" element={<TermsAndConditions/>} />
        </Route>
      </Routes>
    </Router>
    </>
  )
}

export default App


