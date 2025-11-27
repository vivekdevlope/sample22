import React from 'react'
import { IoSearchOutline } from "react-icons/io5";
import Button from './Button';
function Header() {
  return (
    <div className='bg-inherit w-full fixed'>
    <header className='w-[80%] mx-auto flex justify-between items-center py-4 px-4 lg:px-20'>
        <div className='w-[33.333%]'>
        <img src='/logo.png' alt="Logo" className='h-[60px]' />
        </div>
        <nav className=' flex text-[1.7vh] gap-12 w-[33.333%]'>
        {["HOME","SERVICES","CONTACT US"].map((item,index)=>(
            <a href="#" index={index} className='text-base tracing-wider transition-colors hover:text-gray-300 z-50'>{item}
            <hr className='
        transition-colors duration-300 ease-in-out
        before:absolute before:left-1/2 before:bottom-0
        before:w-0 before:h-[2px]
        before:transition-all before:duration-300 before:ease-in-out
        hover:before:w-full hover:before:left-0' />
            </a>
            
        ))}
        </nav>
        <div className='flex items-center gap-12 text-xl'>
        <IoSearchOutline />
        <div className=''>
        <Button  props={'Get A Quote?'}/>
        </div>
        </div>
        
        
    </header>
    </div>
  )
}

export default Header