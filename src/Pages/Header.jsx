import React from 'react'
import logo from '../assets/Лого (4).png'
import Button from './Button'
import PersonIcon from '@mui/icons-material/Person';
import Home from './Home/Home';
import Shop from './Shop/Shop';
import Sale from './Sale/Sale';
import { NavLink } from 'react-router';


export default function Header() {
  return (
    <header className="max-w-[1200px] m-auto flex justify-between items-center py-[15px]">
        <img src={logo} alt="" />
        <nav className="lg:flex hidden gap-[25px]">
            <b className="transition-all ease-in-out duration-300 hover:-translate-y-1 hover:text-[red] active:scale-90 active:-translate-y-0" ><NavLink className={({ isActive }) => `${isActive ? "text-red-500" : ""}`} to={'/shope'}>Как покупать</NavLink> </b>
            <b className="transition-all ease-in-out duration-300 hover:-translate-y-1 hover:text-[red] active:scale-90 active:-translate-y-0" ><NavLink className={({ isActive }) => `${isActive ? "text-red-500" : ""}`} to={'/sale'}>Распродажи</NavLink> </b>
            <b className="transition-all ease-in-out duration-300 hover:-translate-y-1 hover:text-[red] active:scale-90 active:-translate-y-0" ><NavLink className={({ isActive }) => `${isActive ? "text-red-500" : ""}`} to={'*'}>Цены</NavLink></b>
            <b className="transition-all ease-in-out duration-300 hover:-translate-y-1 hover:text-[red] active:scale-90 active:-translate-y-0" ><NavLink className={({ isActive }) => `${isActive ? "text-red-500" : ""}`} to={'*'}>Помощь</NavLink></b>
            <b className="transition-all ease-in-out duration-300 hover:-translate-y-1 hover:text-[red] active:scale-90 active:-translate-y-0" ><NavLink className={({ isActive }) => `${isActive ? "text-red-500" : ""}`} to={'*'}>Бонусы</NavLink></b>
            <b className="transition-all ease-in-out duration-300 hover:-translate-y-1 hover:text-[red] active:scale-90 active:-translate-y-0" ><NavLink className={({ isActive }) => `${isActive ? "text-red-500" : ""}`} to={'*'}>Блог</NavLink></b>
            <b className="transition-all ease-in-out duration-300 hover:-translate-y-1 hover:text-[red] active:scale-90 active:-translate-y-0" ><NavLink className={({ isActive }) => `${isActive ? "text-red-500" : ""}`} to={'*'}>Магазины</NavLink></b>
        </nav>
        <div className="lg:flex hidden gap-[10px]">
            <button className="text-[16px] font-bold"><PersonIcon/> Вход</button>
            <Button text={"Связаться с нами"}/>
        </div>
    </header>
  )
}
