import React from 'react'
import Header from '../Header'
import Background from '../Background'
import Button from '../Button'
import img from '../../assets/Иллюстрация (7).png'
import img2 from '../../assets/Иллюстрация (8).png'
import HomeSection2 from './components/HomeSection2'
import HomeSection4 from './components/HomeSection4'
import HomeSection5 from './components/HomeSection5'
import HomeSection6 from './components/HomeSection6'
import img3 from '../../assets/Иллюстрация (13).png'
import HomeSection8 from './components/HomeSection8'
import HomeSection9 from './components/HomeSection9'
import HomeSection10 from './components/HomeSection10'
import MarkunreadIcon from '@mui/icons-material/Markunread';
import Footer from '../Footer'

export default function Home() {
  return (
    <div>
        <Header/>


        <Background py={"50px"}>
            <aside className="flex flex-col items-start gap-[30px] w-[600px]">
                <h1 className="text-white font-bold text-6xl leading-20">Доставка товаров из Великобритании в Россию</h1>
                <p className="leading-8 text-white">Начните экономить до 80% на шопинге. Регистрируйтесь в OkeyPost, чтобы покупать со скидками в UK одежду, обувь, гаджеты известных брендов и безопасно отправлять вещи в Россию.</p>
                <Button text={"Получить адрес в UK"}/>
            </aside>
            <img src={img} alt="" />
        </Background>


        <HomeSection2/>


        <Background py={"20px"}>
            <img src={img2} alt="" />
            <aside className="w-[730px] flex flex-col gap-[20px] items-start">
                <h1 className="font-bold text-white text-2xl leading-8">Поручите нашим мастерам шопинга оформить заказы в английских магазинах и освободите время для более важных дел.</h1>
                <p className="text-white">Такой способ покупки также подойдёт, если магазин принимает только английские карты.</p>
                <Button text={"Попробовать"}/>
            </aside>
        </Background>


        <HomeSection4/>


        <HomeSection5/>


        <HomeSection6/>


        <Background py={"30px"}>
            <img src={img3} alt="" />
            <aside className='text-white pl-[40px] flex flex-col gap-[40px] items-start'>
                <h1 className='text-4xl font-bold'>Виртуальный тур по нашему складу в реальном времени</h1>
                <p>Вы можете всегда посмотреть на нашу слаженую работу на складе</p>
                <Button text={"Попробовать"}/>
            </aside>
        </Background>


        <HomeSection8/>


        <HomeSection9/>


        <HomeSection10/>


        <Background py={"50px"}>
            <h1 className='text-white font-bold text-3xl w-[500px]'>Подпишитеть и будьте в курсе всех скидок и акций магазинов Великобритании!</h1>
            <aside className="w-[600px] flex items-center gap-[20px]">
                <div className="w-[600px] border-b border-white pb-[10px] flex items-center gap-[10px]">
                    <MarkunreadIcon sx={{color: "white"}}/>
                    <input className="border-none outline-none placeholder:text-white text-white w-[100%]" type="text" placeholder='Введите ваш email' />
                </div>
                <Button text={"Подписаться"}/>
            </aside>
        </Background>


        <Footer/>
    </div>
  )
}
