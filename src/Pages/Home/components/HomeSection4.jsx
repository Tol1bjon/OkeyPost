import React from 'react'
import InputBox from '../../InputBox'
import Button from '../../Button'
import PublicIcon from '@mui/icons-material/Public';
import ApartmentIcon from '@mui/icons-material/Apartment';
import DescriptionIcon from '@mui/icons-material/Description';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';

export default function HomeSection4() {
  return (
    <section className="flex flex-col gap-[25px] max-w-[1200px] m-auto my-[80px]">
        <aside className="flex flex-col gap-[25px]">
            <h1 className="font-bold text-4xl w-[60%] leading-11">OkeyPost удобная и быстрая доставка посылок из Великобритании </h1>
            <p className="w-[50%] leading-7">Рассчитайте стоимость доставки из Англии к вам домой. Мы получим ваши посылки на складе, при необходимости объединим несколько доставок в одну и отправим их к вам надежно упакованными.</p>
        </aside>
        <aside style={{ boxShadow: '0 0 25px rgba(0, 0, 0, 0.10)' }} className="flex flex-col gap-[25px] items-start p-[30px] rounded-2xl">
            <div className="flex gap-[20px] w-[100%]">
                <InputBox text={"Страна:"} placeholder={"Россия"} icon={<PublicIcon/>}/>
                <InputBox text={"Город:"} placeholder={"Москва"} icon={<ApartmentIcon/>}/>
                <InputBox text={"Индекс:"} placeholder={"Введите индекс"} icon={<MenuBookIcon/>}/>
                <InputBox text={"Вес посылки:"} placeholder={"0,5"} icon={<FitnessCenterIcon/>}/>
                <InputBox text={"Дополнительные услуги:"} placeholder={"Выберите услуги"} icon={<DescriptionIcon/>}/>
            </div>
            <Button text={"Рассчитать"}/>
        </aside>
    </section>
  )
}
