import React from 'react';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-20 bg-gray-50 text-gray-900">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="bg-gray-200 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase">PRICING</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4">
            明確でシンプルな<br />料金体系
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Starter Plan */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex flex-col">
            <div className="bg-[#ec4899] p-6 text-white text-center">
              <h3 className="text-xl font-bold">スターター</h3>
              <div className="mt-4">
                <span className="text-3xl font-bold">¥98,000</span>
                <span className="text-sm opacity-80">/月</span>
              </div>
            </div>
            <div className="p-6 flex-grow">
              <ul className="space-y-4 text-sm text-gray-600">
                <li className="flex items-center"><Check className="w-4 h-4 text-[#ec4899] mr-2" /> 基本的なAI自動化機能</li>
                <li className="flex items-center"><Check className="w-4 h-4 text-[#ec4899] mr-2" /> データ分析レポート（月次）</li>
                <li className="flex items-center"><Check className="w-4 h-4 text-[#ec4899] mr-2" /> メールサポート</li>
                <li className="flex items-center"><Check className="w-4 h-4 text-[#ec4899] mr-2" /> 最大3つのワークフロー</li>
                <li className="flex items-center"><Check className="w-4 h-4 text-[#ec4899] mr-2" /> API連携（5サービスまで）</li>
                <li className="flex items-center"><Check className="w-4 h-4 text-[#ec4899] mr-2" /> ユーザー数：最大10名</li>
              </ul>
            </div>
            <div className="p-6 pt-0">
              <button className="w-full bg-[#0b101b] text-white py-3 rounded-md font-bold text-sm hover:bg-gray-800 transition-colors">
                プラン詳細
              </button>
            </div>
          </div>

          {/* Business Plan */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-green-500 relative transform md:-translate-y-4 z-10 flex flex-col">
            <div className="absolute top-0 right-0 bg-white text-green-600 text-xs font-bold px-3 py-1 rounded-bl-lg border-b border-l border-green-500">
              おすすめ
            </div>
            <div className="bg-green-500 p-6 text-white text-center">
              <h3 className="text-xl font-bold">ビジネス</h3>
              <div className="mt-4">
                <span className="text-3xl font-bold">¥298,000</span>
                <span className="text-sm opacity-80">/月</span>
              </div>
            </div>
            <div className="p-6 flex-grow">
              <ul className="space-y-4 text-sm text-gray-600">
                <li className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" /> 高度なAI自動化機能</li>
                <li className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" /> データ分析レポート（週次）</li>
                <li className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" /> 優先サポート（電話・メール）</li>
                <li className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" /> 無制限のワークフロー</li>
                <li className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" /> API連携（無制限）</li>
                <li className="flex items-center"><Check className="w-4 h-4 text-green-500 mr-2" /> ユーザー数：最大50名</li>
              </ul>
            </div>
            <div className="p-6 pt-0">
              <button className="w-full bg-[#0b101b] text-white py-3 rounded-md font-bold text-sm hover:bg-gray-800 transition-colors">
                プラン詳細
              </button>
            </div>
          </div>

          {/* Enterprise Plan */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex flex-col">
            <div className="bg-[#1f2937] p-6 text-white text-center">
              <h3 className="text-xl font-bold">エンタープライズ</h3>
              <div className="mt-4">
                <span className="text-3xl font-bold">¥598,000</span>
                <span className="text-sm opacity-80">/月</span>
              </div>
            </div>
            <div className="p-6 flex-grow">
              <ul className="space-y-4 text-sm text-gray-600">
                <li className="flex items-center"><Check className="w-4 h-4 text-[#1f2937] mr-2" /> カスタムAIモデル構築</li>
                <li className="flex items-center"><Check className="w-4 h-4 text-[#1f2937] mr-2" /> リアルタイムデータ分析</li>
                <li className="flex items-center"><Check className="w-4 h-4 text-[#1f2937] mr-2" /> 専任サポート（24時間対応）</li>
                <li className="flex items-center"><Check className="w-4 h-4 text-[#1f2937] mr-2" /> カスタムワークフロー開発</li>
                <li className="flex items-center"><Check className="w-4 h-4 text-[#1f2937] mr-2" /> オンプレミス対応可能</li>
                <li className="flex items-center"><Check className="w-4 h-4 text-[#1f2937] mr-2" /> ユーザー数：無制限</li>
              </ul>
            </div>
            <div className="p-6 pt-0">
              <button className="w-full bg-[#0b101b] text-white py-3 rounded-md font-bold text-sm hover:bg-gray-800 transition-colors">
                プラン詳細
              </button>
            </div>
          </div>

           {/* Custom Plan */}
           <div className="bg-[#f59e0b] rounded-2xl overflow-hidden shadow-lg border border-orange-400 text-white flex flex-col">
            <div className="p-6 text-center border-b border-orange-400/30">
              <h3 className="text-xl font-bold">カスタム</h3>
              <div className="mt-4">
                <span className="text-2xl font-bold">お見積り</span>
              </div>
            </div>
            <div className="p-6 flex-grow">
              <ul className="space-y-4 text-sm">
                <li className="flex items-center"><Check className="w-4 h-4 mr-2" /> 完全カスタマイズ対応</li>
                <li className="flex items-center"><Check className="w-4 h-4 mr-2" /> 専用システム開発</li>
                <li className="flex items-center"><Check className="w-4 h-4 mr-2" /> コンサルティングサービス</li>
                <li className="flex items-center"><Check className="w-4 h-4 mr-2" /> オーダーメイドAIモデル</li>
                <li className="flex items-center"><Check className="w-4 h-4 mr-2" /> セキュリティ強化オプション</li>
                <li className="flex items-center"><Check className="w-4 h-4 mr-2" /> 導入後の継続的改善</li>
              </ul>
            </div>
            <div className="p-6 pt-0">
              <button className="w-full bg-[#0b101b] text-white py-3 rounded-md font-bold text-sm hover:bg-gray-800 transition-colors">
                プラン詳細
              </button>
            </div>
          </div>

        </div>
        
        <p className="text-center text-xs text-gray-500 mt-8">
            すべてのプランに30日間の無料トライアル期間が含まれます。<br />
            詳細な機能比較表は<a href="#" className="text-blue-500 hover:underline">お問い合わせ</a>ください。
        </p>
      </div>
    </section>
  );
};

export default Pricing;