import React from 'react'
import HomeCards5 from './HomeCards5'
import img from '../../../assets/Иконка (17).png'
import img2 from '../../../assets/Иконка (18).png'
import img3 from '../../../assets/Иконка (19).png'

export default function HomeSection5() {
  return (
    <section className="max-w-[1200px] m-auto flex flex-col gap-[30px] my-[100px]">
        <h1 className="font-bold text-4xl ">Варианты доставки:</h1>
        <aside className="flex flex-col gap-[20px]">
            <HomeCards5 img={img} post={"Почта России"} day={"10-14 дней"} price={"от £27.00"} end={"£41.99"}/>
            <HomeCards5 img={img2} post={"EMS ПОЧТА РОССИЯ"} day={"9-12 дней"} price={"от £40.00"} end={"£54.55"}/>
            <HomeCards5 img={img3} post={"ПОЧТА РОССИИ МЕЛКИЕ ПАКЕТЫ"} day={"10-14 дней"} price={"от £13.00"} end={"£90.50"}/>
        </aside>
    </section>
  )
}
