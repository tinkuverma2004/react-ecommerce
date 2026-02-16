import React from 'react'
import { useNavigate } from 'react-router-dom'



const Navbar = (props) => {
    
 const navigat = useNavigate()
  
  return (
    <div>
       <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-2xl ">Ecommerce</h1>

      <ul className="flex gap-5 text-lg">
        <li>
          <a href="#home" className="hover:text-yellow-400">Ads</a>
        </li>
        <li>
          <a href="#about" className="hover:text-yellow-400">About</a>
        </li>
        <li>
          <button onClick={()=>navigat('/Admin')}  href="#Admin" className="hover:text-yellow-400">Admin</button>
        </li>
        <li>
          <button onClick={()=>navigat('/User')} href="user" className="hover:text-yellow-400">User</button>
        </li>
       
      </ul>
    </nav>
    </div>
  )
}

export default Navbar
