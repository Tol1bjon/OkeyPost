import React, { useState } from 'react'

// Import generated product assets for Clothing category
import columbiaJacketImg from '../../../assets/columbia_jacket.png'
import blackTshirtImg from '../../../assets/black_tshirt.png'
import blueJeansImg from '../../../assets/blue_jeans.png'

// Category Icons (Custom SVGs matching the screenshot design)
const ClothingIcon = ({ active }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? '#1E40AF' : '#1F2428'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-colors duration-200">
    <path d="M20.37 11.23L12 3L3.63 11.23c-.41.41-.63.97-.63 1.55c0 1.22.99 2.22 2.22 2.22H6v4c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2v-4h.78c1.23 0 2.22-1 2.22-2.22c0-.58-.22-1.14-.63-1.55z" />
    <path d="M12 3v2" />
  </svg>
)

const ElectronicsIcon = ({ active }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? '#1E40AF' : '#1F2428'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-colors duration-200">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
)

const AccessoriesIcon = ({ active }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? '#1E40AF' : '#1F2428'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-colors duration-200">
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 01-8 0" />
  </svg>
)

const KidsIcon = ({ active }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? '#1E40AF' : '#1F2428'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-colors duration-200">
    <circle cx="12" cy="12" r="10" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
    <line x1="9" y1="9" x2="9.01" y2="9" />
    <line x1="15" y1="9" x2="15.01" y2="9" />
  </svg>
)

const SportIcon = ({ active }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? '#1E40AF' : '#1F2428'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-colors duration-200">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.45 1-1 1H4v2h16v-2h-5c-.55 0-1-.45-1-1v-2.34" />
    <path d="M12 2a4 4 0 0 0-4 4v5c0 2.2 1.8 4 4 4s4-1.8 4-4V6a4 4 0 0 0-4-4z" />
  </svg>
)

const CosmeticsIcon = ({ active }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? '#1E40AF' : '#1F2428'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-colors duration-200">
    <path d="M12 2v4" />
    <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7a5 5 0 0 1 10 0z" />
    <rect x="9" y="6" width="6" height="4" rx="1" />
  </svg>
)

// Flag SVGs
const RUFlag = () => (
  <svg width="36" height="24" viewBox="0 0 3 2" className="inline-block rounded-[3px] shadow-sm">
    <rect width="3" height="2" fill="#d90000"/>
    <rect width="3" height="1.3333" fill="#0039a6"/>
    <rect width="3" height="0.6667" fill="#fff"/>
  </svg>
)

const UKFlag = () => (
  <svg width="36" height="24" viewBox="0 0 50 30" className="inline-block rounded-[3px] shadow-sm">
    <rect width="50" height="30" fill="#012169" />
    <path d="M0 0 L50 30 M50 0 L0 30" stroke="#fff" strokeWidth="6" />
    <path d="M0 0 L50 30 M50 0 L0 30" stroke="#C8102E" strokeWidth="2" />
    <path d="M25 0 V30 M0 15 H50" stroke="#fff" strokeWidth="10" />
    <path d="M25 0 V30 M0 15 H50" stroke="#C8102E" strokeWidth="6" />
  </svg>
)

// Bottom 4 Feature Icons
const EconomyIcon = () => (
  <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="6" y="4" width="28" height="40" rx="4" fill="#EBF3FF" stroke="#1E40AF" strokeWidth="2.5"/>
    <rect x="10" y="8" width="20" height="10" rx="2" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="2"/>
    <circle cx="14" cy="24" r="2" fill="#00C97A"/>
    <circle cx="20" cy="24" r="2" fill="#1E40AF"/>
    <circle cx="26" cy="24" r="2" fill="#1E40AF"/>
    <circle cx="14" cy="30" r="2" fill="#1E40AF"/>
    <circle cx="20" cy="30" r="2" fill="#1E40AF"/>
    <circle cx="26" cy="30" r="2" fill="#1E40AF"/>
    <rect x="12" y="35" width="16" height="4" rx="1" fill="#10B981"/>
    <circle cx="36" cy="36" r="8" fill="#FBBF24" stroke="#D97706" strokeWidth="2"/>
    <circle cx="36" cy="36" r="5" fill="#FCD34D"/>
    <text x="33" y="40" fill="#D97706" fontSize="11" fontWeight="bold" fontFamily="sans-serif">$</text>
  </svg>
)

