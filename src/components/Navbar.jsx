import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-gradient-to-r from-gray-300 via-gray-500 to-gray-300 flex justify-between p-5 '>
      <div className='logo font-extrabold text-2xl '>
        <span className='text-green-700' >&lt;</span>
        Pass
        <span className='text-green-700' >OP /&gt;</span>
        </div>
      <ul>
        <li className='flex gap-5'>
          <a className='hover:font-bold' href="/">Home</a>
          <a className='hover:font-bold' href="#">About</a>
          <a className='hover:font-bold' href="#">Contact</a>
        </li>
      </ul>  
      <div className="githublogo">
        <img className='w-10 ' src="github.svg" alt="" />
      </div>
      </nav>
  )    
}

export default Navbar
