import React, { useState } from 'react'
import Input from './Input'
import Button from './Button'
import Image from 'next/image'

const App = () => {
     const [formData, setFormData] = useState({username:'',password:''})
    const handleOnChange = (e) => {
        const {id, value} = e.target
        setFormData(prev => ({...prev, [id]: value}))
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        if(!formData.username.trim() || !formData.password.trim()){
             alert("Lütfen kullanıcı adı ve şifre alanlarını doldurun.")
             return
        }

        alert('Giriş yapılıyor...')
        setFormData({username:'',password:''})
    }
  return (
    <div className='flex relative bg-[#02004FED] h-screen'>
         <Image
        src="/Polygon 1.svg"
        alt="resim"
        width={741.5}
        height={737.5}
        className='top-[25.5px] left-[-305.5px] z-0'/>
         <Image
        src="/Polygon 2.png"
        alt="resim"
        width={741.5}
        height={737.5}
        className='top-[15px] left-[1034px] z-0'/>
        <div className='absolute top-1/2 left-1/2 w-[469px] transform -translate-x-1/2 -translate-y-1/2 z-10 flex justify-center items-center'>
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4 ml-2">
        <h1 className="text-6xl uppercase font-extrabold stroke-text font-[Montserrat] text-[#FFFFFF80]">
          LOGIN
          </h1>
        <Input
        id="username"
        type="text"
        value={formData.username}
        handleOnChange={handleOnChange}
        placeholder='Username'
        className="bg-[#1A216280] border w-full h-[60px] placeholder-white/50 border-[#FFFFFF1A] px-4 text-[#FFFFFF80] font-[Montserrat] font-normal text-[25px] leading-[100%] tracking-[0%]"
        />
         <Input
        id="password"
        type="password"
        value={formData.password}
        handleOnChange={handleOnChange}
        placeholder='Password'
        className="bg-[#1A216280] border w-full h-[60px] placeholder-white/50 border-[#FFFFFF1A] px-4 text-[#FFFFFF80] font-[Montserrat] font-normal  text-[25px] leading-[100%] tracking-[0%]"
        />
        <Button 
        type="submit"
        onClick={handleSubmit}
        className="bg-[#050D5E] border w-1/2 border-[#050D5E] h-[60px] font-[Montserrat] text-[#FFFFFF] font-semibold"
        >Login</Button>
      </form>
        </div>
    </div>
  )
}

export default App
