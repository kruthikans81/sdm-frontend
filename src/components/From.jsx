
import React, { useEffect, useState } from 'react'
import Card from './Card'
import axios from 'axios'

export default function From() {
  const [data, setData] = useState({
    pname: '',
    pprice: '0',
    pimage: ''
  })

  const [Products, setProducts] = useState([])

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://localhost:5555/api/add", data)
      console.log(res)
      alert("data added")
    } catch (error) {
      console.log(error)
      alert(error)
    }
  }

  const func = async () => {
    try {
      const api = await axios.get("http://localhost:5555/api/get")
      setProducts(api.data.data)
      console.log(api)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => func, [Products])

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #e0e7ff, #f5f3ff)',
      padding: '40px 20px',
      fontFamily: 'Arial, sans-serif'
    }}>

      <h1 style={{
        textAlign: 'center',
        color: '#312e81',
        marginBottom: '30px',
        fontSize: '32px'
      }}>
        Product Management
      </h1>

      {/* Form Section */}
      <div style={{
        maxWidth: '450px',
        margin: 'auto',
        backgroundColor: '#ffffff',
        padding: '30px',
        borderRadius: '16px',
        boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
        marginBottom: '45px'
      }}>

        <h2 style={{
          textAlign: 'center',
          color: '#4338ca',
          marginBottom: '25px'
        }}>
          Add New Product
        </h2>

        <label style={labelStyle}>Product Name</label>
        <input
          type="text"
          placeholder="Enter product name"
          name="pname"
          onChange={handleChange}
          value={data.pname}
          style={inputStyle}
        />

        <label style={labelStyle}>Image URL</label>
        <input
          type="text"
          placeholder="Enter image URL"
          name="pimage"
          onChange={handleChange}
          value={data.pimage}
          style={inputStyle}
        />

        <label style={labelStyle}>Price</label>
        <input
          type="text"
          placeholder="Enter product price"
          name="pprice"
          onChange={handleChange}
          value={data.pprice}
          style={inputStyle}
        />

        <button
          onClick={handleSubmit}
          style={{
            width: '100%',
            padding: '13px',
            marginTop: '15px',
            background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 4px 10px rgba(79,70,229,0.3)'
          }}
        >
          + Add Product
        </button>

      </div>

      {/* Products Section */}
      <h2 style={{
        textAlign: 'center',
        color: '#312e81',
        marginBottom: '25px'
      }}>
        Our Products
      </h2>

      <div style={{
        display: 'flex',
        gap: '25px',
        justifyContent: 'center',
        flexWrap: 'wrap',
        padding: '10px'
      }}>
        {Products.map((prod, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: 'white',
              padding: '12px',
              borderRadius: '14px',
              boxShadow: '0 5px 18px rgba(0,0,0,0.1)',
              transition: '0.3s'
            }}
          >
            <Card
              image={prod.pimage}
              name={prod.pname}
              price={prod.pprice}
              pid={prod._id}
            />
          </div>
        ))}
      </div>

    </div>
  )
}

const labelStyle = {
  display: 'block',
  marginBottom: '8px',
  color: '#374151',
  fontWeight: '600',
  fontSize: '14px'
}

const inputStyle = {
  width: '100%',
  padding: '12px',
  marginBottom: '20px',
  border: '1px solid #d1d5db',
  borderRadius: '8px',
  outline: 'none',
  fontSize: '14px',
  boxSizing: 'border-box',
  backgroundColor: '#f9fafb'
}
