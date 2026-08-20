import React from 'react'

export default function InputBox({ text, placeholder, icon }) {
  return (
    <div className="flex flex-col w-[100%] gap-[10px]">
        <p className="font-bold text-[13px]">{text}</p>
        <div className="flex items-center gap-[10px] border-b border-black pb-[10px]">
            <div>{icon}</div>
            <input className="w-[100%] border-none outline-none" type="text" placeholder={placeholder} />
        </div>
    </div>
  )
}
