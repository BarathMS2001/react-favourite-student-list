import { useContext } from "react"
import { studentcontext } from "./studentContextprovider"
import studentbg from "./images/studentbg.jpg"
function Studentlist() {
    const {studentlist,addfavourites,favourites}=useContext(studentcontext)
    
    
    return (
        <div
    className="p-5 min-h-screen bg-cover bg-center bg-no-repeat"
    style={{ backgroundImage: `url(${studentbg})` }}
>

            <h1 className="text-2xl text-center font-medium mb-4 bg-gray-400 border rounded-md w-40 p-1">
                Student List
            </h1>


            <table className="w-full border border-gray-500 border-collapse">

                <thead className="bg-orange-300">
                    <tr>
                        <th className="border p-3">S.No</th>
                        <th className="border p-3">Student ID</th>
                        <th className="border p-3">Student Name</th>
                        <th className="border p-3">Action</th>
                    </tr>
                </thead>

                <tbody className="text-white font-bold">
                    {studentlist.map(function(item, index) {

                        const isFavourite = favourites.some(function(fav) {
                            return fav.Id === item.Id
                        })

                        return (
                            <tr key={item.Id} className="text-center">

                                <td className="border p-3">
                                    {index + 1}
                                </td>

                                <td className="border p-3">
                                    {item.Id}
                                </td>

                                <td className="border p-3">
                                    {item.Studentname}
                                </td>

                                <td className="border p-3">
                                    <button
                                        disabled={isFavourite}
                                        onClick={() => addfavourites(item)}
                                        className="bg-orange-400 font-normal rounded-md p-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
                                    >
                                        {isFavourite ? "Added" : "Add to Favourite"}
                                    </button>
                                </td>

                            </tr>
                        )
                    })}
                </tbody>

            </table>
        </div>
    )
}

export default Studentlist