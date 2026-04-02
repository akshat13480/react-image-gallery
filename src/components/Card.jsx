import React from 'react'

const Card = (props) => {
  return (
    <div>
      <a target="_blank" rel="noopener noreferrer" href={props.elem.url}>
        <div className='h-40 w-44 bg-white overflow-hidden rounded-xl'>
          <img 
            className='h-full w-full object-cover' 
            src={props.elem.download_url} 
            alt=""
          />
        </div>
        <h4 className='font-bold text-lg'>{props.elem.author}</h4>
      </a>
    </div>
  )
}

export default Card