import React from 'react'
import image1 from "../assets/image1.avif"
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from 'react-redux';
import { AddItem } from '../redux/cartSlice';
import { toast } from 'react-toastify';
function Card({name,image,id,price,type}) {
  let dispatch=useDispatch()
  return (
    <div className='w-55 h-80 bg-white p-3 rounded-lg 
    flex flex-col gap-3 shadow-lg  hover:border-2 border-green-300 transition-all ' >
        <div className='w-full h-[60%] overflow-hidden
        rounded-lg '>
<img src={image} alt="" className='object-cover cursor-zoom-in '/>
        </div>
        <div className='text-2xl font-semibold'>
{name}
        </div>
        <div className='w-full flex justify-between items-center'>
            <div className='text-lg font-bold text-green-600'>{price} </div>
<div className='flex justify-center items-center gap-2 text-green-600 text-lg font-semibold'>
    {type==="veg"?<LuLeafyGreen/>:<GiChickenOven/>

    } <span>{type}</span></div>
        </div>
        <button className='p-3 w-full bg-green-400 text-lg text-gray-700 rounded-lg hover:bg-green-300 
         text-bold transition-all duration-200 cursor-pointer ' onClick={()=>{dispatch(AddItem({id:id,name:name,price:price,
          image:image,qty:1}));
          toast("item added")
        }
          } >Add to Dish</button>
    </div>
  )
}

export default Card