import {useEffect,useState} from "react"

export default function Dashboard(){

const [data,setData]=useState([])

useEffect(()=>{
setData(JSON.parse(localStorage.getItem("transactions"))||[])
},[])

const total=data.reduce((s,t)=>s+t.amount,0)

return(
<div className="page">
<h1>Total Expense ₹{total}</h1>
</div>
)
}
