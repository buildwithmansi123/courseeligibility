import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
    Pencil,
    Trash2,
    Plus,
    School,
    BookOpen,
    X,
    Settings,
    LogOut,
} from "lucide-react";
import Login from "../Components/Login";

interface University {
    id: number;
    name: string;
    location: string;
    description: string;
    rank: string;
}

interface Course {
    id: number;
    name: string;
    university: string;
    duration: string;
    level: string;
    category: string;
    feeRange: string;
    intakes: string;
}

const initialUniversities: University[] = [
    { id: 1, name: "Harvard University", location: "Cambridge, MA, USA", description: "World-renowned Ivy League research university", rank: "#1" },
    { id: 2, name: "University of Oxford", location: "Oxford, United Kingdom", description: "Oldest university in the English-speaking world", rank: "#3" },
    { id: 3, name: "Stanford University", location: "Stanford, CA, USA", description: "Leading university in innovation and technology", rank: "#2" },
    { id: 4, name: "National University of Singapore", location: "Singapore", description: "Top-ranked university in Asia for research and tech", rank: "#8" },
    { id: 5, name: "University of Melbourne", location: "Melbourne, Australia", description: "Australia's leading university for research impact", rank: "#14" },
    { id: 6, name: "ETH Zurich", location: "Zurich, Switzerland", description: "World-class university for science and technology", rank: "#7" },
    { id: 7, name: "University of Toronto", location: "Toronto, Canada", description: "Canada's top-ranked research university", rank: "#21" },
    { id: 8, name: "Imperial College London", location: "London, UK", description: "Global leader in science, engineering and medicine", rank: "#6" },
    { id: 9, name: "Tsinghua University", location: "Beijing, China", description: "Leading research institution in Asia", rank: "#12" },
    { id: 10, name: "University of Tokyo", location: "Tokyo, Japan", description: "Japan's prestigious national research university", rank: "#28" },
];

const initialCourses: Course[] = [
    { id: 1, name: "Master of Business Administration (MBA)", university: "Harvard University", duration: "2 years", level: "Masters", category: "Business", feeRange: "USD 75,000", intakes: "September" },
    { id: 2, name: "MSc in Computer Science", university: "Stanford University", duration: "2 years", level: "Masters", category: "IT", feeRange: "USD 60,000", intakes: "September" },
    { id: 3, name: "BA in Philosophy, Politics & Economics", university: "University of Oxford", duration: "3 years", level: "UG", category: "Social Sciences", feeRange: "GBP 32,000", intakes: "October" },
    { id: 4, name: "Master of Data Science", university: "University of Melbourne", duration: "2 years", level: "Masters", category: "IT", feeRange: "AUD 45,000", intakes: "February" },
    { id: 5, name: "B.Eng in Robotics & Mechatronics", university: "ETH Zurich", duration: "3 years", level: "UG", category: "Engineering", feeRange: "CHF 1,500", intakes: "September" },
    { id: 6, name: "MSc in Artificial Intelligence", university: "National University of Singapore", duration: "1.5 years", level: "Masters", category: "IT", feeRange: "SGD 52,000", intakes: "August" },
    { id: 7, name: "Bachelor of Medicine (MBBS)", university: "University of Oxford", duration: "6 years", level: "UG", category: "Medicine", feeRange: "GBP 48,000", intakes: "October" },
    { id: 8, name: "Master of Architecture", university: "ETH Zurich", duration: "2 years", level: "Masters", category: "Design", feeRange: "CHF 1,500", intakes: "September" },
    { id: 9, name: "MA in International Relations", university: "Harvard University", duration: "2 years", level: "Masters", category: "Social Sciences", feeRange: "USD 58,000", intakes: "September" },
    { id: 10, name: "BSc in Computing & Information Systems", university: "University of Melbourne", duration: "3 years", level: "UG", category: "IT", feeRange: "AUD 38,000", intakes: "July" },
];

