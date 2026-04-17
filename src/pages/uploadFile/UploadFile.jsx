import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import * as XLSX from "xlsx";
import { 
  FileText, 
  UploadCloud, 
  Download, 
  Eye, 
  Trash2, 
  CheckCircle2, 
  AlertTriangle, 
  Info,
  ChevronRight,
  Database,
  Layers,
  Sparkles,
  Loader2,
  X,
  Search,
  Filter,
  Maximize2
} from "lucide-react";

const columnsStatus = [
  { name: "ID", status: "mapped" },
  { name: "First Name", status: "mapped" },
  { name: "Last Name", status: "mapped" },
  { name: "Email", status: "pending" },
  { name: "Phone", status: "pending" },
  { name: "Company", status: "mapped" },
  { name: "Country", status: "pending" },
];

const keyColumnOptions = [
  { id: "id", label: "ID", desc: "Unique numeric identifier for each record" },
  { id: "email", label: "Email", desc: "Primary contact email address" },
  { id: "phone", label: "Phone", desc: "Contact phone number (any format)" },
  { id: "company", label: "Company", desc: "Company or organization name" },
  { id: "first_name", label: "First Name", desc: "Customer's given name" },
  { id: "last_name", label: "Last Name", desc: "Customer's family name" },
];

const cleaningOptions = [
  { id: "trim", label: "Trim whitespace", desc: "Remove leading/trailing spaces from all values" },
  { id: "nonprint", label: "Remove non-printable characters", desc: "Strip invisible/control characters" },
  { id: "case", label: "Ignore capitalization", desc: "Normalize casing for comparisons" },
];

