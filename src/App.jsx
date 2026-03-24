import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [count, setCount] = useState(0);
  const [disableButton, setDisableButton] = useState(false);

  async function fetchProducts() {

    try {
      setLoading(true)
      const response = await fetch(`https://dummyjson.com/products?limit=20&skip=${count === 0 ? 0 : count * 20}`);
      const result = await response.json();
      
      if(result && result.products && result.products.length) {
        setProducts((prevData) => [...prevData, ...result.products])
        setLoading(false)
      }

     }catch(e) {
       console.log(e)
       setLoading(false)
     }
  }

  useEffect(() => {
      fetchProducts()
  },[count])

  useEffect(() => {
      if(products && products.length === 100) setDisableButton(true)
  },[products])
   
  if(loading) {
    return <div>Loading Data ! Please wait </div>
  }

  return <div className='container'>
       <div className='product-container'>
        {
          products && products.length ? 
           products.map(items => (
           <div className='product' 
              key={items.id}>
              <img src={items.thumbnail} alt={items.title}/>
              <p>{items.title}</p>
           </div>))
          : null
        }
       </div>
       <div className='button-container'>
        <button disabled={disableButton} onClick={() => setCount(count+1)}>Load More Products</button>

       </div>
       <div className='disbutton'>
        {
          disableButton ? <p>You have reached to 100 products</p> : null
        }
       </div>
       
  </div>
}

export default App
