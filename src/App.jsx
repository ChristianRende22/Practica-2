import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Guitar from './components/Guitar'
import {db} from './data/db.js'


const App = () => {

  function initialCart(){
    const localStorageCart = localStorage.getItem('cart')
    return localStorageCart ? JSON.parse(localStorageCart) : []
  }

  const [data, setData] = useState(db);
  const [cart, setCart] = useState(initialCart);
  useEffect(()=>{
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart])

  function addToCart(guitar){
    const itemIndex = cart.findIndex((item)=> guitar.id === item.id)
    console.log(itemIndex);
    if(itemIndex === -1){
      // no existe el item en el carrito
      guitar.quantity = 1;
      setCart([...cart, guitar]) // lo que está en cart, agrega la nueva guitarra
      // aparece primera toda la info del carrito anterior y luego el array con lo que vamos agregando
    } else {
      // guitarra ya existía en el carrito
      const updatedCart = [...cart] // copia del carrito actual
      updatedCart[itemIndex].quantity++ ;
      setCart(updatedCart);
    }
    // el estado en React es asincrónico, por lo que si llamo a esta función aquí mismo, no veré el carrito actualizado
    // queda solo como una imagen del carrito antes de agregar el nuevo ítem
    }

    function calculateTotal(){
      /*let total = 0;
      for (const guitar of cart) {
        total += guitar.price * guitar.quantity;
      }*/
      let total = cart.reduce((total, item)=> total + item.price * item.quantity, 0);
      return total;
    }

    // CARRITO
    // función remover item del carrito
    function removeFromCart(id){
      setCart(prevCart => prevCart.filter(guitar => guitar.id !== id))
    }

    // función reducir cantidad de un item en el carrito
    function decreaseQuantity(id){
      const updatedCart = cart.map(item => {
        if (item.id === id && item.quantity > 1) {
          return {...item, quantity: item.quantity - 1}
        }
        return item;
      })
      setCart(updatedCart)
    }

    function increaseQuantity(id) {
      const updatedCart = cart.map(item => {
        if(item.id === id && item.quantity < 5) {
          return { ...item, quantity: item.quantity + 1 }
        }
        return item
      })
      setCart(updatedCart)
    }

    function clearCart() {
        setCart([])
    }

  return (
    <>
    <Header cart={cart} total={calculateTotal()} removeFromCart={removeFromCart} increaseQuantity={increaseQuantity}
    decreaseQuantity={decreaseQuantity} clearCart={clearCart}/>
    <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">

          {data.map((guitar)=>(
            <Guitar guitar={guitar} key={guitar.id} addToCart={addToCart}/>
            // identificarlos de manera única
          ))}

        </div>
    </main>
    <Footer/>
    </>
  )
}

export default App;