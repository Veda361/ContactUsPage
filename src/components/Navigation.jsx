import React from 'react'

const Navigation = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-md"> 
        <div className="flex items-center space-x-2 ">
        <img
          src="/images/logo.png" // replace with your logo path
          alt="Deviors Logo"
          className="h-20 w-auto pl-16" // height fixed, width auto for proper scaling
        />
        
      </div>
        <ul className='flex gap-8 text-xl font-semibold font-serif'>
            <li>Home</li>
             <li>About</li>
              <li>Contact</li>
        </ul>
    </nav>
  )
}

export default Navigation