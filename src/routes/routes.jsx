import { Route, Routes } from "react-router-dom"
import About from "../pages/about/About"
import Home from "../pages/home/Home"
import UploadFile from "../pages/uploadFile/UploadFile"

const AllRoutes = () => {
  return (
    <Routes>
         <Route path="/" element={<Home />} />
         <Route path="/about" element={<About />} />
         <Route path="/upload" element={<UploadFile />} />  
    </Routes>
  )
}
export default AllRoutes