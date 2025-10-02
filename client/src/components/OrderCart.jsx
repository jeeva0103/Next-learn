import React from 'react'

const OrderCart = ({title,price}) => {
  return (
    <div>
        <h4>{title}</h4>
        <p>{price}</p>
    </div>
  )
}

export default OrderCart