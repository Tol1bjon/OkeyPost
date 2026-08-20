import React from 'react'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

export default function HomeCards5({ img, post, day, price, end }) {
  return (
    <div style={{ boxShadow: '0 0 25px rgba(0, 0, 0, 0.10)' }} className="w-[100%] flex p-[10px] h-[100px] rounded-2xl">
        <div className='flex items-center gap-[20px] w-[650px] px-[15px] border-r border-[#C0C9D7]'>
            <img src={img} alt="" />
            <b className="font-bold text-2xl text-[#1F2428]">{post}</b>
        </div>
        <div className='flex flex-col justify-center w-[150px] pl-[25px] px-[15px] border-r border-[#C0C9D7]'>
            <h1>Сроки:</h1>
            <b className="font-bold text-[18px]">{day}</b>
        </div>
        <div className='flex flex-col justify-center w-[200px] pl-[20px] px-[15px] border-r border-[#C0C9D7]'>
            <h1>Стоимость доставки:</h1>
            <b className="font-bold text-[18px]">{price}</b>
        </div>
        <div className='flex flex-col justify-center w-[150px] pl-[40px] px-[15px] border-r border-[#C0C9D7]'>
            <h1>Итого:</h1>
            <b className="font-bold text-[18px]">{end}</b>
        </div>
        <div className='flex flex-col justify-center w-[100px] pl-[20px] px-[15px] items-center'>
            <KeyboardArrowDownIcon sx={{color: "#01CD7D"}}/>
        </div>
    </div>
  )
}
