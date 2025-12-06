import React, { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#0b101b] text-white py-4 px-6 md:px-12 fixed w-full top-0 z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo Area */}
        <div className="flex items-center space-x-2 font-bold text-xl">
          <Globe className="w-8 h-8 text-blue-400" />
          <span>AI-TECH</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <a href="#services" className="hover:text-gray-300">サービス</a>
          <a href="#cases" className="hover:text-gray-300">導入事例</a>
          <a href="#pricing" className="hover:text-gray-300">料金</a>
          <a href="#flow" className="hover:text-gray-300">導入フロー</a>
          <a href="#faq" className="hover:text-gray-300">FAQ</a>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-full font-bold transition-colors">
            お問い合わせ
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#0b101b] absolute top-16 left-0 w-full p-4 flex flex-col space-y-4 shadow-lg">
          <a href="#services" className="block hover:text-gray-300" onClick={() => setIsOpen(false)}>サービス</a>
          <a href="#cases" className="block hover:text-gray-300" onClick={() => setIsOpen(false)}>導入事例</a>
          <a href="#pricing" className="block hover:text-gray-300" onClick={() => setIsOpen(false)}>料金</a>
          <a href="#flow" className="block hover:text-gray-300" onClick={() => setIsOpen(false)}>導入フロー</a>
          <a href="#faq" className="block hover:text-gray-300" onClick={() => setIsOpen(false)}>FAQ</a>
          <button className="bg-blue-500 w-full py-2 rounded-full font-bold">お問い合わせ</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;