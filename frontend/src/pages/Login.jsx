import { useState } from "react";
import axios from "axios";

export default function Login(){
  const [data,setData]=useState({});

  const submit=async(e)=>{
    e.preventDefault();
    const res=await axios.post("http://localhost:5000/api/auth/login",data);

    if(res.data.token){
      localStorage.setItem("token",res.data.token);
      window.location="/home";
    }else{
      alert(res.data.msg);
    }
  }

  return(
    <form onSubmit={submit}>
      <input placeholder="Email" onChange={e=>setData({...data,email:e.target.value})}/>
      <input type="password" placeholder="Password" onChange={e=>setData({...data,password:e.target.value})}/>
      <button>Login</button>
    </form>
  )
}