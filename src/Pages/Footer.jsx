import React from 'react'
import logo from '../assets/Лого (4).png'
import socci from '../assets/Соцсети (1).png'




export default function Footer() {
  return (
    <footer className="max-w-[1200px] m-auto mt-[50px]">
        <aside className="flex items-start justify-between pb-[40px]">
            <div className="flex flex-col gap-[10px] w-[250px] items-start gap-[15px]">
                <img src={logo} alt="" />
                <img src={socci} alt="" />
            </div>
            <div className="flex flex-col gap-[10px] w-[250px]">
                <b>О компании</b>
                <p className="text-[15px] text-[#1F2428]">Услуги</p>
                <p className="text-[15px] text-[#1F2428]">Цены</p>
                <p className="text-[15px] text-[#1F2428]">Отзывы</p>
                <p className="text-[15px] text-[#1F2428]">Контакты</p>
                <p className="text-[15px] text-[#1F2428]">Вакансии</p>
                <p className="text-[15px] text-[#1F2428]">Соглашение о персональных данных</p>
                <p className="text-[15px] text-[#1F2428]">Условия использования</p>
            </div>
            <div className="flex flex-col gap-[10px] w-[250px]">
                <b>Полезное</b>
                <p className="text-[15px] text-[#1F2428]">Как работает наш сервис</p>
                <p className="text-[15px] text-[#1F2428]">Как покупать с оператором</p>
                <p className="text-[15px] text-[#1F2428]">Ответы на частые вопросы</p>
                <p className="text-[15px] text-[#1F2428]">Популярные магазины</p>
                <p className="text-[15px] text-[#1F2428]">Черный список магазинов</p>
                <p className="text-[15px] text-[#1F2428]">Актуальные распродажи</p>
            </div>
            <div className="flex flex-col gap-[10px] w-[250px]">
                <b>Спецпроекты</b>
                <p className="text-[15px] text-[#1F2428]">50% на первую доставку</p>
                <p className="text-[15px] text-[#1F2428]">Скидки для постоянных клиентов</p>
                <p className="text-[15px] text-[#1F2428]">Реферальная программа</p>
                <p className="text-[15px] text-[#1F2428]">Кэшбек Mr. Rebates и Rakuten</p>
                <p className="text-[15px] text-[#1F2428]">Stop Fraud</p>
            </div>
        </aside>
        <aside className="py-[15px] text-center border-t border-[#C0C9D7]">
            <p className="text-[13px] text-[#1F2428]">© 2021 Okeypost . Все права защищены.</p>
        </aside>
    </footer>
  )
}
