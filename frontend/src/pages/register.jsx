import { useNavigate } from "react-router-dom";
import { registerschema } from "../components/registerschema";
import{ useForm } from "react-hook-form";
import{zodResolver} from "@hookform/resolvers/zod";
import API from "../components/formschema/api";


function Register(){

    const navigate=useNavigate();
    const {register,handleSubmit,formState:{errors}}=useForm({
        resolver: zodResolver(registerschema)
    })
    const onSubmit=async(data)=>{

        console.log(data)
       try{
              const response= await API.post("api/auth/register",data)
              if(response.data.success===true){
                alert("register succes")
                navigate("/")
              }else{
                console.log(response.data)
              }


       }catch(error){
                     console.log(error.response.data)
       }
    }

    return(
         <div className="min-h-screen flex justify-center items-center bg-slate-200">
          
        
        <form onSubmit={handleSubmit(onSubmit)}
        className="w-96 bg-white p-8 rounded-2xl shadow-lg flex flex-col gap-4">

          <h1 className="text-3xl font-bold text-center">Register</h1>
        
        <label>Name :</label>
        <input type="text" required placeholder="Enter your name" name="username" {...register("name")}
        className=" border-2 border-blue-300 p-3 rounded-full outline-none"/>
        <p>{errors.name?.message}</p>
        <label>Email :</label>
         <input type="email" required placeholder="Enter your email" name="email" {...register("email")}
         className="border-2 border-blue-300 p-3 rounded-full outline-none"/>
        <p>{errors.email?.message}</p>
        <label>Password :</label>
         <input type="password" required placeholder="Enter your password" name="password" {...register("password")}
         className="border-2 border-blue-300 p-3 rounded-full outline-none"/>
        <p>{errors.password?.message}</p>
        <label>Age:</label>
        <input type="number"placeholder="Enter your age"{...register("age", { valueAsNumber: true })}
        className="border-2 border-blue-300 p-3 rounded-full outline-none"/>
        <p>{errors.age?.message}</p>
        <button type="submit"  className="bg-blue-500 text-white p-3 rounded-full hover:bg-blue-700">Submit</button>
      </form>
      </div>
    )
}export default Register