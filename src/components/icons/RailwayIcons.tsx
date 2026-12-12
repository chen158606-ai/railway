import React, { useId } from 'react';
import { MissionId } from '../../types/mission';

/** Vintage Railway Emblem Logo (spoked locomotive wheel + rail wings) */
export const RailwayLogoIcon: React.FC<{ className?: string }> = ({
  className = 'w-6 h-6',
}) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="16" cy="16" r="10.5" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="16" cy="16" r="3" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M16 5.5V13M16 19V26.5M5.5 16H13M19 16H26.5M8.6 8.6L13.8 13.8M18.2 18.2L23.4 23.4M23.4 8.6L18.2 13.8M13.8 18.2L8.6 23.4"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <path
      d="M2 13H6M2 16H5M26 13H30M27 16H30"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

/** Gold Commemorative Header Badge Icon */
export const GoldMedalIcon: React.FC<{ className?: string }> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="10" r="6.5" fill="#D8A25B" stroke="#8A6126" strokeWidth="1.4" />
    <circle cx="12" cy="10" r="4" stroke="#FFF8EB" strokeWidth="1" strokeDasharray="2 1.5" />
    <path d="M9 15.5L7.5 22L12 19.5L16.5 22L15 15.5" fill="#B92E20" stroke="#7A1D13" strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);

/** Zone Specific Icons matching design files 02-12:
 * 01 Bathhouse: 3 wavy steam lines + horizontal oval bath
 * 02 Canteen: 3-compartment bento box (large left, 2 stacked right)
 * 03 Material Lab: 3 stacked isometric tilted sheets with curled top corner
 * 04 General Office: document sheet with lines + circular 「章」 seal
 * 05 Diesel Workshop: factory with tall left chimney, 2 sawtooth peaks, 3 windows
 */
export const ZoneIcon: React.FC<{
  missionId: MissionId;
  className?: string;
  tone?: 'onGreen' | 'onLockedBadge';
}> = ({ missionId, className = 'w-6 h-6', tone = 'onGreen' }) => {
  const rawId = useId();
  const maskId = `bento-${rawId.replace(/:/g, '')}`;
  const detailColor = tone === 'onLockedBadge' ? '#8A8A8A' : '#627D60';

  switch (missionId) {
    case '01':
      // 員工澡堂：三道波浪蒸氣 + 橫向橢圓大浴池
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M10.8 14.2C9.8 13.1 9.8 12.1 10.8 11C11.8 9.9 11.8 8.9 10.8 7.8"
            stroke={tone === 'onLockedBadge' ? '#828282' : '#FFFFFF'}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M16 13.4C15 12.3 15 11.3 16 10.2C17 9.1 17 8.1 16 7"
            stroke={tone === 'onLockedBadge' ? '#828282' : '#FFFFFF'}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M21.2 14.2C20.2 13.1 20.2 12.1 21.2 11C22.2 9.9 22.2 8.9 21.2 7.8"
            stroke={tone === 'onLockedBadge' ? '#828282' : '#FFFFFF'}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <ellipse
            cx="16"
            cy="21.5"
            rx="10.2"
            ry="4.8"
            fill={tone === 'onLockedBadge' ? '#DFDFDF' : 'rgba(255,255,255,0.12)'}
            stroke="#FFFFFF"
            strokeWidth="2.4"
          />
        </svg>
      );
    case '02':
      // 員工餐廳：三格便當盒（左大格＋右上下兩小格）
      if (tone === 'onLockedBadge') {
        return (
          <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
            <rect x="4.5" y="7.5" width="23" height="17" rx="3" fill="#FFFFFF" />
            <rect x="7" y="10" width="10.2" height="12" rx="1" fill="#E3E3E3" />
            <rect x="18.6" y="10" width="6.4" height="5.3" rx="0.9" fill="#AEAEAE" />
            <rect x="18.6" y="16.7" width="6.4" height="5.3" rx="0.9" fill="#AEAEAE" />
          </svg>
        );
      }
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <defs>
            <mask id={maskId}>
              <rect x="0" y="0" width="32" height="32" fill="white" />
              <rect x="7" y="10" width="10.2" height="12" rx="1" fill="black" />
              <rect x="18.6" y="10" width="6.4" height="5.3" rx="0.9" fill="black" />
              <rect x="18.6" y="16.7" width="6.4" height="5.3" rx="0.9" fill="black" />
            </mask>
          </defs>
          <rect
            x="4.5"
            y="7.5"
            width="23"
            height="17"
            rx="3"
            fill="#FFFFFF"
            mask={`url(#${maskId})`}
          />
        </svg>
      );
    case '03':
      // 材料試驗所：三層斜疊材料片（最上層右上角微翹）
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          {/* Bottom sheet */}
          <path
            d="M6.2 21.4L16 25.6L25.8 21.4L16 17.2L6.2 21.4Z"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Middle sheet */}
          <path
            d="M6.2 17.2L16 21.4L25.8 17.2L16 13L6.2 17.2Z"
            fill={tone === 'onLockedBadge' ? '#BDBDBD' : '#627D60'}
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Top sheet with curled corner */}
          <path
            d="M6.2 12.8L16 17L24.2 13.4C25.5 12.8 26 11.4 25.8 9.8C23.5 9.2 19.6 7.8 16.2 6.2C15.9 7.8 15 9.1 13.2 9.9L6.2 12.8Z"
            fill={tone === 'onLockedBadge' ? '#D6D6D6' : 'rgba(255,255,255,0.24)'}
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case '04':
      // 總辦公室：公文文件與圓形「章」字印記
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="7" y="4.5" width="18" height="23" rx="1.4" fill="#FFFFFF" />
          <path
            d="M9.8 8.3H13.6M9.8 11.1H15.2M9.8 14.3H21.2M9.8 17.1H20.6M9.8 19.9H18.4"
            stroke={detailColor}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle
            cx="20.2"
            cy="23.2"
            r="3.1"
            stroke={detailColor}
            strokeWidth="1.15"
          />
          <text
            x="20.2"
            y="24.5"
            textAnchor="middle"
            fontSize="3.8"
            fontWeight="700"
            fill={detailColor}
            fontFamily="Noto Sans TC, sans-serif"
          >
            章
          </text>
        </svg>
      );
    case '05':
      // 柴電工廠：左側高煙囪＋雙鋸齒廠房屋頂＋三格窗戶
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M5.5 24.5V8.5H9.6V14.8L16.8 10.6V14.8L25.5 10.2V24.5H5.5Z"
            fill="#FFFFFF"
          />
          <rect x="8.2" y="19.2" width="2.8" height="2.8" rx="0.3" fill={detailColor} />
          <rect x="14.2" y="19.2" width="2.8" height="2.8" rx="0.3" fill={detailColor} />
          <rect x="20.2" y="19.2" width="2.8" height="2.8" rx="0.3" fill={detailColor} />
        </svg>
      );
  }
};

