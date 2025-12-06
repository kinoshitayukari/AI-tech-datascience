import React from 'react';
import { MousePointerClick, FileText } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 bg-[#0b101b] overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-600 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-purple-600 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Content */}
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            AIと人間の知恵で<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">自動化</span>を<br />
            次のステージへ
          </h1>
          <p className="text-gray-300 mb-8 text-lg">
            生成AIとデータサイエンスの力を組み合わせ、<br />
            業務プロセスの完全自動化を実現します
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-neon-green hover-neon-green text-black font-bold px-8 py-3 rounded-full flex items-center justify-center">
              無料相談を予約
            </button>
            <button className="border border-white text-white hover:bg-white hover:text-black font-bold px-8 py-3 rounded-full transition-colors flex items-center justify-center">
              サービス資料DL
            </button>
          </div>
        </div>

        {/* Right Content (Image Placeholder) */}
        <div className="relative">
             <img 
               src="https://picsum.photos/id/20/800/600" 
               alt="AI Network Visualization" 
               className="rounded-2xl shadow-2xl border border-gray-700 opacity-80"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-[#0b101b] to-transparent opacity-40 rounded-2xl"></div>
             
             {/* Decorative abstract elements */}
             <div className="absolute -bottom-6 -left-6 w-12 h-12 border-l-2 border-b-2 border-blue-500"></div>
             <div className="absolute -top-6 -right-6 w-12 h-12 border-r-2 border-t-2 border-neon-green"></div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-white">
        <MousePointerClick className="w-6 h-6 rotate-180" />
      </div>
    </section>
  );
};

export default Hero;