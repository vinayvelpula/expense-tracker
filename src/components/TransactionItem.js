export default function TransactionItem({item,del}){

return(
<div className="item">

<div>
<h4>{item.title}</h4>
<p>{item.category}</p>
</div>

<div>
₹{item.amount}
<button onClick={()=>del(item.id)}>X</button>
</div>

</div>
)
}
