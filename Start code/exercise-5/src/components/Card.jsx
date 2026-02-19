import React from 'react'

export default function Card({ name, age, gender, hobby, imageSrc, imageAlt }) {
  return (
    <div className='card'>
      <img src={imageSrc} alt={imageAlt} />
      <div className='info'>
        <h2>Name: {name}</h2>
        <p>Age: {age}</p>
        <p>Gender: {gender}</p>
        <p>Hobby: {hobby}</p>
      </div>
    </div>
  )
}