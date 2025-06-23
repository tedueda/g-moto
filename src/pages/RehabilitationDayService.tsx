import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Heart, Target, Clock } from 'lucide-react';
import RehabFacilityGrid from '../components/RehabFacilityGrid';

const RehabilitationDayService = () => {
  const differences = [
    {
      title: '一般的なデイサービス',
      features: [
        '入浴・食事・レクリエーション中心',
        '集団での活動が主体',
        '機能維持が目的',
        '介護職員が中心'
      ],
      color: 'bg-gray-100'
    },
    {
      title: 'リハビリ特化型デイサービス',
      features: [
        '個別機能訓練が中心',
        '一人ひとりに合わせたプログラム',
        '機能改善・向上が目的',
        '専門職（PT・OT・ST）が常駐'
      ],
      color: 'bg-primary'
    }
  ];

  const selfSupportCare = [
    {
      icon: Target,
      title: '個別性の重視',
      description: 'お一人おひとりの状態や目標に合わせたオーダーメイドのケアプランを作成します。'
    },
    {
      icon: Heart,
      title: '機能改善への取り組み',
      description: '現在の機能を維持するだけでなく、積極的な機能改善を目指します。'
    },
    {
      icon: Clock,
      title: '根拠に基づいたケア',
      description: '科学的根拠に基づいた介護手法で、効果的なサポートを提供します。'
    },
    {
      icon: CheckCircle,
      title: '自立への意欲向上',
      description: 'ご利用者様の「できる」を増やし、自立への意欲を高めます。'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-accent py-16">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">リハビリ特化型デイサービス</h1>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              専門職による個別機能訓練で<br />
              「昨日より今日、今日より明日」の向上を目指します
            </p>
          </div>
        </div>
      </section>

      {/* What is Rehabilitation Day Service */}
      <section className="py-16" data-component-name="RehabilitationDayService">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">リハビリ特化型デイサービスとは？</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-16">
            {/* 左カラム: 画像 */}
            <div className="flex justify-center">
              <img
                src="/images/rehabili/reha14.png"
                alt="リハビリ特化型デイサービス"
                className="w-full h-auto object-cover rounded-lg shadow-lg"
                data-component-name="RehabilitationDayService"
              />
            </div>
            
            {/* 右カラム: テキスト */}
            <div data-component-name="RehabilitationDayService">
              <p className="text-lg text-gray-700 leading-relaxed mb-6" data-component-name="RehabilitationDayService">
                リハビリ型デイサービスとは、シニアフィットネスの要素を取り入れリハビリに特化した新しいスタイルの通所介護（デイサービス）です。
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6" data-component-name="RehabilitationDayService">
                要支援１から要介護５の方が、介護保険を使って運動機能の回復を目指してリハビリ専門の機器とプログラムを利用し、リハビリ運動を実施しています。
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-6" data-component-name="RehabilitationDayService">
                従来のデイサービスとは異なり、機能の維持だけでなく、積極的な機能改善・向上を目指し、 ご利用者様の「できること」を増やすことに重点を置いています。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* リハプライドの特徴 */}
      <section className="py-16 bg-accent">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">リハプライドの特徴</h2>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-soft">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              {/* 左カラム: 特徴リスト */}
              <div className="bg-primary rounded-lg p-6 md:pt-8 md:pb-4">
                <ul className="space-y-3 mb-0">
                  <li className="flex items-center mb-0">
                    <CheckCircle className="w-6 h-6 text-white mr-3" />
                    <span className="text-white text-xl font-semibold">専用マシンによる負荷が少ないリハビリ</span>
                  </li>
                  <li className="flex items-center mb-0">
                    <CheckCircle className="w-6 h-6 text-white mr-3" />
                    <span className="text-white text-xl font-semibold">学会で効果検証済みの支援プログラム</span>
                  </li>
                  <li className="flex items-center mb-0">
                    <CheckCircle className="w-6 h-6 text-white mr-3" />
                    <span className="text-white text-xl font-semibold">水分・栄養・運動・排便の「4つの基本ケア」</span>
                  </li>
                  <li className="flex items-center mb-0">
                    <CheckCircle className="w-6 h-6 text-white mr-3" />
                    <span className="text-white text-xl font-semibold">午前・午後二部制で楽しく参加できる運営体制</span>
                  </li>
                </ul>
              </div>
              {/* 右カラム: 画像 */}
              <div className="flex justify-center">
                <img
                  src="/images/slider/kv_004.png"
                  alt="リハビス呉服"
                  className="w-full h-full object-cover max-w-full h-auto rounded-lg shadow"
                  data-component-name="RehabilitationDayService"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Differences */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">他のデイサービスとの違い</h2>
            <p className="text-lg text-gray-600">
              従来のデイサービスとリハビリ特化型デイサービスの違いをご紹介します
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {differences.map((service, index) => (
              <div key={index} className={`${service.color === 'bg-primary' ? 'bg-primary text-white' : 'bg-white'} rounded-xl p-8 shadow-soft`}>
                <h3 className={`text-xl font-bold mb-6 ${service.color === 'bg-primary' ? 'text-white' : 'text-gray-900'}`}>
                  {service.title}
                </h3>
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <div className={`w-2 h-2 rounded-full mt-2 mr-3 ${service.color === 'bg-primary' ? 'bg-white' : 'bg-gray-400'}`}></div>
                      <span className={service.color === 'bg-primary' ? 'text-white' : 'text-gray-700'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white rounded-xl p-8 shadow-soft">
            <h3 className="text-xl font-bold text-gray-900 mb-4">リハプライドが選ばれる理由</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">専門性の高さ</h4>
                <p className="text-sm text-gray-600">国家資格を持つ専門職が個別にサポート</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">個別対応</h4>
                <p className="text-sm text-gray-600">一人ひとりの状態に合わせたプログラム</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">継続的支援</h4>
                <p className="text-sm text-gray-600">定期的な評価と計画の見直し</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    {/* Self-Support Care */}
    <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* --- ここに「リハプライドが選ばれる理由」セクションがある --- */}

          {/* ↓↓↓ ここから移動した2つのセクション ↓↓↓ */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">自立支援介護とは</h2>
            <p className="text-lg text-gray-600">
              リハプライドが実践する自立支援介護の考え方をご紹介します。
            </p>
          </div>

          <div className="mb-12">
            <div className="bg-gradient-to-r from-primary to-accent text-white p-8 rounded-xl mb-8">
              <h3 className="text-2xl font-bold mb-4">自立支援介護の理念</h3>
              <p className="text-lg leading-relaxed">
                自立支援介護とは、ご利用者様の残存機能を最大限に活用し、
                「できること」を増やすことで、その人らしい生活の実現を目指す介護の考え方です。
                単に介護を受けるのではなく、ご自身の力で生活できる部分を増やしていくことを重視しています。
              </p>
            </div>
          </div>
      {/* パワーリハビリ・みんなの体操/座位の太極拳セクション */}
      <section className="py-8">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* ①パワーリハビリテーション */}
          <div className="bg-orange-50 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center shadow-md">
            <div className="md:w-2/3 w-full md:pr-8">
              <h3 className="text-xl md:text-2xl font-bold text-orange-500 mb-2">
                <span className="mr-2">①</span>パワーリハビリテーション
              </h3>
              <p className="text-gray-800 text-base md:text-lg leading-relaxed">
                ドイツ生まれのメディカル・トレーニングマシン（ドイツ医療機関に適合）6台を使用して、「座る・立つ・歩く」といった生活基本動作に必要な筋肉へ刺激を与えます。<br />
                マシンを使用＝筋トレ運動で思い浮かべるかもしれませんが、決して筋肉を鍛えるものではありません。正しいポジショニングで、軽い負荷（重り）をかけ、繰り返しの動作を行うことにより、動かなくなった筋肉（不活動筋）を、再び活動が一戻すことを目的としています。これにより、老化（廃用症候群など）を改善・予防することができるのです。<br />
                ご利用者さまの状態に合わせて「痛くない、疲れない、楽しい」リハビリを行うことができます。
              </p>
            </div>
            <div className="md:w-1/3 w-full flex justify-center mt-4 md:mt-0">
              <img src="/images/service/service01.jpg" alt="パワーリハビリテーションの様子" className="rounded-xl object-cover max-w-full h-auto shadow" />
            </div>
          </div>
          {/* ②座ってできる体操・座位の太極拳 */}
          <div className="bg-orange-50 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center shadow-md">
            <div className="md:w-2/3 w-full md:pr-8">
              <h3 className="text-xl md:text-2xl font-bold text-orange-500 mb-2">
                <span className="mr-2">②</span>座ってできる『みんなの体操』と『座位の太極拳』
              </h3>
              <p className="text-gray-800 text-base md:text-lg leading-relaxed">
                準備体操として「みんなの体操」、整理運動として「座位の太極拳」を行います。両方とも、立位が難しい方でも、イスに座ったまま（座位で）体を動かすことができます。<br />
                準備運動の「みんなの体操」は、全身の筋肉をほぐし、体を温めることを目的としています。<br />
                整理運動として行う「座位の太極拳」は、運動（パワーリハビリテーション）後の呼吸や血液循環などを常態に戻し、筋肉の疲労を残さないために行います。<br />
                共に身体の力を抜き、リラックスして楽に行うことで、複数の筋肉を運動して動かすことができ、廃用症候群などの改善・予防にもつながります。
              </p>
            </div>
            <div className="md:w-1/3 w-full flex justify-center mt-4 md:mt-0">
              <img src="/images/service/service04.png" alt="座位の太極拳の様子" className="rounded-xl object-cover max-w-full h-auto shadow" />
            </div>
          </div>
        </div>
      </section>

  

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {selfSupportCare.map((item, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-soft hover:shadow-soft-lg transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-700">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white rounded-xl p-8 shadow-soft">
            <h3 className="text-xl font-bold text-gray-900 mb-6">自立支援介護の効果</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">85%</div>
                <p className="text-gray-700">機能改善を実感された方の割合</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">92%</div>
                <p className="text-gray-700">サービス満足度</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">78%</div>
                <p className="text-gray-700">日常生活動作の向上を実感</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* リハビリプログラムへの案内ボタン */}
      <div className="w-full flex justify-center my-12">
        <Link
          to="/rehab-programs"
          className="inline-flex items-center bg-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-dark transition-colors shadow-lg text-lg"
        >
          リハビリプログラムについて
          <ArrowRight className="ml-2 w-5 h-5" />
        </Link>
      </div>

      {/* Facilities Section */}
      <section className="py-16">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">リハビリ特化型デイサービス施設</h2>
            <p className="text-lg text-gray-600">
              大阪エリア3拠点でリハビリ特化型デイサービスを提供しています
            </p>
          </div>
          <RehabFacilityGrid />
          <div className="text-center mt-8">
            <Link
              to="/facilities"
              className="inline-flex items-center text-primary font-semibold hover:text-primary-hover transition-colors"
            >
              すべての施設を見る
              <ArrowRight className="ml-1 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            まずは施設見学からはじめませんか？
          </h2>
          <p className="text-xl text-white mb-8 opacity-90">
            実際のリハビリプログラムをご覧いただき、<br />
            ご利用者様に最適なサービスをご提案いたします
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
            >
              施設見学を予約する
            </Link>
            <a
              href="tel:06-1234-5678"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors"
            >
              電話で相談: 06-1234-5678
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RehabilitationDayService;