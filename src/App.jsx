import { useEffect, useState } from 'react'

import './App.css'
import Tablerow from './components/Tablerow';

function App() {
 const[datas,setDatas]=useState([]);
 useEffect(()=>{
  fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false")
  .then(res=>res.json())
  .then(data=>setDatas(data))
  .catch(err=>console.log(err))
   },[])

  return (
    <>
      <Tablerow datas={datas} />
    </>
  )
}

export default App
