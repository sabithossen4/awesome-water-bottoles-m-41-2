import React from 'react';
import './Bottle.css';

const Bottle = ({bottle,handelAddCart}) => {
  const {name,img, price,stock}= bottle;
  // console.log(bottle)
  return (
    <div className='card'>
      <h3>{name}</h3>
      <img  src={img} alt="" />
      <p>$ {price}</p>
      <p>{stock} remaning</p>
      <button onClick={() => handelAddCart(bottle)}>Buy Now</button>
    </div>
  );
};

export default Bottle;