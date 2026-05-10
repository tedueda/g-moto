import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Users, Clock, Phone } from 'lucide-react';
import FacilitySlider from "../components/FacilitySlider";

// 画像のインポート
import miyakojima from '/images/store/miyakojima3.jpg';
import hirakata from '/images/store/hirakata.jpg';
import tondabayashi from '/images/store/tondabayashi.jpg';
import rihabisuIkeda from '/images/store/rihabisu_ikeda.webp';
import keaplanCenter from '/images/store/keaplan_center.jpg';

const Facilities = () => {
  const facilities = [
    {
      slug: 'miyakojima',
      name: 'リハプライド GMOTO都島本通り',
      type: 'リハビリ特化型デイサービス',
      address: '大阪市都島区都島本通5-15-16',
      phone: '06-6922-6030',
      capacity: '午前15名・午後15名',
      hours: `【午前】 9：00～12：15\n【午後】13：30～16：45\n月から金\n12/30～1/3を除く`,
      image: miyakojima,
      features: [
  '座ってできるリハビリ専用マシンを使い、車椅子の方も安心して運動可能。見学時にマシン体験ができ、効果の違いを実感できます。見学・送迎無料、スタッフ一同が笑顔でサポートします。'
]
    },
    {
      slug: 'hirakata',
      name: 'リハプライド 枚方',
      type: 'リハビリ特化型デイサービス',
      address: '大阪府枚方市田口3丁目4番1号',
      phone: '072-805-5888',
      capacity: '午前18名・午後18名',
      hours: `営業時間\n毎週：月曜日～金曜日　土曜は午前のみ営業\n1単位目：午前：　９：００ ～ １２：１５\n2単位目：午後：１３：３０ ～ １６：４５`,
      image: hirakata,
      features: ['作業療法士常駐', '集団リハビリ', '入浴サービス']
    },
    {
      slug: 'tondabayashi',
      name: 'リハプライド 富田林',
      type: 'リハビリ特化型デイサービス',
      address: '大阪府富田林市宮町2-9-49',
      phone: '0721-23-8822',
      capacity: '午前18名・午後18名',
      hours: `営業時間\n月曜日～土曜日（祝日含む）\n12/31～1/3を除く\n\n【半日型】\n9：00～12：15　　\n13：30～16：45\n\n【1日型】\n9：30～16：45`,
      image: tondabayashi,
      features: [
  '座ってできるリハビリ専用マシンを用意し、車椅子の方も安心して運動可能。見学・送迎無料で、スタッフが笑顔でサポートします。'
]
    },
    {
      slug: 'kureha',
      name: 'リハビス呉服',
      type: '介護予防フィットネス',
      address: '大阪府池田市室町７−３',
      phone: '072-752-8133',
      capacity: '定員15名',
      hours: '平日：09時00分〜17時00分\n土曜：09時00分〜17時00分\n日曜：定休日\n定休日他：12/29〜1/3',
      image: rihabisuIkeda,
      features: ['歩行練習やマシントレーニング、国家資格者による施術も受けられます']
    },
    {
      slug: 'ikeda',
      name: 'じもとケアプランセンター池田',
      type: 'ケアプランセンター',
      address: '大阪府池田市室町7-3 リハビス呉服2階',
      phone: '072-752-8133',
      capacity: 'ケアマネ数：常勤1名',
      hours: `営業日：月～金\n営業時間：9:00～17:00 \n定休日：土日祝、お盆、年末年始`,
      image: keaplanCenter,
      features: [
  '利用者の心身状態や環境に合わせたケアプランを作成し、多様な事業者との連携を図ります。'
]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-accent py-16">
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">施設案内</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              大阪エリア5拠点で<br />
              多様なサービスを提供しています
            </p>
          </div>
        </div>
      </section>

      {/* 施設一覧グリッド */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility) => (
              <div key={facility.slug} className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col">
                {/* 画像とタイプタグ */}
                <div className="relative">
                  <img src={facility.image} alt={facility.name} className="w-full h-56 object-cover" />
                  <span className="absolute top-3 left-3 bg-primary text-white text-xs font-bold px-3 py-1 rounded">
                    {facility.type}
                  </span>
                </div>
                {/* コンテンツ */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-bold text-lg mb-3">{facility.name}</h3>
                  <div className="space-y-2 text-sm text-gray-700 mb-4">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{facility.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>{facility.phone}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Users className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{facility.capacity}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span className="whitespace-pre-line">{facility.hours}</span>
                    </div>
                  </div>
                  {/* 特徴 */}
                  <div className="mb-4 flex-grow">
                    <p className="font-bold text-sm mb-2">特徴</p>
                    <div className="bg-orange-50 rounded p-3 text-xs text-gray-700">
                      {facility.features.map((feature, idx) => (
                        <div key={idx}>{feature}</div>
                      ))}
                    </div>
                  </div>
                  {/* ボタン */}
                  <div className="flex gap-2 mt-auto">
                    {facility.slug === 'ikeda' ? (
                      <span className="flex-1 bg-gray-200 text-gray-500 text-center py-2 px-4 rounded text-sm font-semibold cursor-not-allowed">
                        詳細を見る
                      </span>
                    ) : (
                      <Link
                        to={`/facilities/${facility.slug}`}
                        className="flex-1 bg-primary text-white text-center py-2 px-4 rounded text-sm font-semibold hover:bg-opacity-90 transition"
                      >
                        詳細を見る
                      </Link>
                    )}
                    <a
                      href={`tel:${facility.phone}`}
                      className="flex-1 bg-white border-2 border-primary text-primary text-center py-2 px-4 rounded text-sm font-semibold hover:bg-orange-50 transition"
                    >
                      電話する
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* サービス提供地域 */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">サービス提供地域</h2>
            <p className="text-gray-600">以下の地域にお住まいの方にサービスを提供しています</p>
          </div>
          <div className="bg-white border rounded-xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-bold text-primary mb-3">大阪市内</h3>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>・都島区</li>
                  <li>・北区</li>
                  <li>・福島区</li>
                  <li>・中央区</li>
                  <li>・東淀川区</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-primary mb-3">北河内地域</h3>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>・枚方市</li>
                  <li>・寝屋川市</li>
                  <li>・交野市</li>
                  <li>・四条畷市</li>
                  <li>・大東市</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-primary mb-3">南河内地域</h3>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>・富田林市</li>
                  <li>・河内長野市</li>
                  <li>・松原市</li>
                  <li>・羽曳野市</li>
                  <li>・藤井寺市</li>
                </ul>
              </div>
            </div>
            <div className="mt-6 bg-orange-50 rounded p-4 text-center text-sm text-primary">
              その他の地域についても対応可能な場合がございます。お気軽にお問い合わせください。
            </div>
          </div>
        </div>
      </section>

      {/* リハビリプログラム・設備紹介セクション */}
      <section className="py-16 bg-[#FAF8F6]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-md p-8 flex flex-col gap-8" data-component-name="Facilities">
            {/* タイトル */}
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">リハビリステーションには３つのステージがあります</h2>

            {/* 1段目：2カラム（テキスト＋画像） */}
            <div className="w-full flex flex-col md:flex-row gap-8 items-stretch">
              <div className="flex-1 min-w-0 text-gray-800 text-base md:text-lg whitespace-pre-line flex items-center">
                <div>
                  医療保険で治療を行う、
                  <ul className="list-disc ml-5 my-2">
                    <li>第1ステージ「急性期（21日間）」</li>
                    <li>第2ステージ「回復期（最大180日間）」</li>
                  </ul>
                  あまり医療保険が使えない
                  <ul className="list-disc ml-5 my-2">
                    <li>第3ステージの「維持期・慢性期」です。</li>
                  </ul>
                  <br />
                  日本は、第3ステージである「維持期・慢性期」のリハビリ環境があまり整備されていません。<br />
                  そのため、せっかく回復期のリハビリで回復してきた運動機能を維持できることが困難であることから、寝たきり大国になってしまっています。
                  <span className="block mt-1 text-sm text-gray-600">（日本の寝たきり率はアメリカの8倍、スウェーデンの10倍と言われています）</span>
                </div>
              </div>
              <div className="flex-shrink-0 w-full md:w-1/2 flex justify-center items-center">
                <img src="/images/facilities/rehab10.png" alt="リハビリのイメージ" className="rounded-lg shadow-md object-cover w-full h-48 md:h-60" />
              </div>
            </div>

            {/* 2段目：1カラム（テキスト） */}
            <div className="w-full">
              <p className="text-gray-800 text-base md:text-lg mb-4">
                リハプライドは、デイサービスという、どなたでも使いやすい介護保険サービスの枠組みの中で、「維持期・慢性期」の生涯リハビリが必要な方々に、【街角のリハビリステーション】を 普及させたい、という思いでパワーリハビリテーションのプログラムを導入し、パワーリハビリテーションの公認のメディカルマシンが 6台導入されています。
              </p>
              <p className="text-gray-800 text-base md:text-lg">
                日本中の医師の方々が、維持期・慢性期のリハビリテーションの革命である「パワーリハビリテーション」を 使って、改善された症例の数々のデータを学会論文として毎年発表している、唯一無二の リハビリプログラムと言えます。
              </p>
            </div>

            {/* 3段目：2カラム（テキスト＋画像） */}
            <div className="w-full flex flex-col md:flex-row gap-8 items-stretch">
              <div className="flex-1 min-w-0 text-gray-800 text-base md:text-lg whitespace-pre-line flex items-center">
                <div>
                  パワーリハビリテーションは正しく使用することで、リハビリの専門職でも成果の出しづらい「維持期・慢性期」の利用者様に老化に対するリハビリの成果をご提供することが可能になります。
                  <br /><br />
                  すでに多くの方々からリハビリの成果に関する喜びの声をいただいています。
                  そのような声をお聞きする度に、パワーリハビリテーションをご提供してよかった、と誇りに思います。
                  <br /><br />
                  私どもでは、維持期・慢性期のリハビリを必要とされている方に、パワーリハビリテーションをご利用いただくことで QOL（クオリティーオブライフ）を改善していただき、運動機能回復を通じて以前のような自立した生活 の獲得と楽しい前向きな気持ちを取り戻していただき充実した人生の後半期をお過ごしいただきたいと 願っています。
                </div>
              </div>
              <div className="flex-shrink-0 w-full md:w-1/2 flex justify-center items-center">
                <img src="/images/facilities/rehab11.png" alt="リハビリのイメージ2" className="rounded-lg shadow-md object-cover w-full h-48 md:h-60" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* パワーリハビリテーション機器セクション */}
      <section className="py-16 bg-[#FAF8F6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* セクションタイトル */}
          <h2 className="text-xl md:text-2xl font-bold text-primary mb-4">パワーリハビリテーション機器</h2>
          {/* サブ説明文 */}
          <p className="mb-4 text-gray-700 text-sm">
            リハプライドは多くの病院に導入されているパワーリハビリ機器を採用しています。
          </p>
          {/* TUV認証説明ボックス */}
          <div className="bg-white border rounded-lg p-4 flex items-center gap-4 mb-6">
            <img src="/images/facilities/TUV.png" alt="TUV認証マーク" className="w-14 h-14 object-contain" />
            <span className="text-xs text-gray-600">
              日本で唯一リハビリ＆医療先進国ドイツの厳格な認証《TUV/ZAT》を取得している世界で有数のメディカルトレーニングマシンを採用しております。
            </span>
          </div>
          {/* 6機種のグリッド */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* 1 */}
            <div className="flex flex-col items-center text-center bg-white rounded-lg p-4 shadow-sm">
              <img src="/images/facilities/machine_01.png" alt="ホリゾンレッグプレス" className="w-40 h-40 object-contain mb-2" />
              <div className="font-bold text-primary text-sm mb-1">ホリゾンレッグプレス</div>
              <div className="text-xs text-gray-600">起立・着席動作の改善、足・膝・股関節周囲の安定性向上</div>
            </div>
            {/* 2 */}
            <div className="flex flex-col items-center text-center bg-white rounded-lg p-4 shadow-sm">
              <img src="/images/facilities/machine_02.png" alt="トーソフレクション" className="w-40 h-40 object-contain mb-2" />
              <div className="font-bold text-primary text-sm mb-1">トーソフレクション</div>
              <div className="text-xs text-gray-600">起立・着席動作の改善</div>
            </div>
            {/* 3 */}
            <div className="flex flex-col items-center text-center bg-white rounded-lg p-4 shadow-sm">
              <img src="/images/facilities/machine_03.png" alt="ローイングMF" className="w-40 h-40 object-contain mb-2" />
              <div className="font-bold text-primary text-sm mb-1">ローイングMF</div>
              <div className="text-xs text-gray-600">姿勢の改善、肩甲骨周囲の可能性と安定性の向</div>
            </div>
            {/* 4 */}
            <div className="flex flex-col items-center text-center bg-white rounded-lg p-4 shadow-sm">
              <img src="/images/facilities/machine_04.png" alt="ヒップアブダクション" className="w-40 h-40 object-contain mb-2" />
              <div className="font-bold text-primary text-sm mb-1">ヒップアブダクション</div>
              <div className="text-xs text-gray-600">歩行の安定性向上、股関節周囲の可動性と安定性の向上</div>
            </div>
            {/* 5 */}
            <div className="flex flex-col items-center text-center bg-white rounded-lg p-4 shadow-sm">
              <img src="/images/facilities/machine_05.png" alt="レッグエクステンション" className="w-40 h-40 object-contain mb-2" />
              <div className="font-bold text-primary text-sm mb-1">レッグエクステンション</div>
              <div className="text-xs text-gray-600">起立・歩行の安定、膝関節周囲の可能性と安定性の向</div>
            </div>
            {/* 6 */}
            <div className="flex flex-col items-center text-center bg-white rounded-lg p-4 shadow-sm">
              <img src="/images/facilities/machine_06.png" alt="チェストプレス" className="w-40 h-40 object-contain mb-2" />
              <div className="font-bold text-primary text-sm mb-1">チェストプレス</div>
              <div className="text-xs text-gray-600">体を支える動作、肩関節・胸郭の可能性と安定性の改善</div>
            </div>
          </div>
          {/* 下部の説明・注意書き */}
          <div className="text-xs text-gray-700 bg-[#FFF6EB] rounded-lg p-4">
            <div className="font-bold text-orange-500 mb-2">パワーリハビリテーションがトレーニングマシンを用いる理由</div>
            <ul className="list-decimal ml-5 mb-2">
              <li>安定した軌道により反復運動が容易であり、正常な動作や筋収縮の再学習に適していること</li>
              <li>ウェイトプレートの動きや音による聴視覚刺激がリズミカルな運動獲得に適していること</li>
              <li>利用者と指導者の体格・体重差や運動機能の制限を受けずに運動の提供が可能なこと</li>
              <li>姿勢や負荷などの再現性が高く、指導者のスキルの違いによる影響が少ないこと</li>
              <li>健康イメージのトレーニングマシンで高齢者の自己イメージ修正に好影響を与えること</li>
            </ul>
            <div>
              さらに要介護者が安全に使用するために一般のトレーニングマシンとは異なる性能が求められるため、医療先進国ドイツの厳しい認証を獲得した日本で唯一のメディカルフィットネスマシンを採用しています。
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            施設見学をご希望の方へ
          </h2>
          <p className="text-xl text-white mb-8 opacity-90">
            実際の施設をご覧いただき、サービス内容について詳しくご説明いたします
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
            >
              見学予約フォーム
            </Link>
            <a
              href="tel:06-1234-5678"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors"
            >
              電話で予約: 06-1234-5678
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Facilities;