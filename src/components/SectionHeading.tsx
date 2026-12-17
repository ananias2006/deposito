import React from 'react';

interface SectionHeadingProps {
  title: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ title }) => {
  return (
    <div className="flex items-center justify-center gap-4 mb-7 md:mb-9">
      <span className="h-[2px] w-8 sm:w-14 bg-[#F58220] shrink-0" aria-hidden="true" />
      <h2 className="font-display font-extrabold text-xl sm:text-2xl tracking-wide text-[#061F49] uppercase text-center">
        {title}
      </h2>
      <span className="h-[2px] w-8 sm:w-14 bg-[#F58220] shrink-0" aria-hidden="true" />
    </div>
  );
};
