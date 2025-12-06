import React from 'react';
import { Linkedin, Twitter, Facebook, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Left: Contact Info */}
        <div>
          <h2 className="text-5xl font-extrabold mb-8 tracking-tight">CONTACT<br />US</h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            お気軽にお問い合わせください。<br />
            専門スタッフが最適なソリューションをご提案します。<br />
            まずは無料相談から始めましょう。
          </p>

          <div className="flex space-x-4 mb-16">
            <a href="#" className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-gray-400">
            <div>
              <h4 className="text-white font-bold mb-2">ADDRESS</h4>
              <p>東京都渋谷区渋谷2-21-1<br />渋谷ヒカリエ 15F</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-2">PHONE</h4>
              <p className="text-white text-lg font-bold">03-1234-5678</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-2">EMAIL</h4>
              <p>contact@ai-automation.jp</p>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <div>
          <form className="space-y-4">
            <div>
              <input type="text" placeholder="会社名" className="w-full bg-white text-gray-900 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div>
              <input type="text" placeholder="お名前" className="w-full bg-white text-gray-900 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div>
              <input type="email" placeholder="メールアドレス" className="w-full bg-white text-gray-900 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div>
              <input type="tel" placeholder="電話番号" className="w-full bg-white text-gray-900 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <div>
              <textarea placeholder="お問い合わせ内容" rows={4} className="w-full bg-white text-gray-900 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"></textarea>
            </div>
            <button type="submit" className="w-full bg-neon-green hover-neon-green text-black font-bold py-4 rounded-md transition-colors mt-2">
              送信する
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-20 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
        <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <span className="bg-white text-black px-2 py-1 rounded font-bold">Designed by</span>
            <span>Readdy</span>
        </div>
        <div className="flex flex-col md:flex-row md:space-x-8 space-y-2 md:space-y-0 text-center md:text-right">
            <a href="#" className="hover:text-white">プライバシーポリシー</a>
            <a href="#" className="hover:text-white">利用規約</a>
            <a href="#" className="hover:text-white">特定商取引法</a>
            <span>Powered by Readdy</span>
            <span>© 2025 AI Automation Solutions. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;