import React from 'react'
import { MdMessage } from "react-icons/md";

const ContactForm = () => {
  return (
    <div className=" flex gap-5 h-[59vh] p-4">
      
      {/* Left Section */}
      <div className="rounded-xl shadow-sm p-4 w-1/2 flex flex-row gap-20">
        <button
          className="h-10 px-4 bg-black text-white flex gap-2 items-center justify-center rounded-md"
        >
          <MdMessage className="text-lg" />  
        </button>

        <button
          className="h-10 px-4 bg-black text-white flex gap-2 items-center justify-center rounded-md"
        >
          <MdMessage className="text-lg" /> VIA CALL
        </button>
      </div>

      {/* Right Section */}
      <div className="bg-white rounded-xl shadow-sm p-4 w-1/2">
        {/* Form will go here */}
      </div>
    </div>
  )
}

export default ContactForm
