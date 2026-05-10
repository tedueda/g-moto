import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#9DC841] text-white">
      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-[120px] h-[120px] rounded-lg flex items-center justify-center overflow-hidden">
                <img src="/images/store/logo01.png" alt="G・MOTOロゴ" className="object-contain w-full h-full" />
              </div>
              <div>
                <img src="/images/store/logo02.png" alt="株式会社G・MOTO" className="h-8 md:h-10 object-contain" />
                <div className="text-sm text-white mt-1">高齢者の自立支援パートナー</div>
              </div>
            </div>
            <p className="text-white mb-6 leading-relaxed">
              「昨日より今日、今日より明日」の思いを胸に、<br />
              地域のご高齢者が自信と笑顔を取り戻すお手伝いを続けています。
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-sm">大阪府大阪市都島区本通4-15-8</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary" />
                <span className="text-sm">06-1234-5678</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary" />
                <span className="text-sm">info@g-moto.co.jp</span>
              </div>
            </div>
          </div>

          {/* Site Map */}
          <div>
            <h3 className="text-lg font-semibold mb-4">サイトマップ</h3>
            <nav className="space-y-2">
              <Link to="/" className="block text-white hover:text-primary transition-colors">
                トップ
              </Link>
              <Link to="/company" className="block text-white hover:text-primary transition-colors">
                会社情報
              </Link>
              <Link to="/services" className="block text-white hover:text-primary transition-colors">
                事業紹介
              </Link>
              <Link to="/facilities" className="block text-white hover:text-primary transition-colors">
                施設案内
              </Link>
              <Link to="/contact" className="block text-white hover:text-primary transition-colors">
                お問い合わせ
              </Link>
              <Link to="/recruit" className="block text-white hover:text-primary transition-colors">
                採用情報
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">サービス</h3>
            <nav className="space-y-2">
              <Link to="/facilities/miyakojima" className="block text-white hover:text-primary transition-colors">
                都島本通り
              </Link>
              <Link to="/facilities/hirakata" className="block text-white hover:text-primary transition-colors">
                枚方
              </Link>
              <Link to="/facilities/tondabayashi" className="block text-white hover:text-primary transition-colors">
                富田林
              </Link>
              <Link to="/facilities/kureha" className="block text-white hover:text-primary transition-colors">
                リハビス呉服
              </Link>
              <Link to="/facilities/ikeda" className="block text-white hover:text-primary transition-colors">
                ケアプラン池田
              </Link>
            </nav>
            <div className="mt-6">
              <h4 className="text-sm font-semibold mb-3 text-white">フォローしてください</h4>
              <div className="flex space-x-3">
                <a href="#" aria-label="Twitter" className="text-white hover:text-primary transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" aria-label="Instagram" className="text-white hover:text-primary transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-green-400 text-center">
          <p className="text-white text-sm">
            © 2024 株式会社G・MOTO All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;