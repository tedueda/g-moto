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
];

const FacilityDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const facility = facilityData.find((f) => f.slug === slug);

  if (slug === 'miyakojima') {
    // 添付画像の内容を忠実に再現
    return (
      <div className="bg-gray-50 min-h-screen">
        {/* ヒーローヘッダー＋イラスト */}
        <div className="bg-primary">
          <div className="max-w-5xl mx-auto px-4 pt-8 pb-4">
            <div className="flex items-center mb-2">
              <span className="text-white text-sm">施設一覧 &gt; 詳細</span>
            </div>
            <div className="flex items-center gap-4 mb-4">
              <img src="/images/facility-hero-illust.png" alt="イラスト" className="h-20 md:h-24" />
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">リハプライド GMOTO都島本通り</h1>
                <div className="text-white text-lg">〒534-0021 大阪府大阪市都島区都島本通5-15-16</div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 py-8">
          {/* 挨拶文 */}
          <div className="bg-orange-50 rounded-xl p-6 mb-8">
            <p className="text-base md:text-lg text-gray-800 leading-relaxed whitespace-pre-line">
              ちょっとした運動機会を増やしておけるような環境が大切だと私達は考えています。リハプライド都島では「できる喜び」を大切に、身体的なご不安やご希望に寄り添いながら、スタッフ一同がまごころを込めてご案内・ご対応いたします。<br />
              まずはお気軽にご相談・ご見学ください。皆様のご利用を心よりお待ちしております。
            </p>
          </div>

          {/* 営業時間・料金 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="bg-orange-50 rounded-xl p-6">
              <h3 className="font-bold text-primary mb-2">営業時間</h3>
              <div className="mb-2 font-bold">【午前】9:00～12:15</div>
              <div className="mb-2 font-bold">【午後】13:30～16:45</div>
              <div>月～金（祝日も営業）</div>
              <div>12/30～1/3休み</div>
            </div>
            <div className="bg-orange-50 rounded-xl p-6">
              <h3 className="font-bold text-primary mb-2">料金</h3>
              <div>料金や加算等については、お電話でお問い合わせください。</div>
            </div>
          </div>

          {/* 定員 */}
          <div className="bg-orange-50 rounded-xl p-6 mb-8">
            <h3 className="font-bold text-primary mb-2">定員</h3>
            <div>午前15名・午後15名</div>
          </div>

          {/* サービス提供エリア */}
          <div className="bg-orange-50 rounded-xl p-6 mb-8">
            <h3 className="font-bold text-primary mb-2">サービス提供エリア</h3>
            <div>詳しくはお問い合わせください。</div>
          </div>

          {/* 空き状況 */}
          <div className="bg-orange-50 rounded-xl p-6 mb-8">
            <h3 className="font-bold text-primary mb-2">空き状況</h3>
            <div className="mb-2 text-sm text-gray-600">こんにちは、リハプライドGMOTO都島本通りです。<br />
              自己力があがる！を目標に毎日リハビリにチャレンジしましょう。空き情報を見て「いつもと違う日」を考えてみませんか？<br />
              【午前・午後】定員：15名　※見学・体験も受付中！<br />
              お気軽にお電話ください。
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
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-2 px-3 border border-gray-200 bg-pink-50">午前</td>
                    <td className="py-2 px-3 border border-gray-200">○</td>
                    <td className="py-2 px-3 border border-gray-200">△</td>
                    <td className="py-2 px-3 border border-gray-200">○</td>
                    <td className="py-2 px-3 border border-gray-200">○</td>
                    <td className="py-2 px-3 border border-gray-200">△</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 border border-gray-200 bg-pink-50">午後</td>
                    <td className="py-2 px-3 border border-gray-200">△</td>
                    <td className="py-2 px-3 border border-gray-200">○</td>
                    <td className="py-2 px-3 border border-gray-200">△</td>
                    <td className="py-2 px-3 border border-gray-200">○</td>
                    <td className="py-2 px-3 border border-gray-200">○</td>
                  </tr>
                </tbody>
              </table>
              <div className="flex gap-4 mt-3 text-sm justify-center">
                <div className="flex items-center gap-1"><span className="text-pink-400">○</span>空きあり</div>
                <div className="flex items-center gap-1"><span className="text-pink-400">△</span>空きわずか</div>
                <div className="flex items-center gap-1"><span className="text-pink-400">×</span>順番待ちです</div>
              </div>
            </div>
            <div className="text-xs text-gray-500 mt-2">リハプライドGMOTO都島本通り<br />電話：06-6922-6030</div>
            {/* Google Map埋め込み（指定iframe） */}
            <div className="bg-white rounded-xl shadow p-6 mb-8 mt-8">
              <h3 className="font-bold text-primary mb-2">アクセス</h3>
              <div className="w-full h-[320px] md:h-[400px] rounded overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3279.8923052738864!2d135.53258947649016!3d34.707896172917216!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6000e1255b44b499%3A0x8f8c21d790e6f0d9!2z44CSNTM0LTAwMjEg5aSn6Ziq5bqc5aSn6Ziq5biC6YO95bO25Yy66YO95bO25pys6YCa77yV5LiB55uu77yR77yV4oiS77yR77yWIOOCrOODvOODh-ODi-OCouOCs-ODvOODiOmDveWztiAx6ZqO!5e0!3m2!1sja!2sjp!4v1750668099893!5m2!1sja!2sjp"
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
      {/* ヒーローセクション */}
      <div className="bg-primary">
        <div className="max-w-5xl mx-auto px-4 pt-8 pb-4">
          <div className="flex items-center mb-2">
            <span className="text-white text-sm">施設一覧 &gt; 詳細</span>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <img src="/images/facility-hero-illust.png" alt="イラスト" className="h-20 md:h-24" />
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{facility.name}</h1>
              <div className="text-white text-lg">{facility.address}</div>
            </div>
          </div>
        </div>
      </div>

      {/* メインボディ */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="md:col-span-2">
            <img src={facility.image} alt={facility.name} className="rounded-xl shadow-lg w-full mb-6" />
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold text-primary mb-4">施設情報</h2>
            {slug === 'hirakata' ? (
              <>
                <div className="mb-2">
                  <span className="font-bold text-primary">特徴：</span>
                  <ul className="list-disc ml-5">
                    {facility.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </>
            ) : slug === 'tondabayashi' ? (
              <>
                <div className="mb-2">
                  <span className="font-bold text-primary">特徴：</span>
                  <ul className="list-disc ml-5">
                    {facility.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </>
            ) : slug === 'miyakojima' ? (
              <>
                <div className="mb-2">
                  <span className="font-bold text-primary">特徴：</span>
                  <ul className="list-disc ml-5">
                    {facility.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </>
            ) : (
              <>
                <div className="mb-2"><span className="font-bold">所在地：</span>{facility.address}</div>
                <div className="mb-2"><span className="font-bold">電話番号：</span>{facility.phone}</div>
              </>
            )}
          </div>
        </div>

        {/* ここから施設ごとに詳細内容を切り替え */}
        {slug === 'hirakata' ? (
  // --- 枚方専用ブロック ---
  <>
    {/* 挨拶文 */}
    <div className="bg-orange-50 rounded-xl p-6 mb-8">
      <p className="text-base md:text-lg text-gray-800 leading-relaxed whitespace-pre-line">
        リハプライド枚方では、地域の皆様の「できる」を応援し、心身ともに元気になれる場を目指しています。<br />
        専門スタッフが一人ひとりに合わせたリハビリプログラムをご提案し、明るく温かな雰囲気でお迎えいたします。<br />
        ご見学・ご相談は随時受付中です。お気軽にお問い合わせください。
      </p>
    </div>
    {/* 営業時間・料金 */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
      <div className="bg-orange-50 rounded-xl p-6">
        <h3 className="font-bold text-primary mb-2">営業時間</h3>
        <div className="mb-2 font-bold">【午前】9:00～12:15</div>
        <div className="mb-2 font-bold">【午後】13:30～16:45</div>
        <div>月～金（祝日も営業）</div>
        <div>土曜は午前のみ営業</div>
        <div>12/30～1/3休み</div>
      </div>
      <div className="bg-orange-50 rounded-xl p-6">
        <h3 className="font-bold text-primary mb-2">料金</h3>
        <div>料金や加算等については、お電話でお問い合わせください。</div>
      </div>
    </div>
    {/* 定員 */}
    <div className="bg-orange-50 rounded-xl p-6 mb-8">
      <h3 className="font-bold text-primary mb-2">定員</h3>
      <div>午前18名・午後18名</div>
    </div>
    {/* サービス提供エリア */}
    <div className="bg-orange-50 rounded-xl p-6 mb-8">
      <h3 className="font-bold text-primary mb-2">サービス提供エリア</h3>
      <div>詳しくはお問い合わせください。</div>
    </div>
    {/* 空き状況 */}
    <div className="bg-orange-50 rounded-xl p-6 mb-8">
      <h3 className="font-bold text-primary mb-2">空き状況</h3>
      <div className="mb-2 text-sm text-gray-600">こんにちは、リハプライド枚方です。<br />
        ご利用希望やご不明点がございましたらお気軽にご連絡ください。<br />
        【午前・午後】定員：18名　※見学・体験も受付中！<br />
        お気軽にお電話ください。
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
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="py-2 px-3 border border-gray-200 bg-pink-50">午前</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">△</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">△</td>
            </tr>
            <tr>
              <td className="py-2 px-3 border border-gray-200 bg-pink-50">午後</td>
              <td className="py-2 px-3 border border-gray-200">△</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">△</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
              <td className="py-2 px-3 border border-gray-200">○</td>
            </tr>
          </tbody>
        </table>
        <div className="flex gap-4 mt-3 text-sm justify-center">
          <div className="flex items-center gap-1"><span className="text-pink-400">○</span>空きあり</div>
          <div className="flex items-center gap-1"><span className="text-pink-400">△</span>空きわずか</div>
          <div className="flex items-center gap-1"><span className="text-pink-400">×</span>順番待ちです</div>
        </div>
      </div>
      <div className="text-xs text-gray-500 mt-2">リハプライド枚方<br />電話：072-805-5888</div>
    </div>
    {/* アクセス Google Map埋め込み */}
    <div className="bg-white rounded-xl shadow p-6 mb-8 mt-8">
      <h3 className="font-bold text-primary mb-2">アクセス</h3>
      <div className="w-full h-[320px] md:h-[400px] rounded overflow-hidden">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3282.574488904053!2d135.6822903152309!3d34.8149219804066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60011b89ad0fb505%3A0xfab45c5fe2515d59!2z44CSNT七My0xMTYyIOWkp-mYquW6nOaemuWlueW4gueUsOWPo-eUuuODquODj-ODl-ODqeOCpOODieaemuaWuQ!5e0!3m2!1sja!2sjp!4v1750669000000!5m2!1sja!2sjp"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  </>
) : slug === 'tondabayashi' ? (
          // --- 富田林専用ブロック ---
          <>
            <div className="bg-orange-50 rounded-xl p-6 mb-8">
              <p className="text-base md:text-lg text-gray-800 leading-relaxed whitespace-pre-line">
                いつもご理解と協力を頂いておりますよう心より感謝申し上げております。びぃーず一同、リハプライド富田林でご利用、見学体験時には、スタッフがまごころを込めてご案内・ご対応させて頂きますので、何でもお気軽にご相談ください。<br />
                これからも皆様と一緒に明るく元気な施設づくりを目指してまいります。スタッフ一同お待ちしております。ご利用希望やご不明点がございましたらお気軽にご連絡ください。よろしくお願い致します。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="bg-orange-50 rounded-xl p-6">
                <h3 className="font-bold text-primary mb-2">営業時間</h3>
                <div className="flex flex-col gap-2">
                  <div><span className="font-bold">半日型・午前/午後（祝日含む）</span></div>
                  <div>9:00～12:15 / 13:30～16:45</div>
                  <div className="mt-2"><span className="font-bold">1日型</span></div>
                  <div>9:30～16:45</div>
                </div>
              </div>
              <div className="bg-orange-50 rounded-xl p-6">
                <h3 className="font-bold text-primary mb-2">料金</h3>
                <div className="text-sm">
                  <div>【半日型】</div>
                  <div>要支援1：420円／回</div>
                  <div>要支援2：840円／回</div>
                  <div>要介護1：500円／回</div>
                  <div>要介護2：600円／回</div>
                  <div>要介護3：700円／回</div>
                  <div>要介護4：800円／回</div>
                  <div>要介護5：900円／回</div>
                  <div className="mt-2">【1日型】</div>
                  <div>要介護1：720円／回</div>
                  <div>要介護2：830円／回</div>
                  <div>要介護3：1,030円／回</div>
                  <div>要介護4：1,140円／回</div>
                  <div>要介護5：1,250円／回</div>
                  <div className="mt-2 text-xs text-gray-500">※上記の金額は目安です。詳細はお問い合わせください。</div>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 rounded-xl p-6 mb-8">
              <h3 className="font-bold text-primary mb-2">定員</h3>
              <div>18名・半日型　利用枠</div>
              <div>1日型　14名</div>
            </div>

            <div className="bg-orange-50 rounded-xl p-6 mb-8">
              <h3 className="font-bold text-primary mb-2">サービス提供エリア</h3>
              <div>富田林市全域、千早赤阪村の一部</div>
            </div>

            <div className="bg-orange-50 rounded-xl p-6 mb-8">
              <h3 className="font-bold text-primary mb-2">空き状況</h3>
              <div className="mb-2 text-sm text-gray-600">午前（半日型・午前）は定員に達し次第締切となります。<br />
                【ご利用時間】午前：9:00～12:15　午後：13:30～16:45</div>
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
                      <td className="py-2 px-3 border border-gray-200">△</td>
                      <td className="py-2 px-3 border border-gray-200">△</td>
                      <td className="py-2 px-3 border border-gray-200">○</td>
                      <td className="py-2 px-3 border border-gray-200">△</td>
                      <td className="py-2 px-3 border border-gray-200">○</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 border border-gray-200 bg-pink-50">午後</td>
                      <td className="py-2 px-3 border border-gray-200">○</td>
                      <td className="py-2 px-3 border border-gray-200">△</td>
                      <td className="py-2 px-3 border border-gray-200">△</td>
                      <td className="py-2 px-3 border border-gray-200">○</td>
                      <td className="py-2 px-3 border border-gray-200">△</td>
                      <td className="py-2 px-3 border border-gray-200">○</td>
                    </tr>
                  </tbody>
                </table>
                <div className="flex gap-4 mt-3 text-sm justify-center">
                  <div className="flex items-center gap-1"><span className="text-pink-400">○</span>空きあり</div>
                  <div className="flex items-center gap-1"><span className="text-pink-400">△</span>空きわずか</div>
                </div>
                {/* アクセス Google Map埋め込み */}
                <div className="bg-white rounded-xl shadow p-6 mb-8 mt-8">
                  <h3 className="font-bold text-primary mb-2">アクセス</h3>
                  <div className="w-full h-[320px] md:h-[400px] rounded overflow-hidden">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3287.3039187018476!2d135.6040428764837!3d34.52052727298426!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6001282c8cd4a457%3A0xc39d81ceedd3cf91!2z44CSNTg0LTAwMTEg5aSn6Ziq5bqc5a-M55Sw5p6X5biC5a6u55S677yS5LiB55uu77yZ4oiS77yU77yZ!5e0!3m2!1sja!2sjp!4v1750669335829!5m2!1sja!2sjp"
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
          </>
        ) : null}
      </div>
    </div>
  );
}

export default FacilityDetail;
