import { useState, useEffect } from "react";
import { Routes, Route } from "react-router";
import HeaderPage from "./pages/header";
import HomePage from "./pages/home";
import AboutPage from "./pages/about";
import NotFoundPage from "./pages/not-found";
import CoinDetailsPage from "./pages/coin-details";

const API_URL = import.meta.env.VITE_API_URL


const App = () => {
 
  const [coins, setCoins] = useState([])
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState(null)
  // Setting the limit to 50, 100 does NOT work..
  const [limit,setLimit] = useState(10)
  const [filter,setFilter] = useState('')
  const [sortBy,setSortBy] = useState('market_cap_desc')
  
  useEffect(() => {
    const fetchCoins = async () => {
      try{
        const res = await fetch(
          `${API_URL}&order=${sortBy}&per_page=${limit}&page=1&sparkline=false`)
        if(!res.ok) throw new Error('Failed to fetch data..')
        const data = await res.json()        
        setCoins(data)  
      } 
      catch (err) {
        setError(err)
      } finally {
        setLoading(false)
      } 
    }
    fetchCoins()
    // Fetch-then syntax. Preferably use Async await syntax
    // fetch(API_URL)
    //   .then((res) => {
    //   if(!res.ok) throw new Error('Failed to fetch data')
    //   return res.json()  
    // })
    //   .then((data) => {
    //   console.log(data);
    //   setCoins(data)
    //   setLoading(false)
    // })
    //   .catch((err) => {
    //   setError(err.message)
    //   setLoading(false)
    // })
  },[limit])  

  console.log(loading, error);
  return ( 
  <>
  <HeaderPage/>
  <Routes>
    <Route path="/" element={
      <HomePage 
         coins={coins}
         loading={loading}
         error={error}
         limit={limit}
         setLimit={setLimit}
         filter={filter}
         setFilter={setFilter}
         sortBy={sortBy}
         setSortBy={setSortBy}
      />      
    }/>
    <Route path="/about" element={<AboutPage />}/>  
    <Route path='/coins/:id' element={<CoinDetailsPage />}/>
    <Route path='*' element={<NotFoundPage />}/>  
  </Routes>
  </>      
   );
}
 
export default App;