/** Commemorative Circular Stamp Badge (Locked vs Unlocked) matching design files 02-07 */
export const BadgeEmblem: React.FC<{
  missionId: MissionId;
  unlocked: boolean;
  size?: 'sm' | 'md' | 'lg';
}> = ({ missionId, unlocked, size = 'md' }) => {
  const sizeClass =
    size === 'sm' ? 'w-12 h-12' : size === 'lg' ? 'w-24 h-24' : 'w-[62px] h-[62px]';
  const iconClass =
    size === 'sm' ? 'w-6 h-6' : size === 'lg' ? 'w-12 h-12' : 'w-8 h-8';

  const bgColor = unlocked ? '#627D60' : '#BDBDBD';
  const outerRingColor = unlocked ? '#D8A25B' : '#969696';

  return (
    <div
      className={`relative rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${sizeClass}`}
      style={{
        backgroundColor: bgColor,
        boxShadow: unlocked
          ? '0 2px 6px rgba(98,125,96,0.28), inset 0 0 0 2.5px #D8A25B'
          : `inset 0 0 0 2.5px ${outerRingColor}`,
      }}
    >
      {/* Crisp white dashed inner stamp circle */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <circle
          cx="50"
          cy="50"
          r="39"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeDasharray="4.5 4.2"
        />
      </svg>

      <ZoneIcon
        missionId={missionId}
        className={`relative z-10 ${iconClass}`}
        tone={unlocked ? 'onGreen' : 'onLockedBadge'}
      />

      {unlocked && size !== 'sm' && (
        <span
          className="absolute -bottom-0.5 -right-0.5 z-20 w-4 h-4 rounded-full bg-[#D8A25B] text-[#302D28] flex items-center justify-center text-[9px] font-bold border border-[#F5F0E8]"
          aria-hidden="true"
        >
          ★
        </span>
      )}
    </div>
  );
};
