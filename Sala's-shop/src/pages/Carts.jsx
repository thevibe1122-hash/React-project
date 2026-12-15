import { CartContext } from "../App"
import React,{useContext} from 'react';
import { CartCard } from "../components/cartCard";

export function Cart(){

    const cart = useContext(CartContext)
    
    return(
        <div className="cart-container">
            <div className="cart">
                {
                    cart.map(
                        (item)=> {
                            if(item.title){
                                return(
                                    <CartCard product={item}/>
                                )
                            }
                        }
                    )
                }    
            </div>  
            < button className="checkout" title="Check out" >✅</button>  
        </div>
    )
}