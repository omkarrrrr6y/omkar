import React, { useEffect, useState } from 'react'
import Card from './card'
import { IoNewspaper } from "react-icons/io5";
import { FaArrowTrendUp } from "react-icons/fa6";
import { FaSearchDollar } from "react-icons/fa";

function News() {



const API_KEY = "69c5e2ae9cc145a5b8e7d74311e53f61"

const [search, setSearch] = useState("india")
const [newsData, setnewsData] = useState(null)

const getData = async() =>{
    const response = await fetch(`https://newsapi.org/v2/everything?q=${search}&apiKey=${API_KEY}`)
    const jsondata = await response.json()
    console.log(jsondata.articles);
    setnewsData(jsondata.articles)
}

const handleInput = (e) =>{
console.log(e.target.value);
setSearch(e.target.value)

}

useEffect(()=>{
    getData()
},[])


const userInput = (e)=>{
setSearch(e.target.value)
}

  return (
    <div className=' lg:min-h-screen h-screen '>
        <nav className='flex items-center justify-around bg-gray-700  py-4 w-full fixed'>

          
            <div className='flex justify-center items-center gap-3'>
                  <IoNewspaper className='text-3xl text-green-400 flex justify-center items-center'/>
                <h1 className='lg:text-3xl text-lg font-extrabold text-white hover:text-gray-200 '>Trendy  website</h1>
            </div>
           
            <div className='flex justify-center items-center gap-3 '>
              <FaSearchDollar className='text-3xl text-white'/>
                <input value={search} onChange={handleInput} className='flex outline-none items-center font-bold rounded-2xl px-3 w-[200px] h-[35px] gap-[21px] bg-white hover:bg-gray-200' type="text" placeholder='Search news' />
                                <button className='bg-red-500 text-sm lg:text-lg text-white rounded-lg px-4 hover:bg-orange-400 transition-all' onClick={getData}>Search</button>

            </div>
            </nav>
              <div className='text-2xl flex justify-center text-center items-center pt-20 gap-2 '>
                <FaArrowTrendUp className='text-3xl'/>
                <p className='lg:text-3xl text-lg font-extrabold flex justify-center items-centerDWSWWWWW '> Stay updated with Trendy news</p>
              </div>


            <div className='flex justify-around items-center lg:gap-2 gap-8  pt-  w-full p-6 '>
               
                <button      onClick={userInput} value="sports" className='bg-red-500  hover:bg-orange-400 transition-all text-sm lg:text-lg font-bold shadow-2xl text-white rounded-lg px-4 lg:px-6'>Sport</button>
                <button  onClick={userInput} value="politics"   className='bg-red-500 hover:bg-orange-400 transition-all lg:text-lg text-sm font-bold text-white rounded-lg lg:px-6 px-4'>politics</button>
                <button  onClick={userInput} value="Entertainment"  className='bg-red-500 hover:bg-orange-400 transition-all lg:text-lg text-sm font-bold text-white rounded-lg lg:px-6 px-4'>Entertainment</button>
                <button  onClick={userInput} value="Health"   className='bg-red-500 hover:bg-orange-400 transition-all lg:text-lg text-sm font-bold text-white rounded-lg lg:px-6 px-4'>Health</button>
                <button   onClick={userInput} value="Fitness"  className='bg-red-500 hover:bg-orange-400 transition-all lg:text-lg text-sm font-bold text-white rounded-lg lg:px-6 px-4'>Fitness</button>


            </div>

            <div>
                <Card data={newsData}/>
            </div>
    </div>
  )
}

export default News