const GenuineIcon = () => (
  <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="6" width="32" height="36" rx="3" fill="#EBF3FF" stroke="#1E40AF" strokeWidth="2.5"/>
    <line x1="14" y1="12" x2="34" y2="12" stroke="#1E40AF" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="14" y1="18" x2="30" y2="18" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round"/>
    <line x1="14" y1="24" x2="26" y2="24" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round"/>
    <path d="M30 38 L32 44 L35 41 L38 44 L40 38 Z" fill="#F59E0B" stroke="#D97706" strokeWidth="1.5"/>
    <circle cx="35" cy="34" r="7" fill="#FBBF24" stroke="#D97706" strokeWidth="2"/>
    <circle cx="35" cy="34" r="4" fill="#FCD34D"/>
  </svg>
)

const DeliveryIcon = () => (
  <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 14 H10 V38 H6 Z" fill="#94A3B8"/>
    <path d="M10 32 H34 V35 H10 Z" fill="#F59E0B" stroke="#D97706" strokeWidth="2"/>
    <line x1="10" y1="20" x2="32" y2="20" stroke="#94A3B8" strokeWidth="2"/>
    <circle cx="14" cy="38" r="4" fill="#1E293B" stroke="#0F172A" strokeWidth="2"/>
    <circle cx="30" cy="38" r="4" fill="#1E293B" stroke="#0F172A" strokeWidth="2"/>
    <rect x="14" y="22" width="14" height="10" rx="1" fill="#FCD34D" stroke="#D97706" strokeWidth="2"/>
    <line x1="14" y1="27" x2="28" y2="27" stroke="#D97706" strokeWidth="2"/>
    <circle cx="36" cy="16" r="8" fill="#EBF3FF" stroke="#1E40AF" strokeWidth="2"/>
    <path d="M36 12 V16 H40" stroke="#1E40AF" strokeWidth="2" strokeLinecap="round"/>
  </svg>
)

const ShopIcon = () => (
  <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="10" width="32" height="22" rx="2" fill="#EBF3FF" stroke="#1E40AF" strokeWidth="2.5"/>
    <path d="M4 32 H44 L42 36 H6 Z" fill="#94A3B8" stroke="#475569" strokeWidth="2"/>
    <rect x="14" y="14" width="20" height="12" rx="1" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="1.5"/>
    <path d="M14 18 H34" stroke="#1E40AF" strokeWidth="1.5"/>
    <path d="M18 14 V18 M30 14 V18" stroke="#1E40AF" strokeWidth="1.5"/>
    <circle cx="24" cy="22" r="2" fill="#F59E0B"/>
  </svg>
)

// Premium Vector Illustrations for Products
const IPadAirSVG = () => (
  <svg width="100%" height="100%" viewBox="0 0 100 100" className="mx-auto select-none">
    <rect x="18" y="10" width="64" height="80" rx="6" fill="#1E293B" stroke="#64748B" strokeWidth="2"/>
    <rect x="22" y="14" width="56" height="72" rx="3" fill="#020617"/>
    <rect x="25" y="17" width="50" height="66" rx="2" fill="url(#ipadGrad)"/>
    <defs>
      <linearGradient id="ipadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#38BDF8"/>
        <stop offset="50%" stopColor="#818CF8"/>
        <stop offset="100%" stopColor="#EC4899"/>
      </linearGradient>
    </defs>
  </svg>
)

const AirPodsProSVG = () => (
  <svg width="100%" height="100%" viewBox="0 0 100 100" className="mx-auto select-none">
    <rect x="25" y="45" width="50" height="40" rx="12" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2"/>
    <path d="M25 45 C25 33, 75 33, 75 45" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2"/>
    <line x1="25" y1="45" x2="75" y2="45" stroke="#E2E8F0" strokeWidth="2"/>
    <rect x="47" y="55" width="6" height="4" rx="1" fill="#10B981"/>
    <circle cx="36" cy="32" r="7" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5"/>
    <path d="M36 34 L36 46" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round"/>
    <circle cx="64" cy="32" r="7" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5"/>
    <path d="M64 34 L64 46" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round"/>
  </svg>
)

