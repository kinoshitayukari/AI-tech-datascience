import React from 'react';
import { Bot, LineChart, Layers, ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Bot className="w-8 h-8 text-cyan-400" />,
      title: "生成AI自動化",
      description: "ChatGPT、Claude等の最新LLMを活用し、文書作成、データ処理、カスタマーサポートなどの業務を完全自動化。人間の創造性を必要とする業務に集中できる環境を構築します。",
      link: "#"
    },
    {
      icon: <LineChart className="w-8 h-8 text-neon-green" />,
      title: "データサイエンス分析",
      description: "高度な予測モデル構築とデータ可視化により、ビジネスの意思決定を支援。膨大なデータから価値ある洞察を抽出し、競争優位性を確立します。",
      link: "#"
    },
    {
      icon: <Layers className="w-8 h-8 text-purple-400" />,
      title: "統合プラットフォーム",
      description: "既存システムとシームレスに連携する統合プラットフォームを提供。API連携により、複数のツールやサービスを一元管理し、業務効率を最大化します。",
      link: "#"
    }
  ];

  return (
    <section id="services" className="py-20 bg-[#111827]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-blue-400 font-bold tracking-wider text-sm uppercase bg-blue-900/30 px-3 py-1 rounded-full">SERVICES</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-4">
            3つの柱で実現する<br />
            完全自動化ソリューション
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-[#1f2937] p-8 rounded-xl border border-gray-700 hover:border-gray-500 transition-all hover:transform hover:-translate-y-1 group">
              <div className="mb-6 p-4 bg-gray-800 rounded-lg w-fit">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-gray-400 mb-6 leading-relaxed text-sm">
                {service.description}
              </p>
              <a href={service.link} className="inline-flex items-center text-blue-400 hover:text-blue-300 font-medium text-sm group-hover:underline">
                詳しく見る <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;