import React, { useState, type ChangeEvent, type FormEvent } from "react";
import { User, Mail, Lock, ArrowRight, X } from "lucide-react";
import { useNavigate } from "react-router-dom"; 

interface LoginProps {
  show: boolean;
  onClose: () => void;
}

type AuthState = "login" | "register";

const Login: React.FC<LoginProps> = ({  onClose }) => {
  const navigate = useNavigate(); 
  const [state, setState] = useState<AuthState>("login");
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });


  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (state === "login") {
    
      if (formData.email === "admin@gmail.com" && formData.password === "admin123") {
        alert("Successfully Logged In!");
        onClose(); 
        navigate("/admin"); 
      } else {
        alert("Invalid Email or Password");
      }
    } else {
      
      console.log("Registration Data:", formData);
      alert("Registration Successful!");
      onClose(); 
      navigate("/admin");
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="relative sm:w-96 w-full text-center bg-gray-100 border border-gray-300 rounded-2xl px-8 shadow-2xl animate-in fade-in zoom-in duration-200"
      >
        <button 
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-black transition-colors"
        >
          <X size={24} />
        </button>

        <h1 className="text-black text-3xl mt-10 font-medium">
          {state === "login" ? "Login" : "Sign up"}
        </h1>

        <p className="text-gray-400 text-sm mt-2">
          {state === "login" ? "Please sign in to continue" : "Create an account to get started"}
        </p>

        {state !== "login" && (
          <div className="flex items-center mt-6 w-full bg-white border border-gray-300 h-12 rounded-full overflow-hidden pl-6 gap-3">
            <User size={18} className="text-gray-400" />
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="w-full bg-transparent text-black placeholder-gray-400 border-none outline-none"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
        )}

        <div className="flex items-center w-full mt-4 bg-white border border-gray-300 h-12 rounded-full overflow-hidden pl-6 gap-3">
          <Mail size={18} className="text-gray-400" />
          <input
            type="email"
            name="email"
            placeholder="Email id"
            className="w-full bg-transparent text-black placeholder-gray-400 border-none outline-none"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="flex items-center mt-4 w-full bg-white border border-gray-300 h-12 rounded-full overflow-hidden pl-6 gap-3">
          <Lock size={18} className="text-gray-400" />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full bg-transparent text-black placeholder-gray-400 border-none outline-none"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {state === "login" && (
          <div className="mt-4 text-left">
            <button type="button" className="text-sm text-indigo-400 hover:underline">
              Forget password?
            </button>
          </div>
        )}

        <button
          type="submit"
          className="mt-6 w-full h-11 rounded-full text-white bg-indigo-600 hover:bg-indigo-500 transition flex items-center justify-center gap-2"
        >
          {state === "login" ? "Login" : "Create Account"}
          <ArrowRight size={18} />
        </button>

        <p
          onClick={() => setState(prev => (prev === "login" ? "register" : "login"))}
          className="text-gray-400 text-sm mt-4 mb-10 cursor-pointer"
        >
          {state === "login" ? "Don't have an account?" : "Already have an account?"}
          <span className="text-indigo-400 hover:underline ml-1 font-medium">
            {state === "login" ? "Sign up" : "Login"}
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;