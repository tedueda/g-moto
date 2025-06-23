import React from 'react';
import { motion } from 'framer-motion';

interface HandwrittenTextProps {
  text: string;
  className?: string;
}

const HandwrittenText: React.FC<HandwrittenTextProps> = ({ text, className = '' }) => {
  // テキストを文字ごとに分割
  const characters = text.split('');
  
  // 文字のアニメーション設定
  const charVariants = {
    hidden: { opacity: 0, pathLength: 0 },
    visible: (i: number) => ({
      opacity: 1,
      pathLength: 1,
      transition: {
        pathLength: { 
          delay: i * 0.1, 
          type: "spring" as const, 
          duration: 1, 
          bounce: 0 
        },
        opacity: { 
          delay: i * 0.1, 
          duration: 0.2 
        }
      }
    })
  };

  return (
    <div className={className}>
      {characters.map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          className="inline-block"
          custom={index}
          initial="hidden"
          animate="visible"
          variants={charVariants}
          style={{
            display: 'inline-block',
            fontFamily: "'Noto Serif JP', serif",
            fontWeight: 'bold',
            WebkitTextStroke: '0.5px transparent',
            textShadow: '0px 0px 1px rgba(255, 255, 255, 0.5)',
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </div>
  );
};

export default HandwrittenText;
