import React from 'react'
import HomeCards9 from './HomeCards9'
import img from '../../../assets/фон (22).png'
import img2 from '../../../assets/фон (23).png'
import img3 from '../../../assets/фон (24).png'
import img4 from '../../../assets/фон (25).png'

export default function HomeSection9() {
  return (
    <section className="flex flex-col gap-[30px] max-w-[1200px] m-auto">
        <h1 className="font-bold text-4xl">Отзывы и цитаты блогеров:</h1>
        <aside className="grid grid-cols-2 justify-between gap-[39px]">
            <HomeCards9 image={img} name={"NIKOLAY S"} p={"Ваша доставка самая быстрая и дешёвая!!!"} day={"16 Ноября 2021"} city={"Санкт-Петербург"}/>
            <HomeCards9 image={img2} name={"DMITRIY D"} p={"Пуховик Levi’s c eBay. Всё приехало быстро и целым."} day={"16 Ноября 2021"} city={"Москва"}/>
            <HomeCards9 image={img3} name={"VLADIMIR E"} p={"Огонь, как всегда! Отдельное спасибо за доп.упаковку, часики от Apple пришли в простом бумажном пакете )"} day={"16 Ноября 2021"} city={"Санкт-Петербург"}/>
            <HomeCards9 image={img4} name={"Оксана"} p={"Очень быстро, надежно! Как всегда большое спасибо за работу!"} day={"16 Ноября 2021"} city={"Odintsovo"}/>
        </aside>
    </section>
  )
}
