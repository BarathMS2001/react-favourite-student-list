import { createContext } from "react"
import { useState } from "react"
const studentcontext = createContext()
function StudentcontextProvider({ children }) {


    const studentlist = [
        { Id: 182566, Studentname: "M S Barath" },
        { Id: 297543, Studentname: "Swathi" },
        { Id: 262433, Studentname: "Naveen" },
        { Id: 188922, Studentname: "Karthikeyan" },
        { Id: 287655, Studentname: "sanjaykumar" }
    ]

    const[favourites,setFavourites]=useState([])

    function addfavourites(student){
        let ispresent=false;
        favourites.forEach(function(item){
            if(item.Id===student.Id){
                ispresent=true;   
            }});
            if(ispresent===false){
                setFavourites([...favourites,student])
            }
        

    }
    function removefavourites(student){
               setFavourites(favourites.filter(function(item){
                return item.Id !== student.Id
               }))
            }
    return (
        <studentcontext.Provider value={{ studentlist,favourites,addfavourites, removefavourites }}>
            {children}
        </studentcontext.Provider>

    )
}
export default StudentcontextProvider
export { studentcontext }