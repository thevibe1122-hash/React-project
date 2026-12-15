import { ProductCard } from "../components/productCard"
import { CartContext,setCartContext } from "../App"
import React,{useContext} from 'react';


function Products(){
    const cart = useContext(CartContext)
    const setCart = useContext(setCartContext)
    const protiens = {title: "Protien powder", description: "protien powder is used" , price: 40 ,img: "src/assets/20250712_144243.jpg"}
    const creatine = {title: "Creatine", description: "Creatine  is used" , price: 25,img: "src/assets/20250712_144243.jpg"}
    const massGainers = {title: "Mass Gainers ", description: "Mass Gainers are used" , price: 50 ,img: "src/assets/20250712_144243.jpg"}
    const ProductX = {title: "Product X ", description: "Precide with causion" , price: 250 ,img: "src/assets/20250712_144243.jpg"}
    const Hydrolits = {title: "Hydrilyte ", description: "Fancy water" , price: 80 ,img: "src/assets/20250712_144243.jpg"}
    const Electrolytes = {title: "Electrolytes ", description: "Fancy salt" , price: 48 ,img: "src/assets/20250712_144243.jpg"}
    const Fiber = {title: "Fiber ", description: "run out" , price: 8 ,img: "src/assets/20250712_144243.jpg"}
    const Vitamines = {title: "Vitamines ", description: "of Ideas" , price: 48 ,img: "src/assets/20250712_144243.jpg"}

    const Products = [protiens,Vitamines,creatine,massGainers,ProductX,Hydrolits,Electrolytes,Fiber]
    return(<div className="product-container">
            <h1>These are our products</h1>
            <div className="product">
                {Products.map((p,index)=>{
                    return(<>
                        < CartContext.Provider value = {cart}>
                        <setCartContext.Provider value = {setCart}>
                                    <ProductCard product = {p} key={index} />
                        </setCartContext.Provider>
                        </CartContext.Provider>
                        
                    </>)
                })}
            </div> 
             
    </div>    
    )
}

export default Products;