import React, { useEffect, useState } from 'react'
import {User2} from 'lucide-react'

export default function App() {
  const [users,setUsers] = useState([]);
  const  fetchuser = async()=>{
  const res =await fetch ('http://localhost:8080/user/')  
  const data = await res.json()
  console.log(data)
  setUsers(data)
  
}
useEffect(()=>{
  fetchuser()
},[])

  return (
    <div className="bg-gray-200 min-h-screen p-12">

   <div className="w-9/12 mx-auto rounded-xl p-8 bg-white shadow-lg">
   <h1 className="text-4xl font-semibold "> User's Crud</h1>
   <p className="text-black/75 mt-3"> Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eum, minus! Nihil, deserunt officiis, expedita sunt tempora quo tempore ut adipisci commodi quisquam alias at! Magnam at corporis quia hic libero.</p>

  <div className="grid grid-cols-4 gap-8 mt-8">

   {
  users.map((item, index) => (
    <div
      key={index}
      className="group bg-white border border-gray-200 rounded-2xl p-6 
                 shadow-sm hover:shadow-xl hover:-translate-y-1 
                 transition-all duration-300 flex flex-col items-center 
                 text-center gap-4"
    >
      {/* Avatar */}
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 
                      flex items-center justify-center text-white shadow-md 
                      group-hover:scale-105 transition-transform">
        <User2 className="w-10 h-10" />
      </div>

      {/* User Info */}
      <div className="space-y-1">
        <h1 className="text-lg font-semibold text-gray-800">
          {item.name}
        </h1>

        <p className="text-sm text-gray-500">
          Age: <span className="font-medium text-gray-700">{item.age}</span>
        </p>

        <p className="text-sm text-gray-500">
          {item.address}
        </p>
      </div>

      {/* Manage Button */}
      <button
        className="w-full bg-green-500 hover:bg-green-600 
                   text-white font-medium py-2.5 px-4 rounded-xl 
                   transition-colors duration-200"
      >
        Manage
      </button>
    </div>
  ))
}



  </div>




    </div> 



    </div>
  )
}
