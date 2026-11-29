'use client'

import React, { useRef, useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  const navigation = [
    { name: 'Team', href: '/team' },
    { name: '活動予定', href: '/schedule' },
    { name: '試合予定・結果', href: '/matches' },
    { name: 'Stats', href: '/stats' },
    { name: 'SNS', href: '/sns' },
    { name: 'Gallery', href: '/gallery' },
  ]

  return (
    <header className="fixed top-0 w-full z-50 glass-effect border-b border-yellow-400/20"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isMenuOpen) {
          setIsMenuOpen(false)
          menuButton.current?.focus()
        }
      }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* ロゴ */}
          <div className="flex-shrink-0">
            <Link href="/" aria-label="GENS ICHIHARA ホーム" onClick={() => setIsMenuOpen(false)} className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-yellow-400/50 transition-all duration-300 hover:scale-105">
                <span className="text-black font-garamond font-black text-lg">G</span>
              </div>
              <div className="hidden sm:block">
                <span className="font-garamond font-bold text-xl gold-gradient">
                  GENS ICHIHARA
                </span>
                <p className="text-yellow-400/80 text-xs font-garamond">
                  FUTSAL OFFICIAL
                </p>
              </div>
            </Link>
          </div>

          {/* デスクトップナビゲーション */}
          <nav aria-label="メインナビゲーション" className="hidden md:flex items-center gap-4 lg:gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-white hover:text-yellow-400 font-inter font-medium transition-colors duration-300 relative group"
              >
                {item.name}
                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-yellow-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
              </Link>
            ))}
          </nav>


          {/* モバイルメニューボタン */}
          <div className="md:hidden">
            <button
              ref={menuButton}
              type="button"
              aria-label={isMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="flex h-11 w-11 items-center justify-center text-yellow-400 hover:text-yellow-300"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* モバイルメニュー */}
          <nav id="mobile-navigation" aria-label="モバイルナビゲーション" hidden={!isMenuOpen} className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-black/90 backdrop-blur-lg rounded-b-lg border-x border-b border-yellow-400/20">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 text-white hover:text-yellow-400 font-inter font-medium transition-colors duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </nav>
      </div>
    </header>
  )
}

export default Header
