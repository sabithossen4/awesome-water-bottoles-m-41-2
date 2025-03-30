import React, { useState } from 'react';
import { use } from 'react';
import Bottle from '../Bottle/Bottle';
import './Bottles.css'


const Bottles = ({bottlesPromise}) => {

  const [cart, setcart] = useState([]);

  const handelAddCart = (bottle) =>{
    console.log('Bottle will be add to the cart', bottle);
    const newCart = [...cart, bottle];
    setcart(newCart);
  }
   

   const bottles = use(bottlesPromise);
  //  console.log(bottles);
  return (
    <div>
      <h3>Bottole : {bottles.length}</h3>
      <p> Add to cart : {cart.length}</p>  
     <div className='bottles-container'>
     {
        bottles.map(bottle=> 
        <Bottle 
          bottle={bottle} 
          key={bottle.id}
          handelAddCart={handelAddCart}>
        </Bottle>
      )
      }
     </div>
    </div>
  );
};
 
export default Bottles;