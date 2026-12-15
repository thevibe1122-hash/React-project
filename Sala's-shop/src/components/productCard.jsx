import { CartContext,setCartContext } from "../App"
import React,{useContext} from 'react';

export function ProductCard({product} ){

    const cart = useContext(CartContext)
    const setCart = useContext(setCartContext)

    function handleClick(){
        if (cart.find((item)=> item.title == product.title)) {
          setCart([...cart])  
        }else{
            setCart([...cart,product])  
        }
        
    }

    return(<div className="product-card">
        <h2>{product.title}</h2>
        <img src={product.img} alt={`${product.title} img`}  />
        <p>{product.description}</p>
        <button>{product.price}$</button>
        <button onClick={handleClick}>
            {cart.find((item)=> item.title == product.title)? "Added" : "Add to cart" }
        </button>
    </div>)
}