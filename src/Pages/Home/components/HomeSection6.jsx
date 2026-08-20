import React from 'react'
import HomeCards6 from './HomeCards6'
import img from '../../../assets/Иллюстрация (9).png'
import img2 from '../../../assets/Иллюстрация (10).png'
import img3 from '../../../assets/Иллюстрация (11).png'
import img4 from '../../../assets/Иллюстрация (12).png'
import Button from '../../Button'

export default function HomeSection6() {
  return (
    <section className="flex flex-col gap-[40px] my-[200px] max-w-[1200px] m-auto">
      <h1 className="font-bold text-5xl w-[700px]">4 простых шага для ваших покупок в Великобритании </h1>
      <aside className="flex justify-between gap-[15px]">
        <HomeCards6 img={img} h3={"ВЫ ВЫБИРАЕТЕ ТОВАР"} p={"в английском магазине, оплачиваете и указываете "} span={" адрес склада "} span2={" OkeyPost "} width={"200px"}/>
        <HomeCards6 img={img2} h3={"ПОКУПКИ ПРИХОДЯТ НА СКЛАД"} p={"и появляются в вашем личном кабинете на нашем сайте"} py={"40px"}/>
        <HomeCards6 img={img3} h3={"ОТПРАВЛЯЕМ ИХ К ВАМ ДОМОЙ"} p={"в надежной упаковке, по выгодной цене и очень быстро"} py={"35px"}/>
        <HomeCards6 img={img4} h3={"ЗАБИРАЕТЕ СВОЮ ПОСЫЛКУ"} p={"в пункте выдачи, на почте или с курьером"} py={"60px"}/>
      </aside>
      <aside>
        <p className='text-[#1F2428] pb-[10px] text-xl w-[700px]'>Не хотите разбираться самостоятельно, наши мастера шопинга с радостью купят все товары за вас.</p>
        <Button text={"Быстрая покупка"}/>
      </aside>
    </section>
  )
}
