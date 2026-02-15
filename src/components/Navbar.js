import {Link} from "react-router-dom"
import {useContext} from "react"
import {AuthContext} from "../context/AuthContext"

export default function Navbar(){

const {user,logout}=useContext(AuthContext)

return(
<div className="nav">
<h2>Expense Tracker</h2>

{user && (
<div>
<Link to="/">Dashboard</Link>
<Link to="/explorer">Transactions</Link>
<button onClick={logout}>Logout</button>
</div>
)}

</div>
)
}
