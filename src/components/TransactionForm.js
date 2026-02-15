import {useState} from "react"

export default function TransactionForm({close,add}){

const [f,setF]=useState({})

const submit=e=>{
e.preventDefault()
if(!f.title||!f.amount||!f.category)return
add({...f,amount:Number(f.amount)})
close()
}

return(
<div className="modal">
<form className="modalBox" onSubmit={submit}>

<h3>Add Transaction</h3>

<input placeholder="Title"
onChange={e=>setF({...f,title:e.target.value})}/>

<input type="number" placeholder="Amount"
onChange={e=>setF({...f,amount:e.target.value})}/>

<select onChange={e=>setF({...f,category:e.target.value})}>
<option value="">Category</option>
<option>Food</option>
<option>Bills</option>
<option>Transport</option>
</select>

<button>Add</button>
<button type="button" onClick={close}>Cancel</button>

</form>
</div>
)
}
