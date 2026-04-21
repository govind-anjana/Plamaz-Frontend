import { Route, Routes } from "react-router-dom"
import About from "../pages/about/About"
import Home from "../pages/home/Home"
// import UploadFile from "../pages/uploadFile/UploadFile"
// import ShowTable from "../pages/showData/ShowTable"
import UploadCheck from "../pages/uploadFile/UploadCheck"
import ShowTable from '../pages/uploadFile/ShowTable'
const AllRoutes = () => {
  return (
    <Routes>
         <Route path="/" element={<Home />} />
         <Route path="/about" element={<About />} />
         <Route path="/upload" element={<UploadCheck />} />  
         <Route path="/show" element={<ShowTable />} />  
    </Routes>
  )
}
export default AllRoutes