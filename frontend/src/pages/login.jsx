import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/formschema/api";
import { jwtDecode } from "jwt-decode";


function Login(){
      //const[email, setEmail] = useState("");
  //const[password, setPassword] = useState("");
     const navigate=useNavigate();
  const [logindata,setLogindata]=useState({
    email:"",
    password:""
  })
  function handleChange (e) {


    setLogindata({...logindata,
      [e.target.name]:e.target.value})
  }

  const handleSubmit=async(Event)=>{
    Event.preventDefault();
   try{
    const response= await API.post("/api/auth/login",logindata)
    if (response.data.success===true){
      localStorage.setItem("token",response.data.token)
 const decode=jwtDecode(response.data.token)
 console.log(decode)

 if(decode.role=="admin"){
               
  alert("Login Success");
                navigate("/adminlayout/admindashboard",{state:response.data.data})
                }else{
                alert("login success")
                navigate("/dashboard", {
                    state: response.data.data
                });
            }

    }

   }catch(error){
    console.log(error.response.data)
   }


  }
 return (
       <div className="min-h-screen flex flex-col items-center justify-center bg-gray-200 p-6">
        <h1 className="text-3xl font-bold text-center">Customer Login</h1>
    <br></br>
        <h2 className="text-3xl font-bold text-center">Electronics Repair Management System</h2>
    <br></br>
        <form onSubmit={handleSubmit}
        className="w-96 bg-white p-8 rounded-2xl shadow-lg flex flex-col gap-4">
        <label>Name: </label>
        <input type="text" required placeholder="Enter name" name="name" onChange={handlechange}
        className="border-2 border-blue-300 p-3 rounded-full outline-none"/>
    <br></br>
        <label>Phone Number: </label>
        <input  type="tel"  required placeholder="Enter phone number" name="phone" onChange={handlechange}
        className="border-2 border-blue-300 p-3 rounded-full outline-none"/>
    <br></br>
    <label>Email: </label>
        <input type="email" required placeholder="Enter email" name="email" onChange={handlechange}
        className="border-2 border-blue-300 p-3 rounded-full outline-none"/>
    <br></br> 
        <label>Password: </label>
        <input type="password"required placeholder="Enter password" name="password" onChange={handlechange}
        className="border-2 border-blue-300 p-3 rounded-full outline-none"/>
    <br></br>   
     <button type="submit"  className="bg-blue-500 text-white p-3 rounded-full hover:bg-blue-700">Login</button>

        </form>
        </div>
        
    );

}
export default Login;
