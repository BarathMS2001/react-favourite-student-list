import {BrowserRouter,Routes,Route} from "react-router-dom"
import Studentlist from "./Studentlist"
import Favstudentlist from "./Favstudentlist"
import { Link } from "react-router-dom"
function Header(){
    return(
        <BrowserRouter>
         <div className="bg-orange-300 p-2 flex justify-center gap-36">
            <Link to={"/"} className="text-xl font-medium bg-gray-300 border rounded-md p-1 text-orange-400">Student List</Link>
         <Link to={"/Favstudentlist"} className="text-xl font-medium bg-gray-300 border rounded-md p-1 text-orange-400">Favourite Student List</Link>
         </div>
         
        <Routes>
            <Route path="/" element={<Studentlist/>}></Route>
            <Route path="/Favstudentlist" element={<Favstudentlist/>}></Route>
            </Routes>
            </BrowserRouter>
    )
}
export default Header