import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card'
const App = () => {
  const [UserData, setUserData] = useState([])
  const [index, setIndex] = useState(1)

  const getData = async () => { 
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
    setUserData(response.data) 
  }

  useEffect(function(){
    getData()
  }, [index])                   

  let printUserData = <h3 className='text-gray-400 absolute font-semibold top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 '>Loading...</h3>

  if (UserData.length > 0) {
    printUserData = UserData.map(function (elem, idx) {
      return <div key={idx} className='flex flex-col gap-2 items-center'>
        <Card elem = {elem}/>
      </div>
    })
  }

  return (
    <div className='bg-black overflow-auto text-white h-screen'>
      <div className='flex h-[82%] flex-wrap gap-4 p=2'>
        {printUserData}
      </div>
      <div className='flex justify-center items-center p-4 gap-6'>

        <button
         className='bg-amber-300 text-black rounded px-4 cursor-pointer py-2 active:scale-95 text-sm font-semibold'
          onClick={()=>{
            if(index > 1){
              setIndex(index - 1)
              setUserData([])
            }
          }}
        >
          Prev
        </button>
          <h4>Page {index}</h4>
        <button className='bg-amber-300 text-black rounded px-4 cursor-pointer active:scale-95 py-2 text-sm font-semibold '
          onClick={()=>{
            setIndex(index + 1)
            setUserData([])
          }}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default App