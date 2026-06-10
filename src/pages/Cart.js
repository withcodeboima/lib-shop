import { useTitle } from "../hooks/useTitle";
import { CartCard } from "../components";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";


export const Cart = () => {
  const {total, cartList} = useContext(CartContext);
  console.log(cartList)
  useTitle("Cart");
  
  


  return (
    <main>
      <section className="cart">
        <h1>Cart Items: {cartList.length} / ${total}</h1>
        { cartList.map((product) => (
          <CartCard key={product.id} product={product} />
        )) }        
      </section>
    </main>
  )
}
