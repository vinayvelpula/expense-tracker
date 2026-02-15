import {BrowserRouter,Routes,Route} from "react-router-dom"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import Explorer from "./pages/Explorer"
import Navbar from "./components/Navbar"
import ProtectedRoute from "./components/ProtectedRoute"
import {AuthProvider} from "./context/AuthContext"

export default function App(){
return(
<AuthProvider>
<BrowserRouter>
<Navbar/>
<Routes>
<Route path="/login" element={<Login/>}/>
<Route path="/register" element={<Register/>}/>
<Route path="/" element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
<Route path="/explorer" element={<ProtectedRoute><Explorer/></ProtectedRoute>}/>
</Routes>
</BrowserRouter>
</AuthProvider>
)
}
