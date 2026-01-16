import React, { useContext, useEffect } from 'react'
import { IoFastFood } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { MdOutlineShoppingBag } from "react-icons/md";
import { dataContext } from '../context/UserContext';
import { food_items } from '../food';
import { useSelector } from 'react-redux';
function Nav() {
  let {input,setInput,cate,setCate,showCart,setshowCart}=useContext(dataContext)
  useEffect(()=>{
   let newlist=food_items.filter((item)=>item.food_name. 
   includes(input)||item.food_name.toLocaleLowerCase().includes(input))
   setCate(newlist)
  },[input])
  let items=useSelector(state=>state.cart)
    
    
  return (
    <div className='w-full h-27 flex justify-between 
    items-center px-5 md:px-8'>
        <div className='w-15 h-15 bg-white flex
         justify-center items-center rounded-md shadow-xl '>
            <IoFastFood className='w-7 h-7 text-green-600' />
        </div>
        <form className='w-[45%] h-15 bg-white flex 
        items-center px-5 gap-5 rounded-md shadow-md md:w-[70%] ' 
        onSubmit={(e)=>e.preventDefault()}>
            <FaSearch className='text-green-600 w/-[20px] h/-[20px]
            '/>
          <input type="text" placeholder='search item..' 
          className='w-full outline-none text-[16px] md:text-[20px] bg-white'
           onChange={(e)=>setInput(e.target.value)} values={input} />
        </form>
        <div className='w-15 h-15 bg-white flex 
        justify-center items-center rounded-md shadow-xl relative  'onClick={()=>{
          setshowCart(true)
        }}>
            <span className='absolute top-0 right-2
             text-green-600 font-bold text-[18px]'>{items.length}</span>
            <MdOutlineShoppingBag className='w-7 h-7  text-green-600 rounded-md  cursor-pointer'/>
        </div>
    </div>
  )
}

export default Nav