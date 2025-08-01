import React from 'react'

const Button = ({type='button', onClick, children, className}) => {
  return (
    <div>
      <button type={type} onClick={onClick} className={className}>{children}</button>
    </div>
  )
}

export default Button
