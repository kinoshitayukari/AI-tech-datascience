import React from 'react';
import { Building2, ShoppingCart, Landmark, Truck, Stethoscope, Home } from 'lucide-react';

interface CaseStudy {
  industry: string;
  icon: React.ReactNode;
  company: string;
  result: string;
  resultDetail: string;
  description: string;
  testimonial: string;
  color: string;
}

const CaseStudies: React.FC = () => {
  const cases: CaseStudy[] = [
    {
      industry: "製造業",
      icon: <Building2 className="w-5 h-5 text-gray-700" />,
      company: "大手製造業A社",
      result: "業務時間70%削減",
      resultDetail: "",
      description: "生産ラインのデータ分析と予測モデルにより、不良品発生率を大幅に削減。AIによる自動レポート生成で、管理業務の効率化も実現しました。",
      testimonial: "導入後、品質管理チームの残業時間がほぼゼロになりました。データに基づく意思決定ができるようになり、経営層からも高い評価を得ています。",
      color: "bg-emerald-100"
    },
    {
      industry: "小売業",
      icon: <ShoppingCart className="w-5 h-5 text-gray-700" />,
      company: "小売チェーンB社",
      result: "売上予測精度95%",
      resultDetail: "",
      description: "過去の販売データと外部要因を組み合わせた高精度な需要予測システムを構築。在庫最適化により、廃棄ロスを大幅に削減しました。",
      testimonial: "季節変動や天候の影響まで考慮した予測により、適切な仕入れが可能になりました。利益率が15%向上しています。",
      color: "bg-blue-100"
    },
    {
      industry: "金融業",
      icon: <Landmark className="w-5 h-5 text-gray-700" />,
      company: "金融機関C社",
      result: "審査時間80%短縮",
      resultDetail: "",
      description: "AIによる与信審査の自動化と、リスク評価モデルの構築により、審査プロセスを大幅に効率化。顧客満足度の向上にも貢献しました。",
      testimonial: "従来は数日かかっていた審査が数時間で完了するようになり、顧客からの評価が劇的に向上しました。",
      color: "bg-yellow-100"
    },
    {
      industry: "物流業",
      icon: <Truck className="w-5 h-5 text-gray-700" />,
      company: "物流企業D社",
      result: "配送コスト35%削減",
      resultDetail: "",
      description: "AIによる最適ルート計算と、需要予測に基づく配車計画により、配送効率を大幅に改善。燃料費削減にも成功しました。",
      testimonial: "リアルタイムでの配送最適化により、ドライバーの負担も軽減されました。環境負荷の削減にも貢献しています。",
      color: "bg-orange-100"
    },
    {
      industry: "医療業",
      icon: <Stethoscope className="w-5 h-5 text-gray-700" />,
      company: "医療法人E社",
      result: "診断支援精度92%",
      resultDetail: "",
      description: "医療画像の自動解析システムと、患者データの統合分析により、診断の精度と速度を向上。医師の業務負担を軽減しました。",
      testimonial: "見落としのリスクが減り、より多くの患者さんに質の高い医療を提供できるようになりました。",
      color: "bg-green-100"
    },
    {
      industry: "不動産業",
      icon: <Home className="w-5 h-5 text-gray-700" />,
      company: "不動産企業F社",
      result: "成約率45%向上",
      resultDetail: "",
      description: "顧客の嗜好分析と物件マッチングの自動化により、成約率を大幅に向上。AIチャットボットによる24時間対応も実現しました。",
      testimonial: "顧客一人ひとりに最適な物件を提案できるようになり、顧客満足度が飛躍的に向上しました。",
      color: "bg-cyan-100"
    }
  ];

  return (
    <section id="cases" className="py-20 bg-[#0b101b]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-12">
          <span className="text-blue-400 font-bold tracking-wider text-sm uppercase">CASE STUDIES</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
            導入企業の<br />
            成功ストーリー
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cases.map((item, index) => (
            <div key={index} className="bg-gray-100 rounded-xl p-6 flex flex-col h-full hover:shadow-xl transition-shadow">
              <div className="flex items-center space-x-3 mb-4">
                <div className={`p-2 rounded-full ${item.color}`}>
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-500 uppercase">{item.industry}</h4>
                  <h3 className="font-bold text-gray-900">{item.company}</h3>
                </div>
              </div>
              
              <div className="mb-4">
                <p className="text-2xl md:text-3xl font-extrabold text-blue-600 leading-tight">
                  {item.result}
                </p>
              </div>

              <p className="text-sm text-gray-600 mb-6 flex-grow">
                {item.description}
              </p>

              <div className="bg-white p-4 rounded-lg border border-gray-200 italic text-sm text-gray-700 relative">
                <span className="absolute -top-2 left-4 text-4xl text-gray-200 font-serif">"</span>
                {item.testimonial}
                <span className="absolute -bottom-4 right-4 text-4xl text-gray-200 font-serif">"</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;