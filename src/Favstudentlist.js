import { useContext } from "react"
import { studentcontext } from "./studentContextprovider"
import studentbg from "./images/studentbg.jpg"
    function Favstudentlist(){

const { favourites,removefavourites } = useContext(studentcontext);

    console.log("Favstudentlist Data:", favourites);


    return (
         <div
            className="p-5 min-h-screen bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${studentbg})` }}>

            <h1 className="text-2xl text-center font-medium mb-4 bg-gray-400 border rounded-md w-56 p-1">
                Favourite Students
            </h1>
            {favourites.length===0?<p className="text-2xl text-red-600 text-center font-medium mb-4 bg-gray-400 border rounded-md max-w-fit p-1">You haven't added anthing yet!</p>:""}

            <table className="w-full border border-gray-400 border-collapse">

                <thead className="bg-orange-300">
                    <tr>
                        <th className="border p-3">S.No</th>
                        <th className="border p-3">Student ID</th>
                        <th className="border p-3">Student Name</th>
                        <th className="border p-3">Action</th>
                    </tr>
                </thead>

                <tbody className="text-white font-bold">
                    {favourites.map(function(item, index) {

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
                                        onClick={() => removefavourites(item)}
                                        className="bg-orange-400 font-normal rounded-md p-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
                                    >Remove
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

export default Favstudentlist