import React from 'react'

export default function ShopCards({ img, num, text, p }) {
  return (
    <div className="flex gap-[60px] items-start">
        <img className="w-[300px] h-[300px]" src={img} alt="" />
        <div className="flex flex-col gap-[30px]">
            <div className="flex">
                <h1 className="text-7xl text-[#01CD7D] border-r-2 border-[#D8DDE6] pr-[50px]">{num}</h1>
                <h1 className="pl-[50px] w-[600px] font-bold text-3xl">{text}</h1>
            </div>
            <p className="text-[#1F2428] leading-7">{p}</p>
        </div>
    </div>
  )
}
