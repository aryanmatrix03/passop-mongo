import React from 'react'

const Footer = () => {
  return (
    <footer className=' bg-gradient-to-r from-gray-300 via-gray-500 to-gray-300 flex flex-col gap-3 p-5 justify-center items-center '>
        <div className='logo font-extrabold text-2xl '>
        <span className='text-green-700' >&lt;</span>
        Pass
        <span className='text-green-700' >OP /&gt;</span>
        </div>
        <div className='flex gap-3'>  Created with <img className='w-7' src="heart.png" alt="" /> by Aryan Chaudhary</div>  
    </footer>
  )
}

export default Footer
