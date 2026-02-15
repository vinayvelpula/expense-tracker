import {useState,useContext} from "react"
import {AuthContext} from "../context/AuthContext"
import {useNavigate,Link} from "react-router-dom"

export default function Login(){

const [form,setForm]=useState({})
const {login}=useContext(AuthContext)
const nav=useNavigate()

const submit=e=>{
e.preventDefault()

const users=JSON.parse(localStorage.getItem("users"))||[]

const user=users.find(
u=>u.email===form.email && u.password===form.password
)

if(!user) return alert("Invalid Credentials")

login(user)
nav("/")
}

return(
<form className="authBox" onSubmit={submit}>
<h2>Login</h2>

<input placeholder="Email"
onChange={e=>setForm({...form,email:e.target.value})}/>

<input type="password" placeholder="Password"
onChange={e=>setForm({...form,password:e.target.value})}/>

<button>Login</button>

<p>Don't have account? <Link to="/register">Register</Link></p>
</form>
)
}
