import React from 'react'

function Card({data}) {
    
    
    
  return (
    <div className='  grid lg:grid-cols-2 grid-cols-1 md:grid-cols-2 gap-8 mb-5 p-5 lg:ml-19 m-auto        '>
        {data &&   data.map((curItem)=>{
            return(
                <div className=' h-[600px] w-[600px] shadow-2xl rounded-2xl bg-white hover:bg-gray-300 transition-all p-5 '>
                    <img  className='mb-5 h-[300px] w-[100%]'  src={curItem.urlToImage}/>
                    <div>
                        <p onClick={()=>window.open(curItem.url)} className='px-4 mb-5 text-sm lg:text-2xl '> Title :    {curItem.title}</p>
                        <p className='px-4 lg:text-sm text-sm'>  description :  {curItem.description}</p>
                        <button onClick={()=>window.open(curItem.url)}   className=' rounded-lg hover:text-red-500  text-2xl px-4  text-gray-800 font-bold ml-2 mt-2'>read more.........</button>
                    </div>
                </div>
            )
        })}
    </div>
  )
}

export default Card