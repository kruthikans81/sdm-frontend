
import React from 'react'
import axios from 'axios'

export default function Card({ image, name, price, pid }) {

  const stl = {
    backgroundColor: '#ffffff',
    color: '#1f2937',
    width: '230px',
    minHeight: '320px',
    border: '1px solid #e5e7eb',
    borderRadius: '15px',
    overflow: 'hidden',
    boxShadow: '0 5px 20px rgba(0,0,0,0.12)',
    textAlign: 'center',
    fontFamily: 'Arial, sans-serif',
    transition: '0.3s',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  }

  const handleDelete = async (idd) => {
    try {
      const del = await axios.delete(`http://localhost:5555/api/del/${idd}`)
      console.log(del)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div style={stl}>

      {/* Image Section */}
      <div style={{
        backgroundColor: '#f3f4f6',
        padding: '15px',
        height: '180px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <img
          src={image}
          alt={name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            borderRadius: '10px'
          }}
        />
      </div>

      {/* Product Details */}
      <div style={{ padding: '15px' }}>

        <h2 style={{
          fontSize: '19px',
          fontWeight: 'bold',
          margin: '5px 0 10px',
          color: '#312e81'
        }}>
          {name}
        </h2>

        <p style={{
          fontSize: '21px',
          fontWeight: 'bold',
          color: '#4f46e5',
          margin: '10px 0 15px'
        }}>
          ₹ {price}
        </p>

        {/* Delete Button */}
        <button
          onClick={() => handleDelete(pid)}
          style={{
            width: '100%',
            padding: '11px',
            background: 'linear-gradient(135deg, #ef4444, #dc2626)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '15px',
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 3px 8px rgba(239,68,68,0.25)'
          }}
        >
          🗑 Delete Product
        </button>

      </div>
    </div>
  )
}
