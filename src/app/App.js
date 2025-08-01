import React, { useState } from 'react'
import Input from './Input'
import Button from './Button'
import Image from 'next/image'

const App = () => {
   const [formData, setFormData] = useState({userName:'',password:''})
    const handleOnChange = (e) => {
        const {id, value} = e.target
        setFormData(prev => ({...prev, [id]: value}))
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        if(!formData.userName.trim() || !formData.password.trim()){
             alert("Lütfen kullanıcı adı ve şifre alanlarını doldurun.")
             return
        }

        alert('Giriş yapılıyor...')
        setFormData({userName:'',password:''})
    }
  return (
 <div className="flex h-screen bg-white relative">
  <Image
    src="/Rectangle.png"
    alt="Arka plan"
    width={586}
    height={878}
    className="absolute z-0 object-cover"
  />
  <div className="absolute inset-0 flex items-center justify-center z-10">
    <Image
      src="/Rectangle 2.png"
      alt="Çerçeve"
      width={1251}
      height={739}
      className="object-contain"
    />
    <div className="absolute left-[729px]  z-20">
        <div className='flex w-[526px] h-[594px]'>
             <form onSubmit={handleSubmit} className="flex flex-col justify-center items-center h-full space-y-4">
        <h1 className="text-[50px] font-bold font-[Montserrat] text-black/70 ">
          LOGIN
          </h1>
        <Input
        id="userName"
        type="text"
        value={formData.userName}
        handleOnChange={handleOnChange}
        placeholder='Username'
        className="w-[442px] h-[59px] border border-black/30  px-4"
        />
         <Input
        id="password"
        type="password"
        value={formData.password}
        handleOnChange={handleOnChange}
        placeholder='Password'
        className="w-[442px] h-[59px] border border-black/30  px-4"
        />
     <div className="flex justify-between items-center w-[442px]">
        <Button 
        type="submit"
        onClick={handleSubmit}
        className="w-[192px] h-[61px] bg-[#1AEBB7] text-white text-[20px] font-bold uppercase font-[Montserrat] border border-black/70 hover:opacity-90 transition"
        >LOGIN</Button>
        <div className='flex flex-col items-end'>
             <Button onClick={() => alert('Forgot password sayfasına yönlendiriliyorsunuz')} className="text-sm font-bold text-gray-600 px-1">Forgot Password</Button>
        <Button onClick={() => alert('Register sayfasına yönlendiriliyorsunuz')} className="text-sm font-bold text-gray-600 px-1">Register</Button>
        </div>
      </div>
      </form>
      
        </div>
</div>
  </div>
  <div className="absolute top-[195px] left-[95px] z-20">
  <Image
    src="/leon.png"
    alt="Aslan"
    width={500}
    height={500}
    className="object-contain"
  />
</div>
</div>
  )
}

export default App