const PreviewModal = ({ isOpen, onClose, data, onDownload }) => {
  if (!isOpen || !data || data.length === 0) return null;

  const headers = Object.keys(data[0]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative w-full max-w-7xl h-full max-h-[90vh] glass-card rounded-[32px] flex flex-col overflow-hidden border border-white/10 shadow-3xl animate-in zoom-in-95 duration-300">
        
        {/* Modal Header */}
        <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
              <Eye size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-black text-white tracking-tight">Data Preview</h2>
              <p className="text-sm text-slate-400 font-bold uppercase tracking-widest mt-0.5">Showing first {data.length} records</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
             <button 
              onClick={onDownload}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
            >
              <Download size={18} />
              Download Final File
            </button>
            <button 
              onClick={onClose}
              className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all border border-white/5"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Modal Toolbar (Filters/Search Placeholder) */}
        <div className="px-8 py-4 border-b border-white/5 bg-white/[0.01] flex items-center gap-6">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
            <input 
              type="text" 
              placeholder="Filter preview data..." 
              className="w-full bg-slate-900 border border-white/5 rounded-xl py-2.5 pl-11 pr-4 text-sm text-slate-300 focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
          <div className="flex items-center gap-4 text-slate-500 text-sm font-bold">
            <div className="flex items-center gap-2 cursor-pointer hover:text-slate-300 transition-colors">
              <Filter size={16} />
              <span>Sort By</span>
            </div>
            <div className="w-px h-4 bg-white/5" />
            <div className="flex items-center gap-2 cursor-pointer hover:text-slate-300 transition-colors">
              <Maximize2 size={16} />
              <span>Full View</span>
            </div>
          </div>
        </div>

        {/* Modal Content (Table) */}
        <div className="flex-1 overflow-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-full">
            <thead className="sticky top-0 z-20">
              <tr className="bg-slate-900/90 backdrop-blur-sm shadow-sm">
                {headers.map((header) => (
                  <th key={header} className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-widest border-b border-white/5">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {data.map((row, idx) => (
                <tr key={idx} className="hover:bg-white/[0.02] transition-colors group">
                  {headers.map((header) => (
                    <td key={`${idx}-${header}`} className="px-6 py-4 text-sm text-slate-300 font-medium group-hover:text-slate-100 transition-colors whitespace-nowrap">
                      {row[header] === null || row[header] === undefined ? 
                        <span className="text-slate-600 italic text-xs">null</span> : 
                        String(row[header])
                      }
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal Footer */}
        <div className="px-8 py-5 border-t border-white/5 bg-white/[0.02] flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
              <span>Processed {headers.length} columns</span>
            </div>
            <div className="w-px h-3 bg-white/10" />
            <span>XLSX Output Ready</span>
          </div>
          <p className="text-[10px] font-black text-slate-600 uppercase tracking-tighter">
            Preview is local. No data is stored on our servers.
          </p>
        </div>
      </div>
    </div>
  );
};

const UploadFile = () => {
  const [strategy, setStrategy] = useState("merge");
  const [delimiter, setDelimiter] = useState("//");
  const [selectedKeys, setSelectedKeys] = useState(["id", "email"]);
  const [selectedCleaning, setSelectedCleaning] = useState(["trim"]);
  const [activeStep] = useState(1);
  const [masterFile, setMasterFile] = useState(null);
  const [mappingFile, setMappingFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  // Preview Specific State
  const [previewData, setPreviewData] = useState([]);
  const [processedBlob, setProcessedBlob] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleKey = (id) => {
    setSelectedKeys((prev) =>
      prev.includes(id) ? prev.filter((k) => k !== id) : [...prev, id]
    );
  };

  const toggleCleaning = (id) => {
    setSelectedCleaning((prev) =>
      prev.includes(id) ? prev.filter((k) => k !== id) : [...prev, id]
    );
  };

  const handleUpload = async () => {
    if (!masterFile || !mappingFile) {
      toast.error("Please select both Master and Mapping files.");
      return;
    }

    setIsUploading(true);
    const loadingToast = toast.loading("Processing data mapping...");

    const formData = new FormData();
    formData.append("master", masterFile);
    formData.append("mapping", mappingFile);
    formData.append("type", strategy);
    formData.append("delimiter", delimiter);
    formData.append("keyColumns", JSON.stringify(selectedKeys));

    try {
      let blobData;
      try {
        const response = await axios.post("http://localhost:5000/merge", formData, {
          responseType: "blob",
        });
        blobData = response.data;
      } catch (apiError) {
        console.warn("Backend not reachable. Mocking success with Master File.");
        toast("Backend offline. Using simulated data for UI testing.", { id: loadingToast, icon: '⚠️' });
        // Mock processing delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        blobData = masterFile; // Fallback to show UI
      }

      // Handle Blob for Preview
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const json = XLSX.utils.sheet_to_json(worksheet, { range: 0 }); // Get all rows or limit
        
        setPreviewData(json.slice(0, 100)); // Limit preview to 100 rows for performance
        setProcessedBlob(blobData);
        setIsModalOpen(true);
        if (blobData === masterFile) {
           toast.success("Ready for review! (Simulated)", { id: loadingToast });
        } else {
           toast.success("Ready for review!", { id: loadingToast });
        }
      };
      reader.readAsArrayBuffer(blobData);

    } catch (error) {
      console.error("Upload failed:", error);
      toast.error("Process failed completely.", { id: loadingToast });
    } finally {
      setIsUploading(false);
    }
  };

  const handleDownload = () => {
    if (!processedBlob) return;
    
    const url = window.URL.createObjectURL(new Blob([processedBlob]));
    const a = document.createElement("a");
    a.href = url;
    a.download = `processed_data_${new Date().getTime()}.xlsx`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast.success("File downloaded!");
  };

  const steps = [
    { num: 1, label: "Key Columns", icon: Database },
    { num: 2, label: "Strategy", icon: Layers },
    { num: 3, label: "Clean Data", icon: Sparkles },
  ];

  return (
    <div className="min-h-screen bg-transparent text-slate-100 flex font-sans">
      
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[10%] left-[10%] w-[30%] h-[30%] bg-blue-600/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px]" />
      </div>

      <PreviewModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        data={previewData}
        onDownload={handleDownload}
      />

      {/* ── LEFT SIDEBAR ── */}
      <aside className="hidden md:flex flex-col w-[300px] min-h-screen bg-slate-900/50 backdrop-blur-xl border-r border-white/10 shrink-0">

        {/* Header */}
        <div className="px-6 py-5 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
              <Database size={18} className="text-white" />
            </div>
            <span className="text-sm font-bold text-slate-100 tracking-tight">Data Explorer</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-8">

          {/* Master File Upload */}
          <div className="space-y-3">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Configuration Master</p>
            <label className={`relative overflow-hidden border-2 border-dashed rounded-2xl p-6 flex flex-col items-center gap-2 cursor-pointer transition-all duration-300 group ${masterFile ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-slate-700 hover:border-blue-500/50 hover:bg-white/5'}`}>
              <div className={`transition-colors duration-300 ${masterFile ? 'text-emerald-400' : 'text-slate-500 group-hover:text-blue-400'}`}>
                {masterFile ? <CheckCircle2 size={24} /> : <UploadCloud size={24} />}
              </div>
              <p className="text-[12px] font-semibold text-slate-300 text-center truncate w-full px-2">
                {masterFile ? masterFile.name : 'Select Master List'}
              </p>
              <input type="file" className="sr-only" accept=".xlsx,.xls" onChange={(e) => setMasterFile(e.target.files[0])} />
            </label>
          </div>

          {/* Mapping File Upload */}
          <div className="space-y-3">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Input Source</p>
            <label className={`relative overflow-hidden border-2 border-dashed rounded-2xl p-6 flex flex-col items-center gap-2 cursor-pointer transition-all duration-300 group ${mappingFile ? 'border-amber-500/50 bg-amber-500/5' : 'border-slate-700 hover:border-indigo-500/50 hover:bg-white/5'}`}>
              <div className={`transition-colors duration-300 ${mappingFile ? 'text-amber-400' : 'text-slate-500 group-hover:text-indigo-400'}`}>
                {mappingFile ? <CheckCircle2 size={24} /> : <UploadCloud size={24} />}
              </div>
              <p className="text-[12px] font-semibold text-slate-300 text-center truncate w-full px-2">
                {mappingFile ? mappingFile.name : 'Select Mapping File'}
              </p>
              <input type="file" className="sr-only" accept=".xlsx,.xls" onChange={(e) => setMappingFile(e.target.files[0])} />
            </label>
          </div>

          {/* Uploaded File Card */}
          <div className="glass-card rounded-2xl p-5 space-y-4 border border-white/5 shadow-xl">
            <div className="flex items-start gap-3">
              <div className="mt-1 text-blue-400 bg-blue-400/10 p-2 rounded-lg shrink-0"><FileText size={18} /></div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-100 truncate">current_buffer.xlsx</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="text-[10px] font-medium text-slate-400 bg-slate-800/80 px-2 py-1 rounded-md border border-white/5">128 KB</span>
                  <span className="text-[10px] font-medium text-slate-400 bg-slate-800/80 px-2 py-1 rounded-md border border-white/5">1,842 rows</span>
                </div>
              </div>
            </div>
            <div className="border-t border-white/5 pt-4">
              <p className="text-[11px] font-bold text-slate-500 mb-3 uppercase tracking-widest">Active Schema</p>
              <div className="flex flex-wrap gap-2">
                {["ID", "Name", "Email"].map((col) => (
                  <span key={col} className="text-[10px] font-bold text-blue-300 bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded-full">{col}</span>
                ))}
                <span className="text-[10px] font-bold text-slate-500 bg-slate-800/80 px-2.5 py-1 rounded-full border border-white/5">+4</span>
              </div>
            </div>
          </div>

          {/* Column Mapping Status */}
          <div className="space-y-4">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Internal Mapping</p>
            <div className="space-y-2">
              {columnsStatus.map((col) => (
                <div key={col.name} className="flex items-center justify-between py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-transparent hover:border-white/5 group">
                  <span className="text-xs font-medium text-slate-300">{col.name}</span>
                  {col.status === "mapped" ? (
                    <span className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full border border-emerald-400/20">
                      <CheckCircle2 size={10} /> Mapped
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-slate-500 bg-slate-800 px-2 py-1 rounded-full border border-white/5 group-hover:bg-slate-700 transition-colors">Pending</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <main className="flex-1 min-w-0 overflow-y-auto">
        <div className="max-w-[1000px] mx-auto px-6 md:px-12 py-10 space-y-10">

          {/* Stepper */}
          <div className="flex items-center justify-center sm:justify-start gap-4 flex-wrap">
            {steps.map((step, idx) => {
              const StepIcon = step.icon;
              return (
                <div key={step.num} className="flex items-center group">
                  <div className={`flex items-center gap-3 px-5 py-2.5 rounded-2xl transition-all duration-300 ${
                    step.num === activeStep
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30 ring-4 ring-blue-600/10"
                      : "bg-white/5 text-slate-500 hover:text-slate-300 hover:bg-white/10"
                  }`}>
                    <StepIcon size={16} />
                    <span className="text-sm font-bold whitespace-nowrap">{step.label}</span>
                  </div>
                  {idx < steps.length - 1 && (
                    <ChevronRight size={16} className="text-slate-700 mx-2" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Title Section */}
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Advanced Mapping Config
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">
              Define your unique record identifiers and validation strategies to ensure highest data integrity during the merge process.
            </p>
          </div>

          {/* Key Column Selection Grid */}
          <div className="glass-card rounded-3xl p-8 border border-white/5 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 text-blue-500/10 group-hover:text-blue-500/20 transition-colors pointer-events-none">
              <Database size={120} />
            </div>
            <div className="relative">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-xl font-bold text-white">Identity Resolution</h3>
                  <p className="text-sm text-slate-500 mt-1">Select columns that uniquely identify a record across both data sources.</p>
                </div>
                {selectedKeys.length > 0 && (
                  <span className="bg-blue-600/20 text-blue-400 text-xs font-bold px-3 py-1 rounded-lg border border-blue-500/20">
                    {selectedKeys.length} Selected
                  </span>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {keyColumnOptions.map((col) => {
                  const isSelected = selectedKeys.includes(col.id);
                  return (
                    <label
                      key={col.id}
                      className={`relative flex flex-col gap-3 p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                        isSelected
                          ? "bg-blue-600/10 border-blue-600/50 shadow-inner"
                          : "bg-white/5 border-transparent hover:border-slate-700 hover:bg-white/[0.08]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={isSelected}
                        onChange={() => toggleKey(col.id)}
                      />
                      <div className="flex items-center justify-between">
                        <p className={`text-base font-bold ${isSelected ? "text-blue-100 font-extrabold" : "text-slate-300"}`}>{col.label}</p>
                        <div className={`w-5 h-5 rounded-md flex items-center justify-center transition-all ${
                          isSelected ? "bg-blue-500 text-white" : "bg-slate-800 border-2 border-slate-700"
                        }`}>
                          {isSelected && <CheckCircle2 size={14} />}
                        </div>
                      </div>
                      <p className="text-[13px] text-slate-500 leading-relaxed">{col.desc}</p>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Action Alerts & Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {selectedKeys.length === 0 ? (
              <div className="flex items-center gap-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl p-5 animate-pulse">
                <div className="text-rose-400 bg-rose-400/10 p-2 rounded-xl shrink-0"><AlertTriangle size={20} /></div>
                <p className="text-sm font-semibold text-rose-300">Minimum requirement: Select at least one identity key.</p>
              </div>
            ) : (
              <div className="flex items-center gap-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-5">
                <div className="text-emerald-400 bg-emerald-400/10 p-2 rounded-xl shrink-0"><CheckCircle2 size={20} /></div>
                <p className="text-sm font-semibold text-emerald-300">Identity keys validated. Ready for processing.</p>
              </div>
            )}
            <div className="flex items-center gap-4 bg-blue-500/10 border border-blue-500/20 rounded-2xl p-5">
              <div className="text-blue-400 bg-blue-400/10 p-2 rounded-xl shrink-0"><Info size={20} /></div>
              <p className="text-sm font-semibold text-blue-300 leading-snug">
                Fuzzy matching will be applied if exact results are not found.
              </p>
            </div>
          </div>

          {/* Mapping Strategy */}
          <div className="glass-card rounded-3xl p-8 border border-white/5 shadow-2xl space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                <Layers size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Integration Strategy</h3>
                <p className="text-sm text-slate-500 mt-1">Determine the precedence of incoming data conflicts.</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { id: "overwrite", label: "Overwrite Authority", desc: "Selected source becomes the absolute truth, replacing existing data." },
                { id: "merge", label: "Cooperative Merge", desc: "Preserves historical data while appending new findings via delimiter." },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`flex flex-col gap-3 p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                    strategy === opt.id
                      ? "bg-indigo-600/10 border-indigo-600/50"
                      : "bg-white/5 border-transparent hover:border-slate-700 hover:bg-white/[0.08]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <p className={`text-base font-bold ${strategy === opt.id ? "text-indigo-100" : "text-slate-300"}`}>{opt.label}</p>
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center border-2 transition-all ${
                      strategy === opt.id ? "border-indigo-500" : "border-slate-700"
                    }`}>
                      {strategy === opt.id && <div className="w-2.5 h-2.5 rounded-full bg-indigo-500 shadow-lg shadow-indigo-500" />}
                    </div>
                  </div>
                  <input type="radio" className="sr-only" name="strategy" value={opt.id} checked={strategy === opt.id} onChange={() => setStrategy(opt.id)} />
                  <p className="text-[13px] text-slate-500 leading-relaxed">{opt.desc}</p>
                </label>
              ))}
            </div>

            {strategy === "merge" && (
              <div className="p-6 rounded-2xl bg-slate-900/50 border border-white/5 animate-in fade-in slide-in-from-top-4 duration-500">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Merge Separator</label>
                <div className="flex gap-4 items-center">
                  <input
                    type="text"
                    value={delimiter}
                    onChange={(e) => setDelimiter(e.target.value)}
                    placeholder="e.g. //"
                    className="w-32 bg-slate-800 border-2 border-slate-700 text-white font-bold text-lg rounded-xl px-4 py-2.5 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all text-center"
                  />
                  <div className="text-sm text-slate-500">
                    Example: <span className="bg-slate-800 px-2 py-1 rounded text-indigo-400 font-mono italic">Primary {delimiter} Secondary</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Data Cleaning */}
          <div className="glass-card rounded-3xl p-8 border border-white/5 shadow-2xl space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-sparkle-500/10 flex items-center justify-center text-blue-400">
                <Sparkles size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Pre-processing Rules</h3>
                <p className="text-sm text-slate-500 mt-1">Automated sanitization before comparison.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {cleaningOptions.map((opt) => {
                const isChecked = selectedCleaning.includes(opt.id);
                return (
                  <label
                    key={opt.id}
                    className={`flex flex-col gap-3 p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                      isChecked
                        ? "bg-white/10 border-white/20"
                        : "bg-white/5 border-transparent hover:border-white/10"
                    }`}
                  >
                    <input type="checkbox" className="sr-only" checked={isChecked} onChange={() => toggleCleaning(opt.id)} />
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded flex items-center justify-center border-2 transition-all ${
                        isChecked ? "bg-white text-slate-900 border-white" : "border-slate-700"
                      }`}>
                        {isChecked && <CheckCircle2 size={14} />}
                      </div>
                      <p className="text-sm font-bold text-slate-200">{opt.label}</p>
                    </div>
                    <p className="text-[12px] text-slate-500 leading-relaxed font-medium">{opt.desc}</p>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Final Action Footter */}
          <div className="flex justify-center sm:justify-end pb-12">
            <button
              onClick={handleUpload}
              disabled={selectedKeys.length === 0 || !masterFile || !mappingFile || isUploading}
              className={`group flex items-center justify-center gap-3 px-10 py-5 rounded-2xl text-lg font-black tracking-tight transition-all duration-500 shadow-2xl ${
                selectedKeys.length > 0 && masterFile && mappingFile && !isUploading
                  ? "bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white scale-100 hover:scale-[1.02] shadow-indigo-500/40"
                  : "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700 opacity-50"
              }`}
            >
              {isUploading ? (
                <>
                  <Loader2 className="animate-spin" size={24} />
                  <span>Processing Matrix...</span>
                </>
              ) : (
                <>
                  <span>Execute Smart Merge</span>
                  <ChevronRight size={22} className="group-hover:translate-x-1 transition-transform duration-300" />
                </>
              )}
            </button>
          </div>
        </div>
      </main>

      {/* ── RIGHT PANEL ── */}
      <aside className="hidden lg:flex flex-col w-[320px] min-h-screen bg-slate-900/50 backdrop-blur-xl border-l border-white/10 shrink-0">
        <div className="px-6 py-5 border-b border-white/5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-slate-100 tracking-tight">Version Timeline</span>
            <div className="bg-slate-800 text-slate-400 font-bold px-2.5 py-1 rounded-lg text-[10px] border border-white/5">2 REVISIONS</div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-4">

          {/* Current Version */}
          <div className="glass-card rounded-2xl border border-emerald-500/20 p-5 space-y-4 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 text-emerald-500/5 pointer-events-none group-hover:scale-110 transition-transform">
              <Database size={40} />
            </div>
            <div className="relative">
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="space-y-1">
                  <p className="text-sm font-black text-slate-100">Customer Data v2.1</p>
                  <p className="text-[11px] font-bold text-slate-500 uppercase">Apr 14, 2026</p>
                </div>
                <span className="text-[9px] font-black tracking-widest text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2 py-1 rounded-lg">ACTIVE</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex flex-col">
                  <span className="text-xs font-extrabold text-slate-300">1,842</span>
                  <span className="text-[9px] font-bold text-slate-500 tracking-widest uppercase">Rows</span>
                </div>
                <div className="w-px h-6 bg-white/5" />
                <div className="flex flex-col">
                  <span className="text-xs font-extrabold text-slate-300">7</span>
                  <span className="text-[9px] font-bold text-slate-500 tracking-widest uppercase">Columns</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-5">
                <button className="flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold text-slate-300 bg-white/5 hover:bg-white/10 border border-white/5 transition-all">
                  <Download size={14} /> Fetch
                </button>
                <button className="flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold text-slate-100 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 transition-all">
                  <Eye size={14} /> Preview
                </button>
              </div>
            </div>
          </div>

          {/* Archived Version */}
          <div className="rounded-2xl border border-white/5 p-5 space-y-4 bg-white/[0.02]">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-400">Customer Data v2.0</p>
                <p className="text-[10px] font-bold text-slate-600 uppercase">Mar 28, 2026</p>
              </div>
              <span className="text-[9px] font-black tracking-widest text-slate-600 bg-slate-800 border border-white/5 px-2 py-1 rounded-lg">ARCHIVED</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button className="flex items-center justify-center py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all border border-white/5"><Download size={14} className="text-slate-500" /></button>
              <button className="flex items-center justify-center py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-all border border-white/5 text-[9px] font-black text-slate-400">RESTORE</button>
              <button className="flex items-center justify-center py-2 rounded-xl bg-rose-500/5 hover:bg-rose-500/10 transition-all border border-rose-500/10"><Trash2 size={14} className="text-rose-500/50" /></button>
            </div>
          </div>
        </div>

        {/* Bottom Action */}
        <div className="p-6 border-t border-white/5 space-y-4">
          <button className="w-full flex items-center justify-center gap-3 py-3 rounded-2xl text-sm font-black tracking-tight text-blue-300 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 shadow-lg shadow-blue-500/10 transition-all">
            <UploadCloud size={18} />
            <span>Switch Master Source</span>
          </button>
          <div className="flex items-center gap-3 px-2">
            <div className="shrink-0 text-slate-600"><Info size={14} /></div>
            <p className="text-[10px] text-slate-600 font-bold leading-none uppercase tracking-tighter">
              New uploads will auto-archive the current matrix.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default UploadFile;