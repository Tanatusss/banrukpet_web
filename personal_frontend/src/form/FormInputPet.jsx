import React from 'react'

function FormInputPet({name,register,errors,type="text"}) {
  return (
    <>
    <input className='border w-60 rounded-md border-white p-1 px-4 bg-orange-400 placeholder-white' type={type}
    placeholder={name} {...register(name)} />
    <p>
      {
        errors[name]&& <p className='text-red-500 text-sm'>{errors[name].message}</p>
      }
    </p>
    </>
  )
}

export default FormInputPet