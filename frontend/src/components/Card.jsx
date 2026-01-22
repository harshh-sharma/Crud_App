import React from 'react'

const Card = ({title, description , status="Pending"}) => {
  return (
    <div>
        <h1>{title}</h1>
        <p>{description}</p>
        <p>{status}</p>
    </div>
  )
}

export default Card