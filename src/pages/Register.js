import {useState} from "react"
import {useNavigate,Link} from "react-router-dom"

export default function Register(){

const [form,setForm]=useState({})
const nav=useNavigate()

const submit=e=>{
e.preventDefault()

let users=JSON.parse(localStorage.getItem("users"))||[]
users.push(form)
localStorage.setItem("users",JSON.stringify(users))

alert("Registered Successfully")
nav("/login")
}

return(
<form className="authBox" onSubmit={submit}>
<h2>Register</h2>

<input placeholder="Name"
onChange={e=>setForm({...form,name:e.target.value})}/>

<input placeholder="Email"
onChange={e=>setForm({...form,email:e.target.value})}/>

<input type="password" placeholder="Password"
onChange={e=>setForm({...form,password:e.target.value})}/>

<button>Register</button>

<p>Already have account? <Link to="/login">Login</Link></p>
</form>
)
}
