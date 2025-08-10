import React from 'react'
import {Loader} from 'lucide-react';

function Buttons({isSubmitting, Label ,onClick}) {
  return (
    <button   disable={isSubmitting} onClick={onClick}
    className='bg-orange-600 text-white p-1 px-2 rounded-md hover:bg-red-300 hover:scale-105 hover:cursor-pointer hover:duration-300'
    >
      {
        isSubmitting
        ? <div className='flex'> <Loader className='animate-spin'/><p>Loading</p></div>
        : Label
      }
    </button>
  )
}

export default Buttons