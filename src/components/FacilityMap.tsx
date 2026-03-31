import React from 'react';

interface FacilityMapProps {
  address: string;
  title?: string;
  lat?: number;
  lng?: number;
  slug?: string;
}

const mapEmbedUrls: { [key: string]: string } = {
  kureha: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1968.980026464531!2d135.42137803511977!3d34.82275987111196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6000f0cdbca95da7%3A0x4889a6b913b8c067!2z44CSNTYzLTAwNDcg5aSn6Ziq5bqc5rGg55Sw5biC5a6k55S677yX4oiS77yT!5e0!3m2!1sja!2sjp!4v1774861210756!5m2!1sja!2sjp',
};

const FacilityMap: React.FC<FacilityMapProps> = ({ address, title, slug }) => {
  const embedUrl = slug ? mapEmbedUrls[slug] : undefined;

  if (embedUrl) {
    return (
      <div className="w-full h-full">
        <iframe
          src={embedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={title || `${address}の地図`}
        />
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gray-200 rounded-lg overflow-hidden">
      <div className="w-full h-full flex items-center justify-center text-gray-600">
        <div className="text-center">
          <p className="font-semibold mb-2">地図</p>
          <p className="text-sm">{address}</p>
        </div>
      </div>
    </div>
  );
};

export default FacilityMap;
