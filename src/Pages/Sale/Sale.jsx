import React from 'react'
import Header from '../Header'
import Background from '../Background'
import Button from '../Button'
import whatsUp from '../../assets/Ватсап (1).png'
import viber from '../../assets/Вайбер (2).png'
import chat from '../../assets/Чат (1).png'
import Footer from '../Footer'

export default function Sale() {
  return (
    <div>
      <Header />

      <Background py={"30px"}>
        <aside className="flex flex-col gap-[15px] text-white items-start">
          <p className="font-[200]">Главная / Распродажи</p>
          <h1 className="text-5xl font-bold">Распродажи</h1>
          <h2 className="font-bold text-2xl">
            ранний доступ к распродажам в магазинах
          </h2>
          <Button text={"Получить адрес в UK"} />
        </aside>
      </Background>

      <Background py={"60px"}>
        <h1 className="font-bold text-4xl text-white">
          Остались вопросы? Спросите нас в соцсетях!
        </h1>
        <div className="flex gap-[10px] items-center">
          <img className="w-[50px] h-[50px]" src={whatsUp} alt="" />
          <img className="w-[50px] h-[50px]" src={viber} alt="" />
          <img className="w-[50px] h-[50px]" src={chat} alt="" />
        </div>
      </Background>

      <Footer />
    </div>
  );
}
