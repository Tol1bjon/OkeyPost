import React from 'react'

export default function HomeCards6({ img, h3, p, span, span2, width, py }) {
  return (
    <div className='flex flex-col gap-[15px]'>
        <img style={{paddingTop: py, paddingBottom: py}} src={img} alt="" />
        <div className='flex flex-col gap-[10px]'>
            <h3 style={{width: width}} className='font-bold text-2xl'>{h3}</h3>
            <p className='text-[#1F2428] leading-7'>{p} <span className="text-[#01CD7D]">{span}</span> <span>{span2}</span></p>
        </div>
    </div>
  )
}
