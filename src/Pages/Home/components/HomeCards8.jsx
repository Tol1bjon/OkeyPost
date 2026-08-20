import React from 'react'

export default function HomeCards8({ img, text, text2 }) {
  return (
    <div style={{ boxShadow: '0 0 25px rgba(0, 0, 0, 0.15)' }} className='flex flex-col gap-[25px] items-start p-[30px] rounded-2xl w-[500px]'>
        <img className='w-[80px] h-[80px]' src={img} alt="" />
        <div className='flex flex-col gap-[5px] items-start'>
            <b className='text-[20px]'>{text}</b>
            <p>{text2}</p>
        </div>
    </div>
  )
}
