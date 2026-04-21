
import { BrowserRouter } from "react-router-dom"
import "./index.css";
import { Toaster } from "react-hot-toast";
import AllRoutes from './routes/routes';
import Navbar from "./components/Navbar";
import UploadCheck from "./pages/uploadFile/UploadCheck";
import ShowTable from "./pages/uploadFile/ShowTable";
// import ShowTable from "./pages/showData/ShowTable";
import { useState } from "react";
import UploadFile from "./pages/uploadFile/UploadFile";
const App = () => {

    const [data, setData] = useState([]);
  return (
    <div className="min-h-screen bg-transparent">
      <BrowserRouter>
       {/* <UploadCheck setData={setData} /> */}
       <UploadFile setData={setData}/>
      <ShowTable data={data} />
      {/* <ShowTable/> */}
        {/* <Navbar /> */}
        <main className="pt-24 transition-all duration-500">
          {/* <AllRoutes /> */}
        </main>
        <Toaster
          position="bottom-right"
          reverseOrder={false}
          toastOptions={{
            duration: 5000,
            style: {
              background: "#1e293b",
              color: "#f8fafc",
              borderRadius: "16px",
              padding: "16px 24px",
              fontSize: "14px",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(12px)",
            },
            success: {
              iconTheme: {
                primary: "#10b981",
                secondary: "#fff",
              },
            },
            error: {
              iconTheme: {
                primary: "#ef4444",
                secondary: "#fff",
              },
            },
          }}
        />
      </BrowserRouter>
    </div>
  )
}

export default App
