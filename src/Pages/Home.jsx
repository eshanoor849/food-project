import React, { useContext} from 'react'
import Nav from '../Component/Nav'
import Categories from '../Category'
import Card from '../Component/Card'
import { food_items } from '../food'
import { dataContext } from '../context/UserContext'
import { RxCross2 } from "react-icons/rx";
import { useSelector } from 'react-redux'
import Card2 from '../Component/Card2'

function Home() {
  let{cate,setCate,input,showCart,setshowCart}=useContext(dataContext)

  function filter(category){
    if(category==="All"){
      setCate(food_items)
    }else{
     let newlist=food_items.filter((item)=>(item.food_category===category))
    setCate(newlist)}

  }
 let items=useSelector(state=>state.cart)

  let subtotal = items.reduce((total, item ) => {
    // replace(/[^\d]/g, '') price mein se har cheez hata dega siwaye numbers ke
    let cleanPrice = Number(item.qty*item.price.toString().replace(/[^\d]/g, ''));
    return total + cleanPrice;
}, 0);

let deliveryFee = 50;

// 2. Ab taxes sahi calculate honge kyunke subtotal ab ek number hai
let taxes = subtotal * 0.5 / 100;

console.log("Subtotal:", subtotal); // Output: 399
console.log("Taxes:", taxes);
  let total = Math.floor(subtotal+deliveryFee+taxes);
  
  return (
    <div className=' bg-slate-200 w-full min-h-screen'>
        <Nav/>
        {!input?<div className='flex flex-wrap justify-center 
        items-center gap-4 w-full' >
        {Categories.map((item)=>{
          return<div className='w-30 h-30 bg-white
          flex flex-col items-start p-5 gap-4 justify-start 
          text-[15px] font-bold text-gray-600 rounded-lg shadow-xl
          hover:bg-green-200 cursor-pointer transition-all duration-200
          ' onClick={()=>filter(item.name)}>
            {item.Image}
            {item.name}
          </div>
        })}
        </div>:null}
        
        <div className='w-full flex flex-wrap gap-5 px-5 justify-center 
        item-center pt-8 pb-8'>
          {cate.length>1?cate.map((item)=>(
            <Card name={item.food_name} image={item.food_image}
            price={item.price} id={item.id} 
            type={item.food_type}/>
          )):<div className=' text-center text-slate-400 text-2xl font-semibold p-5'>No dish found😑...</div>}
        
        </div>
        <div className={`w-full md:w-[40vw] h-full fixed top-0 right-0
         bg-white shadow-xl p-6 transition-all duration-500 items-center overflow-auto ${showCart?"translate-x-0":"translate-x-full"} `} >
      <header className='w-full flex justify-between items-center' >
   <span className='text-green-500 font-semibold text-[18px]'>Order item</span>
   <RxCross2  className='w-5 h-5 text-green-500 font-semibold text-[18px] cursor-pointer
   hover:text-gray-400' onClick={()=>setshowCart(false)}/> 
      </header>

     {items.length>0? <>
      <div className='w-full mt-8 flex flex-col gap-10 '>
        {items.map((item)=>(
          <Card2 name={item.name} price={item.price} image={item.image}
          id={item.id} qty={item.qty}/>
        ))}
      </div>
      <div className='w-full border-t-2  border-gray-400  mt-7 flex flex-col gap-2 p-8 border-b-2 items-center'>
   <div className='w-full flex justify-between items-center'>
    <span className='text-xl text-gray-500 font-semibold'>Subtotal</span>
    <span className='text-green-400 font-semibold text-lg' >Rs {subtotal} </span>
   </div> 
     <div className='w-full flex justify-between items-center'>
    <span className='text-xl text-gray-500 font-semibold'>DeliveryFee</span>
    <span className='text-green-400 font-semibold text-lg' >Rs {deliveryFee} </span>
   </div>
    <div className='w-full flex justify-between items-center'>
    <span className='text-xl text-gray-500 font-semibold'>Taxes</span>
    <span className='text-green-400 font-semibold text-lg' >Rs {taxes} </span>
   </div>
</div>
  <div className='w-full flex justify-between items-center'>
    <span className='text-xl text-gray-500 font-bold'>Total
    </span>
    <span className='text-green-400 font-bold text-lg' >Rs {total} </span>
   </div>
  <button className='p-3 w-[80%] bg-green-400 text-lg text-gray-700 rounded-lg hover:bg-green-300 
         text-bold transition-all duration-200 cursor-pointer ml-9
          '>Place Order</button>
    
    </>
    :
    <div className=' text-center text-green-500 text-2xl font-semibold p-5'>
      Epmty cart
      </div>}
      </div>
        </div>
   
  )
}

export default Home