import { CartContext,setCartContext } from "../App"
import React,{useContext} from 'react';

export function CartCard({product} ){

    const cart = useContext(CartContext)
    const setCart = useContext(setCartContext)

    function handleClick(){
    const UpdatedCart = cart.filter((item) => item.title !== product.title)
    setCart(UpdatedCart)
    }

    return(<div className="cart-card">
        <h2>{product.title}</h2>
        <img src={product.img} alt={`${product.title} img`}  />
        <p>{product.description}</p>
        <button>{product.price}$</button>
        <button onClick={handleClick}>Remove</button>
    </div>)
}