import { Icon } from 'lucide-react'
import React from 'react'

function MenuUser(props) {
  const{icon: Icon, text, ...restProps} = props
  return (
    <button className='cursor-pointer'>
      {text}
    </button>
  )
}

export default MenuUser