import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [data,setData]=useState({});

  const submit=async(e)=>{
    e.preventDefault();
    const res=await axios.post("http://localhost:5000/api/auth/register",data);
    alert(res.data.msg);
    window.location="/login";
  }

  return(
    <form onSubmit={submit}>
      <input placeholder="Name" onChange={e=>setData({...data,name:e.target.value})}/>
      <input placeholder="Email" onChange={e=>setData({...data,email:e.target.value})}/>
      <input placeholder="Address" onChange={e=>setData({...data,address:e.target.value})}/>
      <input placeholder="Phone" onChange={e=>setData({...data,phone:e.target.value})}/>
      <input type="password" placeholder="Password" onChange={e=>setData({...data,password:e.target.value})}/>
      <button>Register</button>
    </form>
  )
}