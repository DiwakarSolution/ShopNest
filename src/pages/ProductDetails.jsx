import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { addToCart } from '../store/cartSlice'
import Status from '../components/Status'

export default function ProductDetails() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const product = useSelector((s) => s.products.items.find((p) => p.id === Number(id)))
  const [image, setImage] = useState('')
  useEffect(() => setImage(''), [id])
  return (
    <Status>
      {!product ? <p>Product not found.</p> : (
        <div className="details">
          <div>
            <img className="big" src={image || product.images[0]} alt={product.title} />
            <div className="thumbs">
              {product.images.map((src, i) => (
                <button key={src} onClick={() => setImage(src)}><img src={src} alt={`View ${i + 1}`} /></button>
              ))}
            </div>
          </div>
          <div>
            <h1>{product.title}</h1>
            <p>{product.description}</p>
            <h2>${product.price}</h2>
            <p>{product.discountPercentage}% off offer, {product.stock} in stock</p>
            <button onClick={() => dispatch(addToCart(product))}>Add to cart</button>
          </div>
        </div>
      )}
    </Status>
  )
}
