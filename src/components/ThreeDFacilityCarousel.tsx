import React, { memo, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useAnimation,
  useMotionValue,
  useTransform,
} from "framer-motion";

// 画像のインポート
import miyakojima from '/images/store/miyakojima3.jpg';
import hirakata from '/images/store/hirakata.jpg';
import tondabayashi from '/images/store/tondabayashi.jpg';
import rihabisuIkeda from '/images/store/rihabisu_ikeda.webp';
import keaplanCenter from '/images/store/keaplan_center.jpg';

// SSR対応
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// メディアクエリフック
const IS_SERVER = typeof window === "undefined";
function useMediaQuery(
  query: string,
  { defaultValue = false, initializeWithValue = true } = {}
): boolean {
  const getMatches = (query: string): boolean => {
    if (IS_SERVER) return defaultValue;
    return window.matchMedia(query).matches;
  };
  const [matches, setMatches] = useState<boolean>(() => {
    if (initializeWithValue) return getMatches(query);
    return defaultValue;
  });
  const handleChange = () => setMatches(getMatches(query));
  useIsomorphicLayoutEffect(() => {
    const matchMedia = window.matchMedia(query);
    handleChange();
    matchMedia.addEventListener("change", handleChange);
    return () => matchMedia.removeEventListener("change", handleChange);
  }, [query]);
  return matches;
}

// 施設データ
const facilities = [
  {
    slug: 'miyakojima',
    name: 'リハプライド GMOTO都島本通り',
    type: 'リハビリ特化型デイサービス',
    address: '大阪市都島区都島本通5-15-16',
    tel: '06-6922-6030',
    capacity: '午前15名・午後15名',
    image: miyakojima
  },
  {
    slug: 'hirakata',
    name: 'リハプライド 枚方',
    type: 'リハビリ特化型デイサービス',
    address: '大阪府枚方市田口3-4-1',
    tel: '072-805-5888',
    capacity: '午前18名・午後18名',
    image: hirakata
  },
  {
    slug: 'tondabayashi',
    name: 'リハプライド 富田林',
    type: 'リハビリ特化型デイサービス',
    address: '大阪府富田林市宮町2-9-49',
    tel: '0721-23-8822',
    capacity: '午前18名・午後18名',
    image: tondabayashi
  },
  {
    slug: 'gofuku',
    name: 'リハビス呉服',
    type: '介護予防フィットネス',
    address: '大阪府池田市室町７−３',
    capacity: '定員15名',
    image: rihabisuIkeda
  },
  {
    slug: 'ikeda',
    name: 'じもとケアプランセンター池田',
    type: 'ケアプランセンター',
    address: '大阪府池田市室町7-3 リハビス呉服2階',
    capacity: 'ケアマネ数：常勤1名',
    image: keaplanCenter
  }
];

const duration = 0.15;
const transition = { duration, ease: [0.32, 0.72, 0, 1], filter: "blur(4px)" };
const transitionOverlay = { duration: 0.5, ease: [0.32, 0.72, 0, 1] };