const LeatherBackpackSVG = () => (
  <svg width="100%" height="100%" viewBox="0 0 100 100" className="mx-auto select-none">
    <path d="M25 35 C25 18, 75 18, 75 35 L75 80 C75 84, 65 86, 50 86 C35 86, 25 84, 25 80 Z" fill="#92400E" stroke="#451A03" strokeWidth="2.5"/>
    <path d="M25 38 C35 48, 65 48, 75 38" fill="none" stroke="#451A03" strokeWidth="2"/>
    <rect x="36" y="38" width="6" height="42" rx="1.5" fill="#F59E0B" stroke="#451A03" strokeWidth="1.5"/>
    <rect x="58" y="38" width="6" height="42" rx="1.5" fill="#F59E0B" stroke="#451A03" strokeWidth="1.5"/>
    <rect x="34" y="60" width="32" height="20" rx="3" fill="#78350F" stroke="#451A03" strokeWidth="2"/>
    <line x1="34" y1="65" x2="66" y2="65" stroke="#451A03" strokeWidth="1.5"/>
  </svg>
)

const LegoBoxSVG = () => (
  <svg width="100%" height="100%" viewBox="0 0 100 100" className="mx-auto select-none">
    <rect x="20" y="20" width="60" height="60" rx="4" fill="#EF4444" stroke="#991B1B" strokeWidth="3"/>
    <ellipse cx="50" cy="50" rx="20" ry="12" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5"/>
    <rect x="26" y="26" width="8" height="8" rx="1" fill="#3B82F6"/>
    <rect x="66" y="26" width="8" height="8" rx="1" fill="#10B981"/>
    <rect x="26" y="66" width="8" height="8" rx="1" fill="#F59E0B"/>
    <rect x="66" y="66" width="8" height="8" rx="1" fill="#8B5CF6"/>
    <text x="39" y="54" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="sans-serif" stroke="#991B1B" strokeWidth="1">TOYS</text>
  </svg>
)

const NikeShoesSVG = () => (
  <svg width="100%" height="100%" viewBox="0 0 100 100" className="mx-auto select-none">
    <path d="M15 65 L25 48 L42 43 L68 50 L85 60 L85 70 L25 70 Z" fill="#2563EB" stroke="#1D4ED8" strokeWidth="2.5" strokeLinejoin="round"/>
    <path d="M12 66 L15 74 L85 74 L87 69" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="3.5" strokeLinecap="round"/>
    <path d="M35 55 Q50 63 72 54" fill="none" stroke="#FBBF24" strokeWidth="3.5" strokeLinecap="round"/>
    <line x1="43" y1="46" x2="47" y2="52" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="49" y1="48" x2="53" y2="54" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
)

const ClarinsSerumSVG = () => (
  <svg width="100%" height="100%" viewBox="0 0 100 100" className="mx-auto select-none">
    <rect x="42" y="15" width="16" height="15" rx="2" fill="#D97706" stroke="#78350F" strokeWidth="2"/>
    <rect x="40" y="30" width="20" height="4" fill="#FBBF24" stroke="#78350F" strokeWidth="1.5"/>
    <path d="M32 34 H68 V80 C68 84, 62 86, 50 86 C38 86, 32 84, 32 80 Z" fill="#B45309" stroke="#78350F" strokeWidth="2.5" fillOpacity="0.85"/>
    <rect x="44" y="38" width="12" height="42" rx="2" fill="#FCD34D" stroke="#D97706" strokeWidth="1.5" fillOpacity="0.9"/>
    <rect x="36" y="52" width="28" height="16" fill="#FFFFFF" fillOpacity="0.95" rx="1.5"/>
    <line x1="40" y1="57" x2="60" y2="57" stroke="#78350F" strokeWidth="1.5"/>
    <line x1="42" y1="62" x2="58" y2="62" stroke="#92400E" strokeWidth="1"/>
  </svg>
)

