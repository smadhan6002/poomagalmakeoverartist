import React, {useState} from 'react';
import {MoveHorizontal} from 'lucide-react';
import {ASSETS} from '../data/siteData';
import {ImageWithFallback} from './ImageWithFallback';

interface BeforeAfterSliderProps {
  title?: string;
  caption?: string;
  darkSurface?: boolean;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  title = 'Luminous Bridal Skin Finish',
  caption = 'Drag to compare soft natural hydration prep with luminous HD bridal artistry (Illustrative Preview).',
  darkSurface = true,
}) => {
  const [position, setPosition] = useState(52);

  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#C6A16B]/30 bg-[#302522] select-none">
        {/* After Layer (Full Luminous Artistry) */}
        <ImageWithFallback
          src={ASSETS.bridalGlamCloseup}
          alt="After luminous HD bridal makeup artistry"
          className="w-full h-full object-cover object-top"
        />

        {/* Before Layer (Soft Natural Prep Preview via subtle desaturation & diffused natural tone) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{clipPath: `inset(0 ${100 - position}% 0 0)`}}
        >
          <img
            src={ASSETS.bridalGlamCloseup}
            alt="Bare skin preparation before makeup application"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top filter saturate-[0.62] contrast-[0.9] brightness-[0.96]"
          />
          <div className="absolute inset-0 bg-[#E9D9CB]/20 mix-blend-soft-light pointer-events-none" />
        </div>

        {/* Labels */}
        <span className="absolute bottom-3 left-3 bg-[#302522]/85 text-[#FFFCF8] px-3 py-1 text-[11px] font-medium tracking-wide">
          Skin Prep (Preview)
        </span>
        <span className="absolute bottom-3 right-3 bg-[#FFFCF8]/92 text-[#302522] px-3 py-1 text-[11px] font-medium tracking-wide">
          Luminous Artistry
        </span>

        {/* Divider Line & Handle */}
        <div
          className="absolute top-0 bottom-0 w-px bg-[#FFFCF8] shadow-sm pointer-events-none"
          style={{left: `${position}%`}}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FFFCF8] text-[#302522] border border-[#C6A16B] shadow-md flex items-center justify-center">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>

        {/* Accessible Range Input Overlay */}
        <input
          type="range"
          min={10}
          max={90}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Compare before and after makeup finish"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p
          className={`font-serif text-xl ${
            darkSurface ? 'text-[#FFFCF8]' : 'text-[#302522]'
          }`}
        >
          {title}
        </p>
        <p
          className={`text-xs ${
            darkSurface ? 'text-[#E9D9CB]/80' : 'text-[#5C4D48]'
          }`}
        >
          {caption}
        </p>
      </div>
    </div>
  );
};