export default function AdminPanel() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<"unis" | "courses">("unis");
    const [universities, setUniversities] = useState<University[]>(initialUniversities);
    const [courses, setCourses] = useState<Course[]>(initialCourses);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<any>(null);
    const [formData, setFormData] = useState<any>({});
    
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        if (editingItem) setFormData(editingItem);
        else setFormData({});
    }, [editingItem]);

    const handleLogout = () => {
        setIsLoggedIn(false);
        navigate("/");
    };

    const handleDelete = (id: number) => {
        if (window.confirm("Are you sure you want to delete this?")) {
            if (activeTab === "unis") setUniversities((prev) => prev.filter((u) => u.id !== id));
            else setCourses((prev) => prev.filter((c) => c.id !== id));
        }
    };

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        if (activeTab === "unis") {
            if (editingItem) setUniversities((prev) => prev.map((u) => u.id === editingItem.id ? { ...formData } : u));
            else setUniversities((prev) => [...prev, { ...formData, id: Date.now() }]);
        } else {
            if (editingItem) setCourses((prev) => prev.map((c) => c.id === editingItem.id ? { ...formData } : c));
            else setCourses((prev) => [...prev, { ...formData, id: Date.now() }]);
        }
        setIsModalOpen(false);
        setEditingItem(null);
        setFormData({});
    };

    const openModal = (item: any = null) => {
        setEditingItem(item);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingItem(null);
        setFormData({});
        setIsLoggedIn(false); 
    };

    if (!isLoggedIn) {
        return <Login show={true} onClose={() => setIsLoggedIn(true)} />;
    }

    return (
        <div className="min-h-screen bg-[#f8fafc] p-6 md:p-10 font-sans text-[#0f172a]">
            <div className="max-w-6xl mx-auto">
                <header className="mb-8">
                    <div className="flex items-center gap-4 mb-1">
                        <div className="flex items-center gap-3">
                            <Settings className="text-[#38b2ac]" size={28} />
                            <h1 className="text-3xl font-bold tracking-tight">Admin Panel</h1>
                        </div>
                        
                        <button 
                            onClick={handleLogout} 
                            className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs font-bold hover:bg-red-100 transition shadow-sm border border-red-100"
                        >
                            <LogOut size={14} /> Logout
                        </button>
                    </div>
                    <p className="text-slate-500 font-medium">Manage education records</p>
                </header>

                <div className="flex bg-[#f1f5f9] p-1 rounded-xl w-fit mb-10 border border-slate-100 shadow-sm">
                    <button onClick={() => setActiveTab("unis")} className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === "unis" ? "bg-white shadow-sm text-slate-800" : "text-slate-500"}`}>
                        <School size={17} /> Universities ({universities.length})
                    </button>
                    <button onClick={() => setActiveTab("courses")} className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === "courses" ? "bg-white shadow-sm text-slate-800" : "text-slate-500"}`}>
                        <BookOpen size={17} /> Courses ({courses.length})
                    </button>
                </div>

                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">{activeTab === "unis" ? "University List" : "Course Catalog"}</h2>
                    <button onClick={() => openModal()} className="flex items-center gap-2 bg-[#1e293b] text-white px-5 py-2.5 rounded-xl font-bold shadow-sm hover:bg-slate-800 transition active:scale-95">
                        <Plus size={18} strokeWidth={3} /> Add {activeTab === "unis" ? "University" : "Course"}
                    </button>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-4 text-sm font-bold text-slate-600">Name</th>
                                <th className="px-6 py-4 text-sm font-bold text-slate-600">{activeTab === "unis" ? "Location / Rank" : "University / Category"}</th>
                                <th className="px-6 py-4 text-sm font-bold text-slate-600 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {(activeTab === "unis" ? universities : courses).map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50 transition">
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-slate-800">{item.name}</div>
                                        {activeTab === 'courses' && <div className="text-xs text-slate-400">Duration: {(item as Course).duration}</div>}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm text-slate-600">
                                            {activeTab === "unis" ? `${(item as University).location} (${(item as University).rank})` : `${(item as Course).university} - ${(item as Course).category}`}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button onClick={() => openModal(item)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"><Pencil size={18} /></button>
                                            <button onClick={() => handleDelete(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"><Trash2 size={18} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {isModalOpen && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                        <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl">
                            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                                <h3 className="text-xl font-bold">{editingItem ? 'Edit' : 'Add New'} {activeTab === 'unis' ? 'University' : 'Course'}</h3>
                                <button onClick={handleCloseModal} className="text-slate-400 hover:text-slate-600 transition"><X size={24} /></button>
                            </div>
                            <form onSubmit={handleSave} className="p-6 space-y-4">
                                <div>
                                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Name</label>
                                    <input required className="w-full p-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-slate-800 outline-none" value={formData.name || ''} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                                </div>
                                {activeTab === 'unis' ? (
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Location</label>
                                            <input className="w-full p-2.5 border border-slate-200 rounded-lg outline-none" value={formData.location || ''} onChange={(e) => setFormData({...formData, location: e.target.value})} />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Global Rank</label>
                                            <input className="w-full p-2.5 border border-slate-200 rounded-lg outline-none" placeholder="#1" value={formData.rank || ''} onChange={(e) => setFormData({...formData, rank: e.target.value})} />
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div>
                                            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">University</label>
                                            <select className="w-full p-2.5 border border-slate-200 rounded-lg outline-none bg-white" value={formData.university || ''} onChange={(e) => setFormData({...formData, university: e.target.value})}>
                                                <option value="">Select University</option>
                                                {universities.map(u => <option key={u.id} value={u.name}>{u.name}</option>)}
                                            </select>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Category</label>
                                                <input className="w-full p-2.5 border border-slate-200 rounded-lg outline-none" value={formData.category || ''} onChange={(e) => setFormData({...formData, category: e.target.value})} />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Duration</label>
                                                <input className="w-full p-2.5 border border-slate-200 rounded-lg outline-none" value={formData.duration || ''} onChange={(e) => setFormData({...formData, duration: e.target.value})} />
                                            </div>
                                        </div>
                                    </>
                                )}
                                <div className="pt-4 flex gap-3">
                                    <button type="button" onClick={handleCloseModal} className="flex-1 px-4 py-3 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition">Cancel</button>
                                    <button type="submit" className="flex-1 px-4 py-3 bg-[#1e293b] text-white rounded-xl font-bold hover:bg-slate-800 transition">Save Changes</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}