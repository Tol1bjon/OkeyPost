import React from 'react'
import HomeCards8 from './HomeCards8'
import img from '../../../assets/Иконка (20).png'
import img2 from '../../../assets/Иконка (21).png'
import img3 from '../../../assets/Иконка (22).png'


export default function HomeSection8() {
  return (
    <section className='flex flex-col gap-[20px] my-[120px] max-w-[1200px] m-auto'>
      <h1 className="font-bold text-4xl w-[700px]">120 000 довольных клиентов в России уже сделали свой выбор</h1>
      <p className='w-[450px] pb-[10px]'>За последний год десятки тысяч наших клиентов заказали товары из Англии и оставили 19 633 отзыва</p>
      <aside className='flex justify-between gap-[20px]'>
        <HomeCards8 img={img} text={"Больше не значит дороже"} text2={"С ростом веса посылки цена за каждые 0.5 кг уменьшается в прогрессии."}/>
        <HomeCards8 img={img2} text={"Быстрая обработка посылок"} text2={"Посылка обрабатывается не дольше 48 часов после поступления на склад."}/>
        <HomeCards8 img={img3} text={"SMS-уведомления"} text2={"Отслеживайте весь процесс с помощью sms-уведомлений."}/>
      </aside>
    </section>
  )
}
