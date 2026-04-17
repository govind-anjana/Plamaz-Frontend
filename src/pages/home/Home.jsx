import React, { useState } from "react";
import axios from "axios";
import { Upload, FileText, Settings, ArrowRight, Download, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

const Home = () => {
  const [master, setMaster] = useState(null);
  const [mapping, setMapping] = useState(null);
  const [type, setType] = useState("overwrite");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!master || !mapping) {
      toast.error("Please upload both Master and Mapping files", {
        icon: <AlertCircle className="text-red-500" />,
      });
      return;
    }

    setLoading(true);
    const loadingToast = toast.loading("Processing your files...");

    try {
      const formData = new FormData();
      formData.append("master", master);
      formData.append("mapping", mapping);
      formData.append("type", type);

      const res = await axios.post("http://localhost:5000/merge", formData, {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `processed_output_${new Date().getTime()}.xlsx`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success("File processed and downloaded successfully!", {
        id: loadingToast,
        icon: <CheckCircle2 className="text-green-500" />,
      });
    } catch (error) {
      console.error("Error processing files:", error);
      toast.error("An error occurred while processing. Please check if the server is running.", {
        id: loadingToast,
      });
    } finally {
      setLoading(false);
    }
  };

  const FileUploadZone = ({ label, file, setFile, icon: Icon, color }) => (
    <div 
      className={`relative p-8 rounded-2xl border-2 border-dashed transition-all duration-300 group
        ${file 
          ? `border-${color}-500 bg-${color}-500/10` 
          : 'border-slate-700 hover:border-slate-500 bg-slate-800/50 hover:bg-slate-800'
        }`}
    >
      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        accept=".xlsx, .xls, .csv"
      />
      <div className="flex flex-col items-center justify-center space-y-4">
        <div className={`p-4 rounded-full transition-transform duration-300 group-hover:scale-110
          ${file ? `bg-${color}-500 text-white` : 'bg-slate-700 text-slate-400'}`}
        >
          {file ? <FileText size={32} /> : <Icon size={32} />}
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-slate-200">
            {file ? file.name : `Upload ${label}`}
          </p>
          <p className="text-sm text-slate-400 mt-1">
            {file ? `${(file.size / 1024).toFixed(1)} KB` : 'Click or drag and drop Excel file'}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-rose-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl w-full space-y-8 glass-card rounded-3xl p-8 sm:p-12 animate-float">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-500/20 rounded-2xl text-indigo-400 mb-2">
            <Settings className="animate-spin-slow" size={32} />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-rose-400">
            Excel Mapping Tool
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Process and merge your Excel data with precision. Upload your master and mapping files to begin.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <FileUploadZone 
            label="Master File" 
            file={master} 
            setFile={setMaster} 
            icon={Upload} 
            color="indigo" 
          />
          <FileUploadZone 
            label="Mapping File" 
            file={mapping} 
            setFile={setMapping} 
            icon={ArrowRight} 
            color="purple" 
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
          <div className="flex items-center space-x-4">
            <div className="p-2 bg-slate-800 rounded-lg text-slate-400">
              <Settings size={20} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-300">Processing Mode</p>
              <select 
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="bg-transparent text-indigo-400 font-semibold focus:outline-none cursor-pointer text-lg hover:text-indigo-300 transition-colors"
              >
                <option value="overwrite" className="bg-slate-900 text-slate-200">Overwrite Existing</option>
                <option value="merge" className="bg-slate-900 text-slate-200">Merge Differences</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading || !master || !mapping}
            className={`group relative flex items-center justify-center px-8 py-4 rounded-xl text-lg font-bold transition-all duration-300 w-full sm:w-auto
              ${loading || !master || !mapping
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/25 active:scale-95 border border-white/10'
              }`}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin mr-3" size={24} />
                Processing...
              </>
            ) : (
              <>
                Process & Download
                <Download className="ml-3 group-hover:translate-y-1 transition-transform" size={24} />
              </>
            )}
          </button>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-8 border-t border-slate-800/50">
          <div className="flex items-center space-x-3 text-slate-400">
            <div className="h-2 w-2 rounded-full bg-indigo-500" />
            <span className="text-sm">XLSX Support</span>
          </div>
          <div className="flex items-center space-x-3 text-slate-400">
            <div className="h-2 w-2 rounded-full bg-purple-500" />
            <span className="text-sm">Secure Processing</span>
          </div>
          <div className="flex items-center space-x-3 text-slate-400">
            <div className="h-2 w-2 rounded-full bg-rose-500" />
            <span className="text-sm">Instant Download</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;