const FacilityCarousel = memo(
  ({ handleClick, controls, cards, isCarouselActive }: {
    handleClick: (imgUrl: string, index: number) => void,
    controls: any,
    cards: typeof facilities,
    isCarouselActive: boolean
  }) => {
    const isScreenSizeSm = useMediaQuery("(max-width: 640px)");
    const cylinderWidth = isScreenSizeSm ? 1100 : 1800;
    const faceCount = cards.length;
    const faceWidth = cylinderWidth / faceCount;
    const radius = cylinderWidth / (2 * Math.PI);
    const rotation = useMotionValue(0);
    const transform = useTransform(
      rotation,
      (value) => `rotate3d(0, 1, 0, ${value}deg)`
    );

    return (
      <div
        className="flex h-full items-center justify-center bg-mauve-dark-2"
        style={{
          perspective: "1000px",
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      >
        <motion.div
          drag={isCarouselActive ? "x" : false}
          className="relative flex h-full origin-center cursor-grab justify-center active:cursor-grabbing"
          style={{
            transform,
            rotateY: rotation,
            width: cylinderWidth,
            transformStyle: "preserve-3d",
          }}
          onDrag={(_, info) =>
            isCarouselActive &&
            rotation.set(rotation.get() + info.offset.x * 0.05)
          }
          onDragEnd={(_, info) =>
            isCarouselActive &&
            controls.start({
              rotateY: rotation.get() + info.velocity.x * 0.05,
              transition: {
                type: "spring",
                stiffness: 100,
                damping: 30,
                mass: 0.1,
              },
            })
          }
          animate={controls}
        >
          {cards.map((facility, i) => (
            <motion.div
              key={`key-${facility.slug}-${i}`}
              className="absolute flex h-full origin-center items-center justify-center rounded-xl bg-white p-2 shadow-lg"
              style={{
                width: `${faceWidth}px`,
                transform: `rotateY(${i * (360 / faceCount)}deg) translateZ(${radius}px)`,
              }}
              onClick={() => handleClick(facility.image, i)}
            >
              <div className="flex flex-col items-center">
                <motion.img
                  src={facility.image}
                  alt={facility.name}
                  layoutId={`img-${facility.image}`}
                  className="pointer-events-none w-full rounded-xl object-cover aspect-square mb-2"
                  initial={{ filter: "blur(4px)" }}
                  layout="position"
                  animate={{ filter: "blur(0px)" }}
                  transition={transition}
                />
                <div className="text-center">
                  <div className="font-bold text-base mb-1">{facility.name}</div>
                  <div className="text-xs text-gray-500 mb-1">{facility.type}</div>
                  <div className="text-xs text-gray-600">{facility.address}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    );
  }
);

function ThreeDFacilityCarousel() {
  const [activeImg, setActiveImg] = useState<string | null>(null);
  const [isCarouselActive, setIsCarouselActive] = useState(true);
  const controls = useAnimation();
  const cards = useMemo(() => facilities, []);

  // 自動回転機能を追加
  useEffect(() => {
    if (isCarouselActive) {
      let rotationValue = 0;
      const interval = setInterval(() => {
        rotationValue += 60; // 60度ずつ回転
        controls.start({
          rotateY: rotationValue,
          transition: {
            duration: 2,
            ease: "easeInOut"
          }
        });
      }, 3000); // 3秒ごとに回転
      
      return () => clearInterval(interval);
    }
  }, [controls, isCarouselActive]);

  const [activeFacility, setActiveFacility] = useState<(typeof facilities)[0] | null>(null);
  
  const handleClick = (imgUrl: string, index: number) => {
    setActiveImg(imgUrl);
    setActiveFacility(facilities[index]);
    setIsCarouselActive(false);
    controls.stop();
  };

  const handleClose = () => {
    setActiveImg(null);
    setIsCarouselActive(true);
  };

  return (
    <motion.div layout className="relative">
      <AnimatePresence mode="sync">
        {activeImg && activeFacility && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            layoutId={`img-container-${activeImg}`}
            layout="position"
            onClick={handleClose}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-5 md:p-10"
            style={{ willChange: "opacity" }}
            transition={transitionOverlay}
          >
            <motion.div 
              className="bg-white rounded-xl p-6 max-w-2xl w-full shadow-2xl flex flex-col md:flex-row gap-6"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img
                layoutId={`img-${activeImg}`}
                src={activeImg}
                className="w-full md:w-1/2 rounded-lg shadow-lg object-cover aspect-square"
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: 0.2,
                  duration: 0.5,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                style={{ willChange: "transform" }}
              />
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <h3 className="text-2xl font-bold mb-3">{activeFacility.name}</h3>
                <p className="text-gray-600 mb-2 inline-block bg-gray-100 px-3 py-1 rounded-full text-sm">{activeFacility.type}</p>
                <div className="mt-4 space-y-3">
                  <p className="text-gray-700"><span className="font-semibold">住所:</span> {activeFacility.address}</p>
                  {activeFacility.tel && <p className="text-gray-700"><span className="font-semibold">電話番号:</span> {activeFacility.tel}</p>}
                  <p className="text-gray-700"><span className="font-semibold">定員:</span> {activeFacility.capacity}</p>
                  <Link to={`/facilities/${activeFacility.slug}`} className="inline-flex items-center mt-4 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-hover transition-colors">
                    詳細を見る
                    <ChevronRight className="ml-1 w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="relative h-[600px] w-full overflow-hidden">
        <FacilityCarousel
          handleClick={handleClick}
          controls={controls}
          cards={cards}
          isCarouselActive={isCarouselActive}
        />
      </div>
    </motion.div>
  );
}

export { ThreeDFacilityCarousel };
