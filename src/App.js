
import StudentcontextProvider from "./studentContextprovider"
import Header from "./Header"


function App() {
  
  return (
    <>
    
    <StudentcontextProvider>
      <Header/>       
        </StudentcontextProvider>
   </>
  )
}
export default App
