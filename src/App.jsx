
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/dropdown.png'
import './App.css'
import { useEffect, useState } from 'react'


function App() {

  const[show,setshow]=useState(false)
  const [count,setcount]=useState(10)


  useEffect(()=>{
    setTimeout(() => {
      setcount((Count)=>count+1)
      
    }, 1000);
  },[])


  return (
    <>

         <div className='bg-blue-500 py-20  '>
          <button  onClick={()=>setshow(!show)} className='py-2 px-5 mx-auto block rounded-xl bg-white text-black'>dropdown</button>

    </div>
    {
      show?
       
          <div className=' bg-white'>
            <img src={heroImg} alt="" />
          </div>
          :null
    }
         
    
        



    <div className='py-10 bg-black w-80 mx-auto rounded-2xl'>
       <h1 className='text-2xl text-white text-center'>Count {count}</h1>
      <button onClick={()=>setcount(count+1)} className='py-2 px-5 mx-auto block rounded-xl bg-white text-black'>onClick</button>

    </div>
      
    </>
  )
}

export default App
