import React from 'react'
import img from '../../../assets/рейтинг (1).png'

export default function HomeCards9({ image, name, p, day, city }) {
  return (
    <div style={{ boxShadow: '0 0 25px rgba(0, 0, 0, 0.15)' }} className="w-[580px] flex h-[250px] p-[10px] rounded-2xl">
        <img src={image} alt="" />
        <div className="flex flex-col justify-between p-[10px]">
            <div className="flex flex-col gap-[10px] items-start">
                <b className="text-xl">{name}</b>
                <img src={img} alt="" />
                <p>{p}</p>
            </div>

            <div>
                <h3><b>Дата: </b> <span>{day}</span></h3>
                <h3><b>Город: </b> <span>{city}</span></h3>
            </div>
        </div>
    </div>
  )
}
