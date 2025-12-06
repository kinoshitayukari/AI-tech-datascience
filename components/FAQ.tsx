import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-100 last:border-0">
      <button 
        className="w-full py-6 flex justify-between items-center text-left focus:outline-none group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors">{question}</span>
        <span className="text-blue-500 ml-4 flex-shrink-0">
          {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </span>
      </button>
      <div 
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 opacity-100 mb-6' : 'max-h-0 opacity-0'}`}
      >
        <p className="text-gray-600 text-sm leading-relaxed pr-8">
          {answer}
        </p>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "導入にはどのくらいの期間がかかりますか？",
      answer: "標準的なプランの場合、ヒアリングから導入完了まで約2週間〜1ヶ月程度です。カスタマイズが必要な場合は、要件に応じて期間が異なりますが、最短での導入を目指します。"
    },
    {
      question: "既存のシステムとの連携は可能ですか？",
      answer: "はい、可能です。主要なCRM、ERP、チャットツールなど、多くのSaaSやオンプレミスシステムとのAPI連携実績がございます。詳細はお問い合わせください。"
    },
    {
      question: "セキュリティ対策はどうなっていますか？",
      answer: "エンタープライズレベルのセキュリティ基準に準拠しています。データの暗号化、アクセス制御、定期的なセキュリティ監査を実施し、お客様のデータを安全に保護します。"
    },
    {
      question: "サポート体制について教えてください",
      answer: "プランに応じて、メール、チャット、電話でのサポートを提供しています。エンタープライズプランでは、専任のカスタマーサクセスマネージャーが担当します。"
    },
    {
      question: "無料トライアルはありますか？",
      answer: "はい、すべてのプランで30日間の無料トライアルをご利用いただけます。機能制限なく、実際の環境で効果をお試しいただけます。"
    },
    {
      question: "契約期間の縛りはありますか？",
      answer: "基本契約期間は6ヶ月からとなりますが、トライアル期間中の解約は無料です。長期契約による割引プランもご用意しております。"
    }
  ];

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        {/* Left: Image/Illustration */}
        <div className="relative">
          <div className="bg-blue-50 rounded-3xl p-8 relative overflow-hidden">
             <div className="absolute top-4 left-4 text-cyan-200 text-xs font-bold px-2 py-1 rounded border border-cyan-200">FAQ</div>
             <img 
               src="https://picsum.photos/id/60/600/600" 
               alt="FAQ Illustration" 
               className="w-full h-auto rounded-xl shadow-sm mix-blend-multiply opacity-90"
             />
          </div>
          <div className="mt-8 text-center">
             <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                よくある<br />ご質問に<br />お答えします
             </h2>
             <p className="text-gray-500 mb-6 text-sm">
                導入前の疑問を解消します。<br />
                その他のご質問はお気軽にお問い合わせください。
             </p>
             <button className="bg-[#0b101b] text-white px-8 py-3 rounded-md text-sm font-bold hover:bg-gray-800">
                その他のFAQを見る
             </button>
          </div>
        </div>

        {/* Right: Accordion */}
        <div className="bg-white">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQ;