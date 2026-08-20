import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Home from './Pages/Home/Home'
import Shop from './Pages/Shop/Shop'
import Sale from './Pages/Sale/Sale'

// Создаем роутер с путями
const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />
  },
  {
    path: '/shope',
    element: <Shop />
  },
  {
    path: '/sale',
    element: <Sale />
  }
])

export default function App() {
  return <RouterProvider router={router} />
}