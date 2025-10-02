import React from 'react'
import { useNavigate } from 'react-router-dom'

const Coursecard = ({title,price,id}) => {
    const navigate = useNavigate();
  return (
    <div>
        <p>{title}</p>
        <p>{price}</p>
        <button className='btn btn-primary' onClick={()=>navigate(`/description/${id}`)}>Enroll Now</button>
    </div>
  )
}

export default Coursecard