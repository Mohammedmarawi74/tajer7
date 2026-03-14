import React from 'react';
import { SlideData } from '../types';
import { IconRenderer } from './IconRenderer';

interface SlideCanvasProps {
  data: SlideData;
  onUpdate: (data: Partial<SlideData>) => void;
}

export const SlideCanvas: React.FC<SlideCanvasProps> = ({ data }) => {
  const safeId = data.id.replace(/[^a-zA-Z0-9]/g, '');
  const slideIdClass = `slide-${safeId}`;

  return (
    <div
      id={`slide-export-container-${data.id}`}
      className={`poster-root ${slideIdClass}`}
      dir="rtl"
      style={{ 
        backgroundColor: data.backgroundColor,
        fontFamily: "'Tajawal', 'Cairo', sans-serif",
      }}
    >
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800;900&family=Cairo:wght@400;600;700;900&display=swap');
          
          .${slideIdClass} {
            --primary: ${data.primaryColor};
            --secondary: ${data.secondaryColor};
            --text: ${data.textColor};
          }
          
          .${slideIdClass} .slide-title {
            color: var(--text);
            font-weight: 800;
            font-size: 26px;
            line-height: 1.4;
          }
          
          .${slideIdClass} .slide-highlight {
            background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            font-weight: 900;
            font-size: 36px;
            line-height: 1.3;
          }
          
          .${slideIdClass} .slide-subtitle {
            color: #64748B;
            font-weight: 400;
            font-size: 14px;
            line-height: 1.6;
          }
          
          .${slideIdClass} .point-card {
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(12px);
            border-radius: 24px;
            border: 1px solid rgba(226, 232, 240, 0.8);
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
            transition: all 0.3s ease;
          }
          
          .${slideIdClass} .point-card:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
          }
          
          .${slideIdClass} .point-icon-wrapper {
            width: 48px;
            height: 48px;
            border-radius: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, var(--primary)15, var(--secondary)15);
          }
          
          .${slideIdClass} .point-icon {
            color: var(--primary);
          }
          
          .${slideIdClass} .point-text {
            color: var(--text);
            font-weight: 600;
            font-size: 13px;
            line-height: 1.5;
          }
          
          .${slideIdClass} .footer-image-container {
            border-radius: 28px;
            overflow: hidden;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
          }
          
          .${slideIdClass} .brand-badge {
            background: linear-gradient(135deg, var(--primary), var(--secondary));
            border-radius: 16px;
          }
          
          ${data.customCss || ''}
        `}
      </style>

      {/* Background Gradient Ornaments */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-10"
          style={{ background: `radial-gradient(circle, ${data.primaryColor} 0%, transparent 70%)` }}
        />
        <div 
          className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full opacity-10"
          style={{ background: `radial-gradient(circle, ${data.secondaryColor} 0%, transparent 70%)` }}
        />
      </div>

      {/* Logo Badge */}
      {data.logoUrl && (
        <div className="absolute top-5 left-5 z-20 w-12 h-12 bg-white rounded-2xl shadow-lg flex items-center justify-center p-2 border border-gray-100">
          <img src={data.logoUrl} alt="Logo" className="w-full h-full object-contain" crossOrigin="anonymous" />
        </div>
      )}

      {/* Main Content Container */}
      <div className="relative z-10 w-full h-full flex flex-col px-6 py-8">
        
        {/* Header Section */}
        <div className="text-center mb-6">
          <h1 className="slide-title mb-2">
            {data.header}
          </h1>
          <h2 className="slide-highlight mb-4">
            {data.highlightedHeader}
          </h2>
          
          {/* Decorative Line + Subtitle */}
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="w-10 h-0.5 rounded-full" style={{ background: `linear-gradient(90deg, transparent, ${data.primaryColor}40)` }} />
            <p className="slide-subtitle">{data.subHeader}</p>
            <div className="w-10 h-0.5 rounded-full" style={{ background: `linear-gradient(90deg, transparent, ${data.primaryColor}40)` }} />
          </div>
        </div>

        {/* Points Grid */}
        <div className="grid grid-cols-2 gap-3 flex-1 content-start px-1">
          {data.points.map((point, idx) => (
            <div key={point.id} className="point-card p-4 flex flex-col items-center justify-center gap-3">
              <div className="point-icon-wrapper">
                <IconRenderer name={point.icon} size={24} strokeWidth={2.5} className="point-icon" />
              </div>
              <p className="point-text text-center">{point.title}</p>
            </div>
          ))}
        </div>

        {/* Footer Section */}
        <div className="mt-6 space-y-4">
          {/* Footer Image */}
          <div className="footer-image-container h-36 w-full">
            <img
              src={data.footerImage}
              alt="Footer"
              crossOrigin="anonymous"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Brand Bar */}
          <div className="flex items-center justify-between bg-white/80 backdrop-blur-sm rounded-2xl px-4 py-3 border border-gray-100">
            <div className="flex items-center gap-2">
              <div 
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${data.primaryColor}20, ${data.secondaryColor}20)` }}
              >
                <IconRenderer name="Zap" size={16} strokeWidth={3} className="point-icon" />
              </div>
              <span className="font-bold text-sm" style={{ color: data.primaryColor }}>ريف Reef</span>
            </div>
            
            <div className="flex gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <div className="w-3.5 h-3.5 rounded bg-gray-300" />
              </div>
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <div className="w-3.5 h-3.5 rounded bg-gray-300" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