export default function HomeSection2() {
  const [activeCategory, setActiveCategory] = useState('clothing')
  const [activeItemIndex, setActiveItemIndex] = useState(0)

  const categories = [
    { id: 'clothing', label: 'Одежда', Icon: ClothingIcon },
    { id: 'electronics', label: 'Электроника', Icon: ElectronicsIcon },
    { id: 'accessories', label: 'Аксессуары', Icon: AccessoriesIcon },
    { id: 'kids', label: 'Для детей', Icon: KidsIcon },
    { id: 'sport', label: 'Для спорта', Icon: SportIcon },
    { id: 'cosmetics', label: 'Косметика', Icon: CosmeticsIcon },
  ]

  // Product database with image files and SVG component renderers
  const products = {
    clothing: [
      {
        id: 'c1',
        name: 'Columbia Barlow Pass 550 Turbodown Jacket',
        priceRU: '7 891,46₽',
        priceUK: '£80.62',
        deliveryUK: 'от £7.79',
        deliveryTime: 'Срок доставки примерно 10 дней',
        savings: 'Вы экономите до $119.56',
        image: columbiaJacketImg,
        deliveryLabel: 'Доставка одежды из Великобритании'
      },
      {
        id: 'c2',
        name: 'Black Daisy Print Tee',
        priceRU: '1 950,00₽',
        priceUK: '£15.99',
        deliveryUK: 'от £3.99',
        deliveryTime: 'Срок доставки примерно 7 дней',
        savings: 'Вы экономите до $22.40',
        image: blackTshirtImg,
        deliveryLabel: 'Доставка одежды из Великобритании'
      },
      {
        id: 'c3',
        name: 'Blue Denim Jeans Slim Fit',
        priceRU: '4 490,00₽',
        priceUK: '£42.50',
        deliveryUK: 'от £5.50',
        deliveryTime: 'Срок доставки примерно 9 дней',
        savings: 'Вы экономите до $48.10',
        image: blueJeansImg,
        deliveryLabel: 'Доставка одежды из Великобритании'
      }
    ],
    electronics: [
      {
        id: 'e1',
        name: 'Apple iPad Air 10.9" 64GB M1',
        priceRU: '64 990,00₽',
        priceUK: '£569.00',
        deliveryUK: 'от £15.50',
        deliveryTime: 'Срок доставки примерно 8 дней',
        savings: 'Вы экономите до $245.00',
        image: IPadAirSVG,
        deliveryLabel: 'Доставка электроники из Великобритании'
      },
      {
        id: 'e2',
        name: 'Apple AirPods Pro (2nd Gen)',
        priceRU: '24 990,00₽',
        priceUK: '£229.00',
        deliveryUK: 'от £8.90',
        deliveryTime: 'Срок доставки примерно 6 дней',
        savings: 'Вы экономите до $85.00',
        image: AirPodsProSVG,
        deliveryLabel: 'Доставка электроники из Великобритании'
      }
    ],
    accessories: [
      {
        id: 'a1',
        name: 'Leather Travel Backpack 20L',
        priceRU: '12 500,00₽',
        priceUK: '£95.00',
        deliveryUK: 'от £12.00',
        deliveryTime: 'Срок доставки примерно 11 дней',
        savings: 'Вы экономите до $90.00',
        image: LeatherBackpackSVG,
        deliveryLabel: 'Доставка аксессуаров из Великобритании'
      },
      {
        id: 'a2',
        name: 'Classic Leather Wallet',
        priceRU: '4 200,00₽',
        priceUK: '£35.00',
        deliveryUK: 'от £4.50',
        deliveryTime: 'Срок доставки примерно 7 дней',
        savings: 'Вы экономите до $25.00',
        image: LeatherBackpackSVG, // Fallback placeholder using same style
        deliveryLabel: 'Доставка аксессуаров из Великобритании'
      }
    ],
    kids: [
      {
        id: 'k1',
        name: 'Lego Creator 3-in-1 Toy Set',
        priceRU: '5 990,00₽',
        priceUK: '£39.99',
        deliveryUK: 'от £6.99',
        deliveryTime: 'Срок доставки примерно 10 дней',
        savings: 'Вы экономите до $35.00',
        image: LegoBoxSVG,
        deliveryLabel: 'Доставка детских товаров из Великобритании'
      }
    ],
    sport: [
      {
        id: 's1',
        name: 'Nike Air Max Running Shoes',
        priceRU: '14 990,00₽',
        priceUK: '£110.00',
        deliveryUK: 'от £9.50',
        deliveryTime: 'Срок доставки примерно 9 дней',
        savings: 'Вы экономите до $105.00',
        image: NikeShoesSVG,
        deliveryLabel: 'Доставка спорттоваров из Великобритании'
      }
    ],
    cosmetics: [
      {
        id: 'cos1',
        name: 'Clarins Double Serum 50ml',
        priceRU: '9 800,00₽',
        priceUK: '£78.00',
        deliveryUK: 'от £5.99',
        deliveryTime: 'Срок доставки примерно 8 дней',
        savings: 'Вы экономите до $60.00',
        image: ClarinsSerumSVG,
        deliveryLabel: 'Доставка косметики из Великобритании'
      }
    ]
  }

  const activeItems = products[activeCategory] || products.clothing
  const currentItem = activeItems[activeItemIndex] || activeItems[0]

  // Swapper navigation functions
  const handlePrev = () => {
    setActiveItemIndex((prevIndex) => (prevIndex - 1 + activeItems.length) % activeItems.length)
  }

  const handleNext = () => {
    setActiveItemIndex((prevIndex) => (prevIndex + 1) % activeItems.length)
  }

  // Previews calculations
  const prevItem = activeItems[(activeItemIndex - 1 + activeItems.length) % activeItems.length]
  const nextItem = activeItems[(activeItemIndex + 1) % activeItems.length]

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId)
    setActiveItemIndex(0)
  }

  // Cycle categories with top arrows
  const handlePrevCategory = () => {
    const currentIndex = categories.findIndex(c => c.id === activeCategory)
    const prevIndex = (currentIndex - 1 + categories.length) % categories.length
    handleCategoryChange(categories[prevIndex].id)
  }

  const handleNextCategory = () => {
    const currentIndex = categories.findIndex(c => c.id === activeCategory)
    const nextIndex = (currentIndex + 1) % categories.length
    handleCategoryChange(categories[nextIndex].id)
  }

  // Helper to render product visual (supports both image imports and custom SVGs)
  const renderProductVisual = (product, isPreview = false) => {
    if (typeof product.image === 'function') {
      return (
        <div className={`w-full h-full flex items-center justify-center ${isPreview ? 'scale-[0.6]' : 'scale-[0.85]'}`}>
          {product.image()}
        </div>
      )
    }
    return (
      <img
        src={product.image}
        alt={product.name}
        className={`${
          isPreview ? 'w-full h-full p-2' : 'w-[260px] h-[260px] md:w-[320px] md:h-[320px]'
        } object-contain hover:translate-y-[-4px] transition-transform duration-300 select-none`}
      />
    )
  }

  return (
    <section className="max-w-[1200px] m-auto my-[80px] px-[20px]">
      {/* Title */}
      <h2 className="font-bold text-4xl text-[#1F2428] mb-[30px]">Насколько выгодно покупать?</h2>

      {/* Category Navigation Bar */}
      <div className="flex items-center justify-between bg-white rounded-2xl px-6 py-4 shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-slate-100 mb-12">
        {/* Left category navigation arrow */}
        <button 
          onClick={handlePrevCategory}
          className="text-[#00C97A] hover:text-[#00B06B] transition-colors duration-200 focus:outline-none p-2 cursor-pointer"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
        </button>

        {/* Categories List */}
        <div className="flex items-center justify-around flex-1 px-4 overflow-x-auto scrollbar-hide gap-2">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`flex items-center gap-3 px-5 py-3 rounded-full border transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'border-[#00C97A] bg-[#F2F6FC] font-semibold text-[#1E40AF]'
                    : 'border-transparent hover:bg-slate-50 text-[#1F2428]'
                }`}
              >
                <div className={`p-1.5 rounded-full ${isSelected ? 'bg-blue-100' : 'bg-transparent'}`}>
                  <cat.Icon active={isSelected} />
                </div>
                <span className="text-sm font-medium">{cat.label}</span>
              </button>
            )
          })}
        </div>

        {/* Right category navigation arrow */}
        <button 
          onClick={handleNextCategory}
          className="text-[#00C97A] hover:text-[#00B06B] transition-colors duration-200 focus:outline-none p-2 cursor-pointer"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>

      {/* Main Swiper Content Area */}
      <div key={currentItem.id} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center justify-center relative min-h-[400px]">
        {/* Left Column: RU Price Card */}
        <div className="flex flex-col items-center md:items-start gap-6 z-10">
          <h3 className="font-bold text-2xl text-[#1F2428] leading-tight max-w-[280px] text-center md:text-left transition-all duration-300">
            {currentItem.name}
          </h3>

          <div className="bg-white rounded-2xl p-5 shadow-[0_10px_25px_rgba(0,0,0,0.06)] border border-slate-100 flex items-center gap-4 w-full max-w-[280px] hover:translate-y-[-2px] transition-transform duration-200">
            <RUFlag />
            <div className="flex flex-col">
              <span className="text-xs text-slate-400">Цена в России</span>
              <span className="font-bold text-lg text-[#1F2428]">{currentItem.priceRU}</span>
            </div>
          </div>
        </div>

        {/* Middle Column: Circular Product Image Backdrop */}
        <div className="flex justify-center items-center relative py-6">
          <div className="absolute w-[280px] h-[280px] md:w-[350px] md:h-[350px] bg-[#F2F6FC] rounded-full -z-10 animate-pulse duration-[3000ms]"></div>
          {renderProductVisual(currentItem)}
        </div>

        {/* Right Column: UK Price Card & Delivery */}
        <div className="flex flex-col items-center md:items-end gap-6 z-10">
          <div className="text-center md:text-right max-w-[280px]">
            <span className="text-slate-600 font-medium text-sm block mb-1">
              {currentItem.deliveryLabel}
            </span>
            <span className="text-sm font-semibold text-[#00C97A]">
              от {currentItem.deliveryUK}
            </span>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-[0_10px_25px_rgba(0,0,0,0.06)] border border-slate-100 flex items-center gap-4 w-full max-w-[280px] hover:translate-y-[-2px] transition-transform duration-200">
            <UKFlag />
            <div className="flex flex-col">
              <span className="text-xs text-slate-400">Цена в UK</span>
              <span className="font-bold text-lg text-[#00C97A]">{currentItem.priceUK}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Under Slider Info and Navigation Controls */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 mt-12 border-b border-slate-100 pb-12">
        {/* Previous Preview Trigger */}
        {activeItems.length > 1 ? (
          <button
            onClick={handlePrev}
            className="flex items-center gap-4 group cursor-pointer text-left focus:outline-none"
          >
            <div className="w-[60px] h-[60px] rounded-full overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center p-2 group-hover:shadow-md transition-shadow">
              {renderProductVisual(prevItem, true)}
            </div>
            <div className="text-[#00C97A] group-hover:translate-x-[-3px] transition-transform duration-200">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
            </div>
          </button>
        ) : <div className="w-[100px] hidden md:block"></div>}

        {/* Center: Delivery Time & Economy Metrics */}
        <div className="flex flex-col items-center text-center">
          <span className="text-sm text-slate-400 mb-1">{currentItem.deliveryTime}</span>
          <span className="text-xl font-bold text-[#1F2428]">
            Вы экономите до <span className="text-[#00C97A]">{currentItem.savings.replace('Вы экономите до ', '')}</span>
          </span>
        </div>

        {/* Next Preview Trigger */}
        {activeItems.length > 1 ? (
          <button
            onClick={handleNext}
            className="flex items-center gap-4 group cursor-pointer text-right focus:outline-none"
          >
            <div className="text-[#00C97A] group-hover:translate-x-[3px] transition-transform duration-200">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </div>
            <div className="w-[60px] h-[60px] rounded-full overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center p-2 group-hover:shadow-md transition-shadow">
              {renderProductVisual(nextItem, true)}
            </div>
          </button>
        ) : <div className="w-[100px] hidden md:block"></div>}
      </div>

      {/* Bottom Features Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 bg-white rounded-3xl p-8 shadow-[0_10px_35px_rgba(0,0,0,0.04)] border border-slate-100/50">
        <div className="flex items-center gap-4 px-2">
          <EconomyIcon />
          <div className="flex flex-col">
            <span className="font-bold text-[#1F2428] text-base leading-tight">Экономия</span>
            <span className="text-[#1F2428]/80 text-sm">до 70%</span>
          </div>
        </div>

        <div className="flex items-center gap-4 px-2 border-t sm:border-t-0 sm:border-l border-slate-100 pt-4 sm:pt-0 sm:pl-6">
          <GenuineIcon />
          <div className="flex flex-col">
            <span className="font-bold text-[#1F2428] text-base leading-tight">Только подлинная</span>
            <span className="text-[#1F2428]/80 text-sm">продукция</span>
          </div>
        </div>

        <div className="flex items-center gap-4 px-2 border-t lg:border-t-0 lg:border-l border-slate-100 pt-4 lg:pt-0 lg:pl-6">
          <DeliveryIcon />
          <div className="flex flex-col">
            <span className="font-bold text-[#1F2428] text-base leading-tight">Оперативная</span>
            <span className="text-[#1F2428]/80 text-sm">доставка</span>
          </div>
        </div>

        <div className="flex items-center gap-4 px-2 border-t lg:border-t-0 lg:border-l border-slate-100 pt-4 lg:pt-0 lg:pl-6">
          <ShopIcon />
          <div className="flex flex-col">
            <span className="font-bold text-[#1F2428] text-base leading-tight">Огромный</span>
            <span className="text-[#1F2428]/80 text-sm">выбор товаров</span>
          </div>
        </div>
      </div>
    </section>
  )
}
