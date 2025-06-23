import React from 'react';
import { Dumbbell, Users, Home, Wallet, Target, Smile, ListChecks, Group, HeartHandshake } from 'lucide-react';

const features = [
  { icon: <Target className="w-5 h-5 text-primary inline-block mr-2" />, label: '目的', value: '要支援～軽度の高齢者が、介護が必要な状態に進行しないようにする「一次予防」が中心' },
  { icon: <Dumbbell className="w-5 h-5 text-primary inline-block mr-2" />, label: '内容', value: '軽負荷トレーニング、ストレッチ、バランス運動、認知トレーニング、太極拳など' },
  { icon: <Users className="w-5 h-5 text-primary inline-block mr-2" />, label: '対象者', value: '要支援1・2認定者や、事業対象者（※市区町村の介護予防事業に参加する65歳以上の方）' },
  { icon: <Home className="w-5 h-5 text-primary inline-block mr-2" />, label: '提供場所', value: '通所型サービス（フィットネスクラブのような施設）や、地域の介護予防拠点' },
  { icon: <Wallet className="w-5 h-5 text-primary inline-block mr-2" />, label: '費用', value: '基本的に介護保険の「総合事業（地域支援事業）」または「予防給付」で一部負担' },
];

const programs = [
  { title: '準備運動・ストレッチ', desc: '筋肉や関節をゆるめ、転倒予防につなげます。' },
  { title: '筋力トレーニング（パワーリハ）', desc: 'マシンや自重を使った脚・体幹の運動。椅子に座ったままの軽運動も多く取り入れられます。' },
  { title: '有酸素運動・ステップ運動', desc: '心肺機能の維持と血流改善を目的にした、軽い歩行やエアロビクスなど。' },
  { title: '認知機能トレーニング', desc: '手足を使いながら、頭も同時に働かせる「コグニサイズ（認知症予防体操）」など。' },
  { title: '集団レクリエーション／体操', desc: '仲間と一緒に行うことで社会的交流も得られ、うつ・孤立予防に効果。' },
];

const comparison = [
  { item: '主な目的', fitness: '自立支援／身体能力維持', day: '日中の介護・見守り' },
  { item: '対象者', fitness: '要支援者が中心', day: '要介護者も含む' },
  { item: '内容', fitness: '運動中心・マシン利用もあり', day: '食事・入浴・レクリエーション中心' },
  { item: '雰囲気', fitness: 'フィットネスクラブに近い', day: '家庭的・安心感重視' },
];

const recommendations = [
  'これからも自分の足で歩きたい',
  '病気ではないが、最近体力が落ちてきた',
  '介護予防のために、定期的に体を動かしたい',
  '仲間と楽しく運動したい',
];

export default function PreventiveFitness() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-accent py-16 mb-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">介護予防フィットネス</h1>
        </div>
      </section>

      {/* 2カラム説明＋画像 */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl font-bold mb-4 text-primary">介護予防特化型フィットネスとは？</h2>
            <p className="text-lg text-gray-800 mb-4">高齢者が要介護状態になるのを未然に防ぐことを目的とした、運動中心の通所型サービス（デイサービス）です。</p>
            <p className="text-lg text-gray-800">医療リハビリとは異なり、病気やケガの治療後ではなく、健康寿命の延伸や日常生活能力の維持・向上を目指します。</p>
          </div>
          <div className="flex justify-center">
            <img src="/images/rehabili/reha05.png" alt="介護予防フィットネス" className="rounded-xl shadow-lg max-w-full h-auto" />
          </div>
        </div>
      </section>

      {/* 特徴と構成 */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">特徴と構成</h2>
        <div className="bg-white rounded-xl shadow p-6">
          <dl className="divide-y divide-gray-200">
            {features.map((f, i) => (
              <div key={i} className="py-3 flex items-start">
                <dt className="w-32 flex-shrink-0 font-semibold text-gray-700 flex items-center">{f.icon}{f.label}</dt>
                <dd className="ml-4 text-gray-700">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 一般的なプログラム内容 */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">一般的なプログラム内容</h2>
        <ul className="space-y-4">
          {programs.map((p, i) => (
            <li key={i} className="bg-white rounded-lg shadow p-5">
              <span className="font-semibold text-primary mr-2">{p.title}</span>
              <span className="text-gray-700">{p.desc}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 一般的なデイサービスとの違い */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">一般的なデイサービスとの違い</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-xl shadow">
            <thead>
              <tr className="bg-primary text-white">
                <th className="py-3 px-4 text-left rounded-tl-xl">項目</th>
                <th className="py-3 px-4 text-left">介護予防特化型フィットネス</th>
                <th className="py-3 px-4 text-left rounded-tr-xl">一般的なデイサービス</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row, i) => (
                <tr key={i} className="border-t border-gray-200">
                  <td className="py-3 px-4 font-semibold text-gray-700">{row.item}</td>
                  <td className="py-3 px-4 text-gray-700">{row.fitness}</td>
                  <td className="py-3 px-4 text-gray-700">{row.day}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* リハビス呉服での取り組み */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">リハビス呉服での取り組み</h2>
        <div className="bg-white rounded-xl shadow p-6">
          <p className="mb-2">大阪府池田市 室町 にある「リハビス呉服」では、通所型フィットネス施設として、介護保険対象者に向けた “介護予防” を目的とした運動指導 を提供。</p>
          <p className="mb-2">一人ひとりの状態に応じて、無理なく続けられるプログラム設計がなされており、特に「転倒予防」や「歩行維持」に重点を置いています。</p>
          <p>生活機能向上体操や太極拳など、楽しみながら続けられる内容も多く取り入れられています。</p>
        </div>
      </section>

      {/* まとめ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">まとめ：こんな方におすすめ！</h2>
        <ul className="space-y-3">
          {recommendations.map((text, i) => (
            <li key={i} className="flex items-center bg-primary/10 rounded-lg px-5 py-3 text-gray-800">
              <span className="mr-3 text-xl">✅</span> {text}
            </li>
          ))}
        </ul>
      </section>

      {/* 施設のご案内：リハビス呉服カード */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">施設のご案内</h2>
        <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-1/3 w-full h-56 md:h-auto relative">
            <img src="/images/store/rihabisu_ikeda.webp" alt="リハビス呉服" className="w-full h-full object-cover" />
            <span className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-xs font-semibold">介護予防フィットネス</span>
          </div>
          <div className="flex-1 p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">リハビス呉服</h3>
              <div className="text-gray-700 mb-2 text-sm">大阪府池田市室町７−３</div>
              <div className="text-gray-600 mb-2 text-sm">定員：15名</div>
            </div>
            <div className="mt-4">
              <a href="/facilities/gofuku" className="inline-flex items-center text-primary font-semibold hover:text-primary-hover transition-colors">
                詳細を見る
                <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
