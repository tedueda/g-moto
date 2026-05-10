import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';

// 画像のインポート
import miyakojima from '/images/store/miyakojima3.jpg';
import hirakata from '/images/store/hirakata.jpg';
import tondabayashi from '/images/store/tondabayashi.jpg';

const facilityData = [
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
    address: '大阪府枚方市田口3-4-1',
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
    type: 'リハビリ特化型デイサービス',
    address: '〒563-0047 大阪府池田市室町７−３',
    phone: '072-752-8133',
    capacity: '午前20名・午後20名',
    hours: `営業時間 午前　9:00～12:00　　午後　13:30～16:30\n月～土（祝日も営業）`,
    image: '/images/store/rihabisu_ikeda.webp',
    features: [
      '柔道整復師、鍼灸師　常駐',
      'マッサージあり',
      '車椅子対応',
      '一人ひとりのお身体の状態に合わせた運動プログラムを作成します'
    ]
  },
];

const FacilityDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const facility = facilityData.find((f) => f.slug === slug);

  if (slug === 'miyakojima') {
    return (
      <div className="bg-gray-50 min-h-screen">
        {/* ヒーローヘッダー */}
        <div className="relative bg-primary overflow-hidden h-80 md:h-96" style={{backgroundImage: 'url(/images/background/footerUp_sp.svg)', backgroundSize: 'cover', backgroundPosition: 'bottom'}}>
          <div className="max-w-5xl mx-auto px-6 py-8 relative z-10 h-full flex flex-col justify-center">
            <div className="mb-3">
              <Link to="/facilities" className="text-white text-xs hover:underline">← 施設一覧に戻る</Link>
            </div>
            <div className="max-w-lg">
              <p className="text-white text-xs mb-1">リハビリ特化型デイサービス</p>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight">リハプライド<br />GMOTO都島本通り</h1>
              <div className="text-white text-sm">〒534-0016 大阪府大阪市都島区都島本通5-15-16</div>
            </div>
          </div>
          <img src="/images/background/kvIco01.svg" alt="イラスト" className="absolute bottom-0 right-0 h-32 md:h-40 w-auto" />
          <img src="/images/background/kvIco02.svg" alt="イラスト" className="absolute bottom-0 right-24 md:right-32 h-24 md:h-32 w-auto" />
        </div>

        <div className="max-w-5xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* 左カラム */}
            <div className="lg:col-span-2">
              {/* 施設画像 */}
              <div className="mb-8">
                <img src="/images/store/miyako01.jpg" alt="リハプライド GMOTO都島本通り" className="w-full rounded-lg shadow-md" />
              </div>
              
              {/* 営業時間 */}
              <div className="bg-orange-50 rounded-xl p-6 mb-8">
                <h3 className="font-bold text-primary mb-2">営業時間</h3>
                <div>午前　９：００〜１２：１５</div>
                <div>午後　１３：３０〜１６：４５</div>
                <div>１日型　９：００〜１５：１５</div>
                <div className="text-sm text-gray-600 mt-2">※土日と12/30〜1/3はお休み</div>
                <div className="text-sm text-gray-600">※祝日は営業</div>
              </div>
              
              {/* 料金 */}
              <div className="bg-orange-50 rounded-xl p-6 mb-8">
                <h3 className="font-bold text-primary mb-2">料金</h3>
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold mb-2">【半日型】</p>
                    <table className="w-full text-sm border-collapse mb-4">
                      <thead>
                        <tr className="bg-green-100">
                          <th className="border border-gray-300 py-2 px-3">区分</th>
                          <th className="border border-gray-300 py-2 px-3">金額</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr><td className="border border-gray-300 py-1 px-3 text-center">要支援１</td><td className="border border-gray-300 py-1 px-3 text-center">2,200円／月</td></tr>
                        <tr><td className="border border-gray-300 py-1 px-3 text-center">要支援２</td><td className="border border-gray-300 py-1 px-3 text-center">4,300円／月</td></tr>
                        <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護１</td><td className="border border-gray-300 py-1 px-3 text-center">680円／回</td></tr>
                        <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護２</td><td className="border border-gray-300 py-1 px-3 text-center">750円／回</td></tr>
                        <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護３</td><td className="border border-gray-300 py-1 px-3 text-center">820円／回</td></tr>
                        <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護４</td><td className="border border-gray-300 py-1 px-3 text-center">890円／回</td></tr>
                        <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護５</td><td className="border border-gray-300 py-1 px-3 text-center">960円／回</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <div>
                    <p className="font-semibold mb-2">【1日型】</p>
                    <table className="w-full text-sm border-collapse mb-4">
                      <thead>
                        <tr className="bg-green-100">
                          <th className="border border-gray-300 py-2 px-3">区分</th>
                          <th className="border border-gray-300 py-2 px-3">金額</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護１</td><td className="border border-gray-300 py-1 px-3 text-center">1,100円／回</td></tr>
                        <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護２</td><td className="border border-gray-300 py-1 px-3 text-center">1,250円／回</td></tr>
                        <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護３</td><td className="border border-gray-300 py-1 px-3 text-center">1,300円／回</td></tr>
                        <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護４</td><td className="border border-gray-300 py-1 px-3 text-center">1,570円／回</td></tr>
                        <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護５</td><td className="border border-gray-300 py-1 px-3 text-center">1,730円／回</td></tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-sm text-gray-600">上記の金額は介護保険の負担割合が1割の場合になります。</p>
                  <p className="text-sm text-gray-600">加算、総合事業については、お問い合わせください。</p>
                </div>
              </div>
              
              {/* 定員 */}
              <div className="bg-orange-50 rounded-xl p-6 mb-8">
                <h3 className="font-bold text-primary mb-2">定員</h3>
                <div>午前11名　午後11名　1日型4名</div>
              </div>
              
              {/* サービス提供エリア */}
              <div className="bg-orange-50 rounded-xl p-6 mb-8">
                <h3 className="font-bold text-primary mb-2">サービス提供エリア</h3>
                <div>都島区、旭区、城東区・北区・東淀川区の一部</div>
              </div>
              
              {/* 空き状況 */}
              <div className="bg-orange-50 rounded-xl p-6 mb-8">
                <h3 className="font-bold text-primary mb-2">空き状況</h3>
                <div className="mb-2 text-sm text-gray-700">
                  定員に達し次第締切となります。<br />
                  【ご利用時間】午前：9:00〜12:15　午後：13:30〜16:45　１日：9:00〜15:15
                </div>
                <div className="text-xs text-gray-600 mb-2">[表示記号案内] ○：空きあり、△：空きわずか、×：空きなし</div>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-center border border-gray-200 mt-2">
                    <thead>
                      <tr className="bg-pink-100">
                        <th className="py-2 px-3 border border-gray-200"></th>
                        <th className="py-2 px-3 border border-gray-200">月曜</th>
                        <th className="py-2 px-3 border border-gray-200">火曜</th>
                        <th className="py-2 px-3 border border-gray-200">水曜</th>
                        <th className="py-2 px-3 border border-gray-200">木曜</th>
                        <th className="py-2 px-3 border border-gray-200">金曜</th>
                        <th className="py-2 px-3 border border-gray-200">土曜</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="py-2 px-3 border border-gray-200 bg-pink-50">午前</td>
                        <td className="py-2 px-3 border border-gray-200">×</td>
                        <td className="py-2 px-3 border border-gray-200">×</td>
                        <td className="py-2 px-3 border border-gray-200">○</td>
                        <td className="py-2 px-3 border border-gray-200">×</td>
                        <td className="py-2 px-3 border border-gray-200">△</td>
                        <td className="py-2 px-3 border border-gray-200 bg-gray-100">−</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 border border-gray-200 bg-pink-50">午後</td>
                        <td className="py-2 px-3 border border-gray-200">×</td>
                        <td className="py-2 px-3 border border-gray-200">△</td>
                        <td className="py-2 px-3 border border-gray-200">△</td>
                        <td className="py-2 px-3 border border-gray-200">×</td>
                        <td className="py-2 px-3 border border-gray-200">×</td>
                        <td className="py-2 px-3 border border-gray-200 bg-gray-100">−</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 border border-gray-200 bg-pink-50">１日</td>
                        <td className="py-2 px-3 border border-gray-200">×</td>
                        <td className="py-2 px-3 border border-gray-200">×</td>
                        <td className="py-2 px-3 border border-gray-200">×</td>
                        <td className="py-2 px-3 border border-gray-200">×</td>
                        <td className="py-2 px-3 border border-gray-200">×</td>
                        <td className="py-2 px-3 border border-gray-200 bg-gray-100">−</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="flex gap-4 mt-3 text-sm justify-center flex-wrap">
                  <div className="flex items-center gap-1"><span className="text-pink-400">○</span>空きあり</div>
                  <div className="flex items-center gap-1"><span className="text-pink-400">△</span>空きわずか</div>
                  <div className="flex items-center gap-1"><span className="text-pink-400">×</span>空きなし</div>
                </div>
                <div className="text-xs text-gray-600 mt-2">※土曜日は営業しておりません。１日型の時間は9：００〜１５：１５までです。</div>
              </div>
              
              {/* 見学予約・お問い合わせボタン */}
              <div className="flex flex-col gap-4 mt-8">
                <Link to="/contact" className="block bg-primary text-white text-center py-4 px-6 rounded-lg font-bold hover:bg-opacity-90 transition">
                  見学予約・お問い合わせ
                </Link>
                <a href="tel:06-6922-6030" className="block bg-white border-2 border-primary text-primary text-center py-4 px-6 rounded-lg font-bold hover:bg-orange-50 transition">
                  電話で問い合わせ
                </a>
              </div>
            </div>
            
            {/* 右カラム：サイドバー */}
            <div className="lg:col-span-1">
              <div className="bg-orange-50 rounded-xl p-6 sticky top-4">
                <h3 className="font-bold text-primary mb-4">施設情報</h3>
                <div className="mb-4">
                  <p className="font-semibold text-gray-700 mb-1">大阪府・都島区</p>
                </div>
                <div className="mb-4">
                  <p className="font-semibold text-gray-700 mb-1">介護保険事業所番号</p>
                  <p className="text-sm text-gray-600">2775001234</p>
                </div>
                <div className="mb-4">
                  <p className="font-semibold text-gray-700 mb-1">住所</p>
                  <p className="text-sm text-gray-600">〒534-0016<br />大阪市都島区都島本通5-15-16</p>
                </div>
                <div className="mb-4">
                  <p className="font-semibold text-gray-700 mb-1">メールアドレス</p>
                  <a href="mailto:miyakojima@rehapride.co.jp" className="text-primary text-sm hover:underline">miyakojima@rehapride.co.jp</a>
                </div>
                <div className="mb-4">
                  <p className="font-semibold text-gray-700 mb-1">電話番号</p>
                  <a href="tel:06-6922-6030" className="text-primary hover:underline">06-6922-6030</a>
                </div>
                <div className="mb-4">
                  <p className="font-semibold text-gray-700 mb-1">FAX</p>
                  <p className="text-gray-600">06-6922-6031</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* アクセス（Google Map） */}
          <div className="mt-12 mb-8 text-center">
            <h2 className="text-2xl font-bold mb-2">アクセス</h2>
            <p className="text-sm text-gray-600 mb-6">〒534-0016 大阪府大阪市都島区都島本通5-15-16</p>
            <div className="w-full h-[320px] md:h-[400px] rounded-lg overflow-hidden shadow">
              <iframe
                title="リハプライド GMOTO都島本通り 地図"
                src="https://maps.google.com/maps?q=%E5%A4%A7%E9%98%AA%E5%BA%9C%E5%A4%A7%E9%98%AA%E5%B8%82%E9%83%BD%E5%B3%B6%E5%8C%BA%E9%83%BD%E5%B3%B6%E6%9C%AC%E9%80%9A5-15-16&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!facility) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">施設が見つかりません</h2>
          <Link to="/facilities" className="text-primary underline">施設一覧に戻る</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* ヒーローヘッダー */}
      <div className="relative bg-primary overflow-hidden h-80 md:h-96" style={{backgroundImage: 'url(/images/background/footerUp_sp.svg)', backgroundSize: 'cover', backgroundPosition: 'bottom'}}>
        <div className="max-w-5xl mx-auto px-6 py-8 relative z-10 h-full flex flex-col justify-center">
          <div className="mb-3">
            <span className="text-white text-xs">← 施設一覧に戻る</span>
          </div>
          <div className="max-w-lg">
            <p className="text-white text-xs mb-1">{facility.type}</p>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-tight">{facility.name}</h1>
            <div className="text-white text-sm">{facility.address}</div>
          </div>
        </div>
        <img src="/images/background/kvIco01.svg" alt="イラスト" className="absolute bottom-0 right-0 h-32 md:h-40 w-auto" />
        <img src="/images/background/kvIco02.svg" alt="イラスト" className="absolute bottom-0 right-24 md:right-32 h-24 md:h-32 w-auto" />
      </div>
      
      {/* メインボディ */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* ここから施設ごとに詳細内容を切り替え */}
        {slug === 'hirakata' ? (
  // --- 枚方専用ブロック ---
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
    {/* 左カラム：メインコンテンツ */}
    <div className="lg:col-span-2">
    {/* 施設画像 */}
    <div className="mb-8">
      <img src="/images/store/hirakata.jpg" alt="リハプライド 枚方" className="w-full rounded-lg shadow-md" />
    </div>
    {/* 営業時間 */}
    <div className="bg-orange-50 rounded-xl p-6 mb-8">
      <h3 className="font-bold text-primary mb-2">営業時間</h3>
      <div>【1単位目】午前：月曜～土曜 9:00～12:15</div>
      <div>【2単位目】午後：月曜～金曜 13:30～16:45</div>
      <div className="text-sm text-gray-600 mt-1">（土曜日午後、日曜日、年末年始はお休み）</div>
    </div>
    
    {/* 料金 */}
    <div className="bg-orange-50 rounded-xl p-6 mb-8">
        <h3 className="font-bold text-primary mb-2">料金</h3>
        <div className="space-y-4">
          {/* 平日型テーブル */}
          <div>
            <p className="font-semibold mb-2">【平日型】</p>
            <p className="text-sm mb-1">【枚方市】地域密着型通所介護（要介護）</p>
            <table className="w-full text-sm border-collapse mb-4">
              <thead>
                <tr className="bg-green-100">
                  <th className="border border-gray-300 px-2 py-1">区分</th>
                  <th className="border border-gray-300 px-2 py-1">単位</th>
                  <th className="border border-gray-300 px-2 py-1">金額／1回</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="border border-gray-300 px-2 py-1">要介護１</td><td className="border border-gray-300 px-2 py-1 text-center">416</td><td className="border border-gray-300 px-2 py-1 text-center">435円</td></tr>
                <tr><td className="border border-gray-300 px-2 py-1">要介護２</td><td className="border border-gray-300 px-2 py-1 text-center">478</td><td className="border border-gray-300 px-2 py-1 text-center">500円</td></tr>
                <tr><td className="border border-gray-300 px-2 py-1">要介護３</td><td className="border border-gray-300 px-2 py-1 text-center">540</td><td className="border border-gray-300 px-2 py-1 text-center">564円</td></tr>
                <tr><td className="border border-gray-300 px-2 py-1">要介護４</td><td className="border border-gray-300 px-2 py-1 text-center">600</td><td className="border border-gray-300 px-2 py-1 text-center">627円</td></tr>
                <tr><td className="border border-gray-300 px-2 py-1">要介護５</td><td className="border border-gray-300 px-2 py-1 text-center">663</td><td className="border border-gray-300 px-2 py-1 text-center">693円</td></tr>
              </tbody>
            </table>
            
            <p className="text-sm mb-1">【枚方市】地域密着型通所介護（要介護）加算の種類ご利用単位と金額</p>
            <table className="w-full text-sm border-collapse mb-4">
              <thead>
                <tr className="bg-green-100">
                  <th className="border border-gray-300 px-2 py-1 text-left">加算名</th>
                  <th className="border border-gray-300 px-2 py-1">単位</th>
                  <th className="border border-gray-300 px-2 py-1">金額</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="border border-gray-300 px-2 py-1">個別機能訓練加算Ⅱ</td><td className="border border-gray-300 px-2 py-1 text-center">20/月</td><td className="border border-gray-300 px-2 py-1 text-center">21円</td></tr>
                <tr><td className="border border-gray-300 px-2 py-1">個別機能訓練加算Ⅰイ</td><td className="border border-gray-300 px-2 py-1 text-center">56/回</td><td className="border border-gray-300 px-2 py-1 text-center">59円</td></tr>
                <tr><td className="border border-gray-300 px-2 py-1">サービス提供体制加算Ⅲ</td><td className="border border-gray-300 px-2 py-1 text-center">6/回</td><td className="border border-gray-300 px-2 py-1 text-center">6円</td></tr>
                <tr><td className="border border-gray-300 px-2 py-1">ADL維持加算Ⅱ</td><td className="border border-gray-300 px-2 py-1 text-center">60/月</td><td className="border border-gray-300 px-2 py-1 text-center">65円</td></tr>
                <tr><td className="border border-gray-300 px-2 py-1">科学的介護推進体制加算</td><td className="border border-gray-300 px-2 py-1 text-center">40/月</td><td className="border border-gray-300 px-2 py-1 text-center">42円</td></tr>
                <tr><td className="border border-gray-300 px-2 py-1">口腔機能向上加算Ⅱ</td><td className="border border-gray-300 px-2 py-1 text-center">160/月2回</td><td className="border border-gray-300 px-2 py-1 text-center">336円</td></tr>
                <tr><td className="border border-gray-300 px-2 py-1">介護職員処遇改善加算Ⅱ</td><td className="border border-gray-300 px-2 py-1 text-center" colSpan={2}>1ヶ月総額利用額×9.0%</td></tr>
              </tbody>
            </table>
            
            <p className="text-sm mb-1">【枚方市】通所型独自サービス（要支援）</p>
            <table className="w-full text-sm border-collapse mb-4">
              <thead>
                <tr className="bg-green-100">
                  <th className="border border-gray-300 px-2 py-1">区分</th>
                  <th className="border border-gray-300 px-2 py-1">単位</th>
                  <th className="border border-gray-300 px-2 py-1">金額</th>
                  <th className="border border-gray-300 px-2 py-1">備考</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="border border-gray-300 px-2 py-1">要支援１</td><td className="border border-gray-300 px-2 py-1 text-center">1,798</td><td className="border border-gray-300 px-2 py-1 text-center">1,879円</td><td className="border border-gray-300 px-2 py-1 text-center">週1回/月（月4～5回）</td></tr>
                <tr><td className="border border-gray-300 px-2 py-1">要支援２</td><td className="border border-gray-300 px-2 py-1 text-center">1,798</td><td className="border border-gray-300 px-2 py-1 text-center">1,879円</td><td className="border border-gray-300 px-2 py-1 text-center">週1回/月（月4～5回）</td></tr>
                <tr><td className="border border-gray-300 px-2 py-1">要支援２</td><td className="border border-gray-300 px-2 py-1 text-center">3,621</td><td className="border border-gray-300 px-2 py-1 text-center">3,784円</td><td className="border border-gray-300 px-2 py-1 text-center">週2回/月（月8～9回）</td></tr>
              </tbody>
            </table>
            
            <p className="text-sm mb-1">【枚方市】通所型独自サービス（要支援）加算の種類、ご利用単位と金額</p>
            <table className="w-full text-sm border-collapse mb-4">
              <thead>
                <tr className="bg-green-100">
                  <th className="border border-gray-300 px-2 py-1 text-left">加算名</th>
                  <th className="border border-gray-300 px-2 py-1">単位</th>
                  <th className="border border-gray-300 px-2 py-1">金額</th>
                  <th className="border border-gray-300 px-2 py-1">備考</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="border border-gray-300 px-2 py-1">提供体制加算Ⅲ 1</td><td className="border border-gray-300 px-2 py-1 text-center">24/月</td><td className="border border-gray-300 px-2 py-1 text-center">25円</td><td className="border border-gray-300 px-2 py-1 text-center">週1回（支援1・2共通）</td></tr>
                <tr><td className="border border-gray-300 px-2 py-1">提供体制加算Ⅲ 2</td><td className="border border-gray-300 px-2 py-1 text-center">48/月</td><td className="border border-gray-300 px-2 py-1 text-center">50円</td><td className="border border-gray-300 px-2 py-1 text-center">週2回（支援2）</td></tr>
                <tr><td className="border border-gray-300 px-2 py-1">科学的介護推進体制加算</td><td className="border border-gray-300 px-2 py-1 text-center">40/月</td><td className="border border-gray-300 px-2 py-1 text-center">42円</td><td className="border border-gray-300 px-2 py-1 text-center">支援1・2共通</td></tr>
                <tr><td className="border border-gray-300 px-2 py-1">口腔機能向上加算Ⅱ</td><td className="border border-gray-300 px-2 py-1 text-center">160/月</td><td className="border border-gray-300 px-2 py-1 text-center">168円</td><td className="border border-gray-300 px-2 py-1 text-center">支援1・2共通</td></tr>
                <tr><td className="border border-gray-300 px-2 py-1">職員処遇改善加算Ⅱ</td><td className="border border-gray-300 px-2 py-1 text-center" colSpan={3}>1ヶ月総額利用額×9.0%　支援1・2共通</td></tr>
              </tbody>
            </table>
            
            <p className="text-sm mb-1">【交野市】選択型通所サービス（要支援）の利用回数、利用単位、利用金額</p>
            <table className="w-full text-sm border-collapse mb-4">
              <thead>
                <tr className="bg-green-100">
                  <th className="border border-gray-300 px-2 py-1 text-left">サービス</th>
                  <th className="border border-gray-300 px-2 py-1">単位／回</th>
                  <th className="border border-gray-300 px-2 py-1">金額</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="border border-gray-300 px-2 py-1">必須サービス</td><td className="border border-gray-300 px-2 py-1 text-center">269</td><td className="border border-gray-300 px-2 py-1 text-center">281円</td></tr>
                <tr><td className="border border-gray-300 px-2 py-1">選択サービス送迎往復</td><td className="border border-gray-300 px-2 py-1 text-center">68</td><td className="border border-gray-300 px-2 py-1 text-center">72円</td></tr>
              </tbody>
            </table>
            <p className="text-xs text-gray-600 mb-2">・要支援１：1か月最大8回まで利用可　／　要支援２：1か月最大12回まで利用可</p>
            
            <p className="text-sm mt-4">上記の金額は介護保険の負担割合が1割の場合になります。</p>
            <p className="text-sm mt-2">加算等、料金ついてはお問い合わせください。</p>
          </div>
        </div>
    </div>
    {/* 定員 */}
    <div className="bg-orange-50 rounded-xl p-6 mb-8">
      <h3 className="font-bold text-primary mb-2">定員</h3>
      <div>定員18名（枚方市の要支援・介護の方）　定員5名（交野市の要支援の方）</div>
    </div>
    {/* サービス提供エリア */}
    <div className="bg-orange-50 rounded-xl p-6 mb-8">
      <h3 className="font-bold text-primary mb-2">サービス提供エリア</h3>
      <div>枚方市全域、交野市一部</div>
    </div>
    {/* 空き状況 */}
    <div className="bg-orange-50 rounded-xl p-6 mb-8">
      <h3 className="font-bold text-primary mb-2">空き状況</h3>
      <div className="mb-2 text-sm text-gray-600">
        [表示記号案内] ○：空きあり、▲：残り1～3名、×：空きなし
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-center border border-gray-200 mt-2">
          <thead>
            <tr className="bg-pink-100">
              <th className="py-2 px-3 border border-gray-200"></th>
              <th className="py-2 px-3 border border-gray-200">月曜</th>
              <th className="py-2 px-3 border border-gray-200">火曜</th>
              <th className="py-2 px-3 border border-gray-200">水曜</th>
              <th className="py-2 px-3 border border-gray-200">木曜</th>
              <th className="py-2 px-3 border border-gray-200">金曜</th>
              <th className="py-2 px-3 border border-gray-200">土曜</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="py-2 px-3 border border-gray-200 bg-pink-50">午前</td>
              <td className="py-2 px-3 border border-gray-200">▲</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">▲</td>
              <td className="py-2 px-3 border border-gray-200">▲</td>
              <td className="py-2 px-3 border border-gray-200">▲</td>
              <td className="py-2 px-3 border border-gray-200">／</td>
            </tr>
            <tr>
              <td className="py-2 px-3 border border-gray-200 bg-pink-50">午後</td>
              <td className="py-2 px-3 border border-gray-200">▲</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">▲</td>
              <td className="py-2 px-3 border border-gray-200">▲</td>
              <td className="py-2 px-3 border border-gray-200">▲</td>
              <td className="py-2 px-3 border border-gray-200">／</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="flex gap-4 mt-3 text-sm justify-center">
        <div className="flex items-center gap-1"><span className="text-pink-400">○</span>空きあり</div>
        <div className="flex items-center gap-1"><span className="text-pink-400">▲</span>残り1～3名</div>
        <div className="flex items-center gap-1"><span className="text-pink-400">×</span>空きなし</div>
      </div>
      <div className="text-xs text-gray-600 mt-2">
        見学・体験はお気軽にお問い合わせください。
      </div>
    </div>
    
    {/* 見学予約・お問い合わせボタン */}
    <div className="flex flex-col gap-4 mt-8">
      <a href="/contact" className="block bg-primary text-white text-center py-4 px-6 rounded-lg font-bold hover:bg-opacity-90 transition">
        見学予約・お問い合わせ
      </a>
      <a href="tel:072-805-5888" className="block bg-white border-2 border-primary text-primary text-center py-4 px-6 rounded-lg font-bold hover:bg-orange-50 transition">
        電話で問い合わせ
      </a>
    </div>
    </div>
    
    {/* 右カラム：サイドバー */}
    <div className="lg:col-span-1">
      <div className="bg-orange-50 rounded-xl p-6 sticky top-4">
        <h3 className="font-bold text-primary mb-4">施設情報</h3>
      
      <div className="mb-4">
        <p className="font-semibold text-gray-700 mb-1">大阪府・枚方市</p>
      </div>
      
      <div className="mb-4">
        <p className="font-semibold text-gray-700 mb-1">介護保険事業所番号</p>
        <div className="text-sm text-gray-600">
          <p>【枚方市】地域密着型通所介護 2775204045（通い単独）</p>
          <p>【枚方市】通所型サービス 2775204145（要支援）</p>
          <p>【交野市】通所型サービス 2775204145（要支援）</p>
        </div>
      </div>
      
      <div className="mb-4">
        <p className="font-semibold text-gray-700 mb-1">住所</p>
        <p className="text-gray-600">〒573-1162 枚方市田口3丁目4番1号</p>
      </div>
      
      <div className="mb-4">
        <p className="font-semibold text-gray-700 mb-1">メールアドレス</p>
        <a href="mailto:hirakata@rehapride.co.jp" className="text-primary hover:underline">hirakata@rehapride.co.jp</a>
      </div>
      
      <div className="mb-4">
        <p className="font-semibold text-gray-700 mb-1">電話番号</p>
        <a href="tel:072-805-5888" className="text-primary hover:underline">072-805-5888</a>
      </div>
      
      <div className="mb-4">
        <p className="font-semibold text-gray-700 mb-1">FAX</p>
        <p className="text-gray-600">072-805-5889</p>
      </div>
      </div>
    </div>
  </div>
) : slug === 'tondabayashi' ? (
  // --- 富田林専用ブロック ---
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
    {/* 左カラム：メインコンテンツ */}
    <div className="lg:col-span-2">
    {/* 施設画像 */}
    <div className="mb-8">
      <img src="/images/store/tondabayashi.jpg" alt="リハプライド 富田林" className="w-full rounded-lg shadow-md" />
    </div>
    {/* 営業時間 */}
    <div className="bg-orange-50 rounded-xl p-6 mb-8">
      <h3 className="font-bold text-primary mb-2">営業時間</h3>
      <div>月〜土 9:00〜16:45（日祝休み）</div>
    </div>
    
    {/* 料金 */}
    <div className="bg-orange-50 rounded-xl p-6 mb-8">
      <h3 className="font-bold text-primary mb-2">料金</h3>
      <div className="space-y-4">
        {/* 半日型テーブル */}
        <div>
          <p className="font-semibold mb-2">【半日型】</p>
          <table className="w-full text-sm border-collapse mb-4">
            <thead>
              <tr className="bg-green-100">
                <th className="border border-gray-300 py-2 px-3">区分</th>
                <th className="border border-gray-300 py-2 px-3">金額</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要支援１</td><td className="border border-gray-300 py-1 px-3 text-center">2,200円／月</td></tr>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要支援２</td><td className="border border-gray-300 py-1 px-3 text-center">4,300円／月</td></tr>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護１</td><td className="border border-gray-300 py-1 px-3 text-center">680円／回</td></tr>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護２</td><td className="border border-gray-300 py-1 px-3 text-center">750円／回</td></tr>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護３</td><td className="border border-gray-300 py-1 px-3 text-center">820円／回</td></tr>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護４</td><td className="border border-gray-300 py-1 px-3 text-center">890円／回</td></tr>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護５</td><td className="border border-gray-300 py-1 px-3 text-center">960円／回</td></tr>
            </tbody>
          </table>
        </div>
        {/* 1日型テーブル */}
        <div>
          <p className="font-semibold mb-2">【1日型】</p>
          <table className="w-full text-sm border-collapse mb-4">
            <thead>
              <tr className="bg-green-100">
                <th className="border border-gray-300 py-2 px-3">区分</th>
                <th className="border border-gray-300 py-2 px-3">金額</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護１</td><td className="border border-gray-300 py-1 px-3 text-center">1,100円／回</td></tr>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護２</td><td className="border border-gray-300 py-1 px-3 text-center">1,250円／回</td></tr>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護３</td><td className="border border-gray-300 py-1 px-3 text-center">1,300円／回</td></tr>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護４</td><td className="border border-gray-300 py-1 px-3 text-center">1,570円／回</td></tr>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護５</td><td className="border border-gray-300 py-1 px-3 text-center">1,730円／回</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-gray-600">上記の金額は介護保険の負担割合が1割の場合になります。</p>
        <p className="text-sm text-gray-600">加算、総合事業については、お問い合わせください。</p>
      </div>
    </div>
    
    {/* 定員 */}
    <div className="bg-orange-50 rounded-xl p-6 mb-8">
      <h3 className="font-bold text-primary mb-2">定員</h3>
      <div>定員18名</div>
    </div>
    
    {/* サービス提供エリア */}
    <div className="bg-orange-50 rounded-xl p-6 mb-8">
      <h3 className="font-bold text-primary mb-2">サービス提供エリア</h3>
      <div>富田林全域、河南町・太子町・千早赤阪村・羽曳野市・堺市の一部</div>
    </div>
    
    {/* 空き状況 */}
    <div className="bg-orange-50 rounded-xl p-6 mb-8">
      <h3 className="font-bold text-primary mb-2">空き状況</h3>
      <div className="mb-2 text-sm text-gray-700">
        定員に達し次第締切となります。<br />
        【ご利用時間】午前：9:00〜12:15　午後：13:30〜16:45　１日：9:00〜16:45
      </div>
      <div className="text-xs text-gray-600 mb-2">[表示記号案内] ○：空きあり、△：空きわずか、×：空きなし</div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-center border border-gray-200 mt-2">
          <thead>
            <tr className="bg-pink-100">
              <th className="py-2 px-3 border border-gray-200"></th>
              <th className="py-2 px-3 border border-gray-200">月曜</th>
              <th className="py-2 px-3 border border-gray-200">火曜</th>
              <th className="py-2 px-3 border border-gray-200">水曜</th>
              <th className="py-2 px-3 border border-gray-200">木曜</th>
              <th className="py-2 px-3 border border-gray-200">金曜</th>
              <th className="py-2 px-3 border border-gray-200">土曜</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="py-2 px-3 border border-gray-200 bg-pink-50">午前</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
            </tr>
            <tr>
              <td className="py-2 px-3 border border-gray-200 bg-pink-50">午後</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
            </tr>
            <tr>
              <td className="py-2 px-3 border border-gray-200 bg-pink-50">１日</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="flex gap-4 mt-3 text-sm justify-center">
        <div className="flex items-center gap-1"><span className="text-pink-400">○</span>空きあり</div>
        <div className="flex items-center gap-1"><span className="text-pink-400">△</span>空きわずか</div>
        <div className="flex items-center gap-1"><span className="text-pink-400">×</span>空きなし</div>
      </div>
    </div>
    
    {/* 見学予約・お問い合わせボタン */}
    <div className="flex flex-col gap-4 mt-8">
      <a href="/contact" className="block bg-primary text-white text-center py-4 px-6 rounded-lg font-bold hover:bg-opacity-90 transition">
        見学予約・お問い合わせ
      </a>
      <a href="tel:0721-23-8822" className="block bg-white border-2 border-primary text-primary text-center py-4 px-6 rounded-lg font-bold hover:bg-orange-50 transition">
        電話で問い合わせ
      </a>
    </div>
    </div>
    
    {/* 右カラム：サイドバー */}
    <div className="lg:col-span-1">
      <div className="bg-orange-50 rounded-xl p-6 sticky top-4">
        <h3 className="font-bold text-primary mb-4">施設情報</h3>
      
      <div className="mb-4">
        <p className="font-semibold text-gray-700 mb-1">大阪府・富田林市</p>
      </div>
      
      <div className="mb-4">
        <p className="font-semibold text-gray-700 mb-1">介護保険事業所番号</p>
        <p className="text-sm text-gray-600">2794900205</p>
      </div>
      
      <div className="mb-4">
        <p className="font-semibold text-gray-700 mb-1">住所</p>
        <p className="text-sm text-gray-600">〒584-0011 大阪府富田林市宮町2-9-49</p>
      </div>
      
      <div className="mb-4">
        <p className="font-semibold text-gray-700 mb-1">メールアドレス</p>
        <a href="mailto:tondabayashi@rehapride.co.jp" className="text-primary text-sm hover:underline">tondabayashi@rehapride.co.jp</a>
      </div>
      
      <div className="mb-4">
        <p className="font-semibold text-gray-700 mb-1">電話番号</p>
        <a href="tel:0721-23-8822" className="text-primary hover:underline">0721-23-8822</a>
      </div>
      
      <div className="mb-4">
        <p className="font-semibold text-gray-700 mb-1">FAX</p>
        <p className="text-gray-600">0721-23-8823</p>
      </div>
      </div>
    </div>
  </div>
) : slug === 'kureha' ? (
  // --- リハビス呉服専用ブロック ---
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
    {/* 左カラム：メインコンテンツ */}
    <div className="lg:col-span-2">
    {/* 施設画像 */}
    <div className="mb-8">
      <img src="/images/store/rihabisu_ikeda.webp" alt="リハビス呉服" className="w-full rounded-lg shadow-md" />
    </div>
    {/* 営業時間 */}
    <div className="bg-orange-50 rounded-xl p-6 mb-8">
      <h3 className="font-bold text-primary mb-2">営業時間</h3>
      <div>営業時間 午前　9:00～12:00　　午後　13:30～16:30 月～土（祝日も営業）</div>
    </div>
    
    {/* 料金 */}
    <div className="bg-orange-50 rounded-xl p-6 mb-8">
      <h3 className="font-bold text-primary mb-2">料金</h3>
      <div className="space-y-4">
        {/* 半日型テーブル */}
        <div>
          <p className="font-semibold mb-2">【半日型】</p>
          <table className="w-full text-sm border-collapse mb-4">
            <thead>
              <tr className="bg-green-100">
                <th className="border border-gray-300 py-2 px-3">区分</th>
                <th className="border border-gray-300 py-2 px-3">金額</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要支援１</td><td className="border border-gray-300 py-1 px-3 text-center">2,200円／月</td></tr>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要支援２</td><td className="border border-gray-300 py-1 px-3 text-center">4,300円／月</td></tr>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護１</td><td className="border border-gray-300 py-1 px-3 text-center">680円／回</td></tr>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護２</td><td className="border border-gray-300 py-1 px-3 text-center">750円／回</td></tr>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護３</td><td className="border border-gray-300 py-1 px-3 text-center">820円／回</td></tr>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護４</td><td className="border border-gray-300 py-1 px-3 text-center">890円／回</td></tr>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護５</td><td className="border border-gray-300 py-1 px-3 text-center">960円／回</td></tr>
            </tbody>
          </table>
        </div>
        {/* 1日型テーブル */}
        <div>
          <p className="font-semibold mb-2">【1日型】</p>
          <table className="w-full text-sm border-collapse mb-4">
            <thead>
              <tr className="bg-green-100">
                <th className="border border-gray-300 py-2 px-3">区分</th>
                <th className="border border-gray-300 py-2 px-3">金額</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護１</td><td className="border border-gray-300 py-1 px-3 text-center">1,100円／回</td></tr>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護２</td><td className="border border-gray-300 py-1 px-3 text-center">1,250円／回</td></tr>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護３</td><td className="border border-gray-300 py-1 px-3 text-center">1,300円／回</td></tr>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護４</td><td className="border border-gray-300 py-1 px-3 text-center">1,570円／回</td></tr>
              <tr><td className="border border-gray-300 py-1 px-3 text-center">要介護５</td><td className="border border-gray-300 py-1 px-3 text-center">1,730円／回</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-gray-600">上記の金額は介護保険の負担割合が1割の場合になります。</p>
        <p className="text-sm text-gray-600">加算、総合事業については、お問い合わせください。</p>
      </div>
    </div>
    
    {/* 定員 */}
    <div className="bg-orange-50 rounded-xl p-6 mb-8">
      <h3 className="font-bold text-primary mb-2">定員</h3>
      <div>定員　午前20名　午後20名</div>
    </div>
    
    {/* サービス提供エリア */}
    <div className="bg-orange-50 rounded-xl p-6 mb-8">
      <h3 className="font-bold text-primary mb-2">サービス提供エリア</h3>
      <div>大阪府池田市　兵庫県川西市</div>
      <div className="text-sm text-gray-600 mt-1">その他の地域でも対応可能な場合もございますのでお気軽にお問合せ下さい。</div>
    </div>
    
    {/* 特徴 */}
    <div className="bg-orange-50 rounded-xl p-6 mb-8">
      <h3 className="font-bold text-primary mb-2">特徴</h3>
      <ul className="space-y-1">
        <li>・柔道整復師、鍼灸師　常駐</li>
        <li>・マッサージあり</li>
        <li>・車椅子対応</li>
        <li>・一人ひとりのお身体の状態に合わせた運動プログラムを作成します</li>
      </ul>
    </div>
    
    {/* 空き状況 */}
    <div className="bg-orange-50 rounded-xl p-6 mb-8">
      <h3 className="font-bold text-primary mb-2">空き状況</h3>
      <div className="mb-2 text-sm text-gray-700">
        午前　9:00～12:00　　午後　13:30～16:30
      </div>
      <div className="text-xs text-gray-600 mb-2">[表示記号案内] ○：空きあり、△：残り1～3名、×：空きなし</div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-center border border-gray-200 mt-2">
          <thead>
            <tr className="bg-pink-100">
              <th className="py-2 px-3 border border-gray-200"></th>
              <th className="py-2 px-3 border border-gray-200">月曜</th>
              <th className="py-2 px-3 border border-gray-200">火曜</th>
              <th className="py-2 px-3 border border-gray-200">水曜</th>
              <th className="py-2 px-3 border border-gray-200">木曜</th>
              <th className="py-2 px-3 border border-gray-200">金曜</th>
              <th className="py-2 px-3 border border-gray-200">土曜</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="py-2 px-3 border border-gray-200 bg-pink-50">午前</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">△</td>
              <td className="py-2 px-3 border border-gray-200">△</td>
              <td className="py-2 px-3 border border-gray-200">△</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
            </tr>
            <tr>
              <td className="py-2 px-3 border border-gray-200 bg-pink-50">午後</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">△</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="flex gap-4 mt-3 text-sm justify-center">
        <div className="flex items-center gap-1"><span className="text-pink-400">○</span>空きあり</div>
        <div className="flex items-center gap-1"><span className="text-pink-400">△</span>空きわずか</div>
        <div className="flex items-center gap-1"><span className="text-pink-400">×</span>順番待ちです</div>
      </div>
    </div>
    
    {/* 見学予約・お問い合わせボタン */}
    <div className="flex flex-col gap-4 mt-8">
      <a href="/contact" className="block bg-primary text-white text-center py-4 px-6 rounded-lg font-bold hover:bg-opacity-90 transition">
        見学予約・お問い合わせ
      </a>
      <a href="tel:072-752-8133" className="block bg-white border-2 border-primary text-primary text-center py-4 px-6 rounded-lg font-bold hover:bg-orange-50 transition">
        電話で問い合わせ
      </a>
    </div>
    </div>
    
    {/* 右カラム：サイドバー */}
    <div className="lg:col-span-1">
      <div className="bg-orange-50 rounded-xl p-6 sticky top-4">
        <h3 className="font-bold text-primary mb-4">施設情報</h3>
      
      <div className="mb-4">
        <p className="font-semibold text-gray-700 mb-1">大阪府・池田市</p>
      </div>
      
      <div className="mb-4">
        <p className="font-semibold text-gray-700 mb-1">介護保険事業所番号</p>
        <p className="text-sm text-gray-600">2772502197</p>
      </div>
      
      <div className="mb-4">
        <p className="font-semibold text-gray-700 mb-1">住所</p>
        <p className="text-sm text-gray-600">〒563-0047 大阪府池田市室町７−３</p>
      </div>
      
      <div className="mb-4">
        <p className="font-semibold text-gray-700 mb-1">メールアドレス</p>
        <a href="mailto:kureha@rehapride.co.jp" className="text-primary text-sm hover:underline">kureha@rehapride.co.jp</a>
      </div>
      
      <div className="mb-4">
        <p className="font-semibold text-gray-700 mb-1">電話番号</p>
        <a href="tel:072-752-8133" className="text-primary hover:underline">072-752-8133</a>
      </div>
      
      <div className="mb-4">
        <p className="font-semibold text-gray-700 mb-1">FAX</p>
        <p className="text-gray-600">072-752-8134</p>
      </div>
      </div>
    </div>
  </div>
        ) : null}
      </div>
    </div>
  );
}

export default FacilityDetail;
