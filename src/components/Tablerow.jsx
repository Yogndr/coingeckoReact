import React from 'react'

const Tablerow = ({datas,setDatas}) => {
  return (
    <div>
    <table border="1">
        <thead>
        <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Symbol</th>
            <th>Current_price</th>
            <th>Market_cap</th>
            <th>Total_volume</th>
            <th>Price_change_percentage_24h</th>
        </tr>
        </thead>
        <tbody>
            {datas.map((data,index)=>(
                <tr key={index}>
                    <td ><img src={data.image} alt={data.name} width="30" /></td>
                     <td >{data.name}</td>
                 <td>{data.symbol.toUpperCase()}</td>
                 <td >${data.current_price.toLocaleString()}</td>
                 <td >${data.market_cap.toLocaleString()}</td>
                 <td >${data.total_volume.toLocaleString()}</td>
                <td style={{color:data.price_change_percentage_24h>=0?"green":"red"}}>{data.price_change_percentage_24h.toFixed(2)}%</td>
                </tr>
            ))}
        
            
              

           
        
        </tbody>
    </table>



    </div>
  )
}

export default Tablerow