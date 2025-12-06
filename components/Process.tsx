import React from 'react';
import { MessageSquare, Lightbulb, Code2, Rocket, ArrowRight } from 'lucide-react';

const Process: React.FC = () => {
  const steps = [
    {
      id: "01",
      icon: <MessageSquare className="w-8 h-8 text-white" />,
      title: "ヒアリング",
      desc: "現状の課題と目標を\n詳しくお伺いします"
    },
    {
      id: "02",
      icon: <Lightbulb className="w-8 h-8 text-white" />,
      title: "提案・設計",
      desc: "最適なソリューションを\nご提案いたします"
    },
    {
      id: "03",
      icon: <Code2 className="w-8 h-8 text-white" />,
      title: "開発・導入",
      desc: "システム構築と\n段階的な導入を実施"
    },
    {
      id: "04",
      icon: <Rocket className="w-8 h-8 text-white" />,
      title: "運用・改善",
      desc: "継続的なサポートと\n機能改善を提供"
    }
  ];

  return (
    <section id="flow" className="py-24 bg-[#0b101b]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            導入までの4ステップ
          </h2>
          <p className="text-gray-400">最短2週間でスタート可能</p>
        </div>

        {/* Steps Container */}
        <div className="flex flex-col md:flex-row justify-between items-center relative mb-24 space-y-12 md:space-y-0">
          
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center relative z-10 w-full md:w-1/4">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-lg border-4 
                ${index === 0 ? 'bg-green-500 border-green-300' : 
                  index === 1 ? 'bg-lime-500 border-lime-300' : 
                  index === 2 ? 'bg-emerald-500 border-emerald-300' : 
                  'bg-teal-500 border-teal-300'}`}>
                {step.icon}
              </div>
              <span className="text-xl font-bold text-white mb-2">{step.id}</span>
              <h3 className="text-lg font-bold text-white mb-3">{step.title}</h3>
              <p className="text-sm text-gray-400 text-center whitespace-pre-line leading-relaxed">
                {step.desc}
              </p>
              
              {/* Arrow (Show only between items, hide on mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 -right-[20%] text-blue-400">
                  <ArrowRight className="w-8 h-8" />
                </div>
              )}
            </div>
          ))}
          
        </div>

        <div className="text-center mb-24">
            <button className="bg-neon-green hover-neon-green text-black font-bold px-10 py-4 rounded-full inline-flex items-center text-lg transition-transform hover:scale-105">
                無料コンサルティングを予約 <ArrowRight className="ml-2 w-5 h-5" />
            </button>
        </div>

        {/* Partners / Logos */}
        <div className="border-t border-gray-800 pt-16">
            <p className="text-center text-xs text-gray-500 mb-8">導入実績企業・連携パートナー</p>
            <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                {/* Simulated Logo Placeholders using Text/Icons for simplicity */}
                <div className="text-white text-2xl font-bold flex items-center"><span className="mr-2 text-3xl">❖</span> OpenAI</div>
                <div className="text-white text-2xl font-bold flex items-center"><span className="mr-2 text-3xl">G</span> Google</div>
                <div className="text-white text-2xl font-bold flex items-center"><span className="mr-2 text-3xl">⊞</span> Microsoft</div>
                <div className="text-white text-2xl font-bold flex items-center"><span className="mr-2 text-3xl">a</span> amazon</div>
                <div className="text-white text-2xl font-bold flex items-center"><span className="mr-2 text-3xl">☁</span> Salesforce</div>
                <div className="text-white text-2xl font-bold flex items-center"><span className="mr-2 text-3xl">#</span> Slack</div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Process;