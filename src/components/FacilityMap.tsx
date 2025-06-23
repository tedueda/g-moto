import React, { useEffect, useRef } from 'react';

interface FacilityMapProps {
  address: string;
  title: string;
  lat: number;
  lng: number;
}

const FacilityMap: React.FC<FacilityMapProps> = ({ address, title, lat, lng }) => {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Google Maps の埋め込みコードを生成
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3320.9449790242916!2d135.67816205757893!3d34.8254673958563!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60011b89ad0fb505%3A0xfab45c5fe2515d59!2z44CSNTczLTExNjIg5aSn6Ziq5bqc5p6a5pa55biC55Sw5Y-j77yT5LiB55uu77yU4oiS77yRIOODquODj-ODl-ODqeOCpOODieaemuaWuQ!5e0!3m2!1sja!2sjp!4v1750583046467!5m2!1sja!2sjp`;
    iframe.width = '100%';
    iframe.height = '100%';
    iframe.style.border = '0';
    iframe.allowFullscreen = true;
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.title = title;

    // 既存の子要素をクリアして新しい iframe を追加
    if (mapRef.current) {
      mapRef.current.innerHTML = '';
      mapRef.current.appendChild(iframe);
    }
  }, [address, title, lat, lng]);

  return <div ref={mapRef} className="w-full h-full"></div>;
};

export default FacilityMap;
