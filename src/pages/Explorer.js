import {useState,useEffect} from "react"
import TransactionForm from "../components/TransactionForm"
import TransactionItem from "../components/TransactionItem"

export default function Explorer(){

const [data,setData]=useState([])
const [show,setShow]=useState(false)
const [search,setSearch]=useState("")
const [cat,setCat]=useState("All")

useEffect(()=>{
setData(JSON.parse(localStorage.getItem("transactions"))||[])
},[])

const save=d=>{
localStorage.setItem("transactions",JSON.stringify(d))
setData(d)
}

const add=item=>save([...data,{...item,id:Date.now()}])
const del=id=>save(data.filter(i=>i.id!==id))

const filtered=data
.filter(t=>t.title.toLowerCase().includes(search.toLowerCase()))
.filter(t=>cat==="All"||t.category===cat)

return(
<div className="page">

<button onClick={()=>setShow(true)}>Add</button>

<input placeholder="Search"
onChange={e=>setSearch(e.target.value)}/>

<select onChange={e=>setCat(e.target.value)}>
<option>All</option>
<option>Food</option>
<option>Bills</option>
<option>Transport</option>
</select>

{show && <TransactionForm close={()=>setShow(false)} add={add}/>}

{filtered.map(t=>(
<TransactionItem key={t.id} item={t} del={del}/>
))}

</div>
)
}
