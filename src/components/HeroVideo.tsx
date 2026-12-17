import React from 'react';

interface HeroVideoProps {
  desktopVideoUrl: string;
  mobileVideoUrl: string;
  posterUrl: string;
}

/**
 * Hero em vídeo de fundo em tela cheia.
 * Conforme especificação obrigatória: absolutamente nenhuma escrita, botão ou texto sobreposto na Hero.
 */
export const HeroVideo: React.FC<HeroVideoProps> = ({
  desktopVideoUrl,
  mobileVideoUrl,
  posterUrl,
}) => {
  return (
    <section
      aria-label="Apresentação em vídeo Depósito Baratão"
      className="w-full bg-[#061F49] overflow-hidden relative"
    >
      {/* Desktop Widescreen Video */}
      <video
        key={desktopVideoUrl}
        className="hidden md:block w-full aspect-video max-h-[820px] object-cover object-center"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={posterUrl}
      >
        <source src={desktopVideoUrl} type="video/mp4" />
      </video>

      {/* Mobile Vertical-Optimized Video */}
      <video
        key={mobileVideoUrl}
        className="block md:hidden w-full aspect-[9/12] max-h-[500px] object-cover object-center"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={posterUrl}
      >
        <source src={mobileVideoUrl} type="video/mp4" />
      </video>
    </section>
  );
};
