import React, { useState, useRef } from 'react';
import {
  Plus,
  Trash2,
  Download,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Type,
  Image as ImageIcon,
  Settings,
  Palette,
  Code,
  RotateCcw,
  Upload,
  X,
  Check,
  Loader2
} from 'lucide-react';
import { SlideData } from './types';
import { INITIAL_SLIDE } from './constants';
import { SlideCanvas } from './components/SlideCanvas';
import * as htmlToImage from 'html-to-image';

// CSS Snippets
const CSS_SNIPPETS = [
  { name: 'تدرج لوني', code: '.slide-highlight { background: linear-gradient(135deg, #2563EB 0%, #8B5CF6 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }' },
  { name: 'خلفية ضبابية', code: '.poster-root { background: linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 100%) !important; }' },
  { name: 'بطاقات زجاجية', code: '.point-card { background: rgba(255,255,255,0.7); backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.9); }' },
  { name: 'صورة دائرية', code: '.footer-image-container { border-radius: 999px !important; width: 200px !important; height: 200px !important; margin: 0 auto; }' },
  { name: 'ألوان باستيل', code: '.poster-root { background: linear-gradient(135deg, #F0FDF4 0%, #ECFDF5 100%) !important; }' },
  { name: 'وضع داكن', code: '.poster-root { background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%) !important; } .slide-title, .slide-subtitle { color: #F1F5F9 !important; } .point-card { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.2); }' }
];

// Theme Presets - Al-Tajer Digital
const PRESET_THEMES = [
  { name: 'التاجر الأزرق', primary: '#2563EB', secondary: '#8B5CF6', bg: '#FFFFFF', text: '#0F172A' },
  { name: 'النعناع المنعش', primary: '#10B981', secondary: '#2563EB', bg: '#F8FAFC', text: '#0F172A' },
  { name: 'البرتقالي الحيوي', primary: '#F97316', secondary: '#FBBF24', bg: '#FFFFFF', text: '#0F172A' },
  { name: 'البنفسجي الفاخر', primary: '#7C3AED', secondary: '#EC4899', bg: '#F8FAFC', text: '#0F172A' },
  { name: 'الأزرق السماوي', primary: '#0EA5E9', secondary: '#6366F1', bg: '#FFFFFF', text: '#0F172A' },
  { name: 'الوردي الناعم', primary: '#EC4899', secondary: '#F472B6', bg: '#FDF2F8', text: '#0F172A' },
  { name: 'الأخضر الطبيعي', primary: '#22C55E', secondary: '#10B981', bg: '#F0FDF4', text: '#0F172A' },
  { name: 'الكحلي الرسمي', primary: '#1E40AF', secondary: '#3B82F6', bg: '#FFFFFF', text: '#0F172A' }
];

// Preset Logos
const PRESET_LOGOS = [
  { id: 'logo-1', src: '/logooo/logo-1.png', name: 'شعار 1' },
  { id: 'logo-2', src: '/logooo/logo-2.png', name: 'شعار 2' },
  { id: 'logo-3', src: '/logooo/logo-3.png', name: 'شعار 3' },
  { id: 'logo-4', src: '/logooo/logo-4.png', name: 'شعار 4' }
];

const App: React.FC = () => {
  const [slides, setSlides] = useState<SlideData[]>([{ ...INITIAL_SLIDE }]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [activeTab, setActiveTab] = useState<'text' | 'design' | 'custom'>('text');
  const logoInputRef = useRef<HTMLInputElement>(null);

  const currentSlide = slides[currentIndex];

  const updateSlide = (updates: Partial<SlideData>) => {
    const newSlides = [...slides];
    newSlides[currentIndex] = { ...currentSlide, ...updates };
    setSlides(newSlides);
  };

  const addSlide = () => {
    const newSlide = { ...INITIAL_SLIDE, id: Date.now().toString() };
    setSlides([...slides, newSlide]);
    setCurrentIndex(slides.length);
  };

  const removeSlide = (index: number) => {
    if (slides.length <= 1) return;
    const newSlides = slides.filter((_, i) => i !== index);
    setSlides(newSlides);
    setCurrentIndex(Math.max(0, index - 1));
  };

  const applySnippet = (code: string) => {
    const currentCss = currentSlide.customCss || '';
    updateSlide({ customCss: currentCss + '\n' + code });
  };

  const applyTheme = (theme: typeof PRESET_THEMES[0]) => {
    updateSlide({
      primaryColor: theme.primary,
      secondaryColor: theme.secondary,
      backgroundColor: theme.bg,
      textColor: theme.text
    });
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateSlide({ logoUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = async () => {
    const element = document.getElementById(`slide-export-container-${currentSlide.id}`);
    if (!element) return;

    setIsExporting(true);
    try {
      const dataUrl = await htmlToImage.toPng(element, {
        pixelRatio: 3,
        cacheBust: true,
        style: { transform: 'scale(1)', transformOrigin: 'top left' }
      });

      const link = document.createElement('a');
      link.download = `slide-${currentIndex + 1}-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Export failed:", error);
      alert("فشل تصدير الصورة");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="app-container font-tajawal" dir="rtl">

      {/* Sidebar */}
      <aside className="sidebar">
        
        {/* Tabs Header */}
        <div className="tabs-header">
          {[
            { id: 'text', icon: Type, label: 'النصوص' },
            { id: 'design', icon: Palette, label: 'التصميم' },
            { id: 'custom', icon: Code, label: 'تخصيص' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            >
              <tab.icon size={18} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="tab-content">

          {/* TEXT TAB */}
          {activeTab === 'text' && (
            <div className="text-section">
              <h3 className="section-title">تعديل النصوص</h3>
              <div className="input-group">
                <div>
                  <label className="input-label">العنوان الرئيسي</label>
                  <input 
                    type="text" 
                    value={currentSlide.header} 
                    onChange={(e) => updateSlide({ header: e.target.value })} 
                    className="text-input" 
                  />
                </div>
                <div>
                  <label className="input-label">الكلمة المميزة</label>
                  <input 
                    type="text" 
                    value={currentSlide.highlightedHeader} 
                    onChange={(e) => updateSlide({ highlightedHeader: e.target.value })} 
                    className="text-input" 
                  />
                </div>
                <div>
                  <label className="input-label">العنوان الفرعي</label>
                  <input 
                    type="text" 
                    value={currentSlide.subHeader} 
                    onChange={(e) => updateSlide({ subHeader: e.target.value })} 
                    className="text-input" 
                  />
                </div>
              </div>
            </div>
          )}

          {/* DESIGN TAB */}
          {activeTab === 'design' && (
            <div className="design-section">
              
              {/* Themes */}
              <div>
                <h3 className="subsection-title">الثيمات الجاهزة</h3>
                <div className="theme-grid">
                  {PRESET_THEMES.map((theme) => (
                    <button
                      key={theme.name}
                      onClick={() => applyTheme(theme)}
                      className={`theme-card ${currentSlide.primaryColor === theme.primary ? 'active' : ''}`}
                    >
                      <div className="theme-colors">
                        <div className="theme-dots">
                          <div className="theme-dot" style={{ backgroundColor: theme.primary }} />
                          <div className="theme-dot" style={{ backgroundColor: theme.secondary }} />
                        </div>
                        {currentSlide.primaryColor === theme.primary && <Check size={14} />}
                      </div>
                      <span className="theme-name">{theme.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Pickers */}
              <div className="color-section">
                <h3 className="subsection-title">تخصيص الألوان</h3>
                <div className="color-grid">
                  {[
                    { label: 'الأساسي', key: 'primaryColor' },
                    { label: 'الثانوي', key: 'secondaryColor' },
                    { label: 'الخلفية', key: 'backgroundColor' },
                    { label: 'النصوص', key: 'textColor' }
                  ].map(({ label, key }) => (
                    <div key={label} className="color-input-group">
                      <label className="color-label">{label}</label>
                      <div className="color-picker-wrapper">
                        <input 
                          type="color" 
                          value={currentSlide[key as keyof SlideData] as string} 
                          onChange={(e) => updateSlide({ [key]: e.target.value })} 
                          className="color-picker" 
                        />
                        <span className="color-value">
                          {(currentSlide[key as keyof SlideData] as string).toUpperCase()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Logo Upload */}
              <div className="logo-section">
                <label className="logo-label">شعارك الخاص</label>
                
                <div className="preset-logos-grid">
                  {PRESET_LOGOS.map((logo) => (
                    <button
                      key={logo.id}
                      onClick={() => updateSlide({ logoUrl: logo.src })}
                      className={`preset-logo-card ${currentSlide.logoUrl === logo.src ? 'active' : ''}`}
                      title={logo.name}
                    >
                      <img src={logo.src} alt={logo.name} className="preset-logo-image" />
                      {currentSlide.logoUrl === logo.src && (
                        <div className="preset-logo-check"><Check size={12} /></div>
                      )}
                    </button>
                  ))}
                </div>

                <div className="logo-divider"><span>أو</span></div>

                <div className="logo-container">
                  {currentSlide.logoUrl && !PRESET_LOGOS.find(l => l.src === currentSlide.logoUrl) ? (
                    <div className="logo-preview">
                      <img src={currentSlide.logoUrl} className="logo-image" alt="Logo" />
                      <button onClick={() => updateSlide({ logoUrl: undefined })} className="logo-delete">
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <button onClick={() => logoInputRef.current?.click()} className="logo-upload">
                      <Plus size={20} />
                      <span>رفع شعار</span>
                    </button>
                  )}
                  <input type="file" ref={logoInputRef} onChange={handleLogoUpload} accept="image/*" className="logo-input" />
                </div>
              </div>
            </div>
          )}

          {/* CUSTOM TAB */}
          {activeTab === 'custom' && (
            <div className="custom-section">
              <div>
                <h3 className="subsection-title">قوالب جاهزة</h3>
                <div className="snippet-grid">
                  {CSS_SNIPPETS.map((snippet) => (
                    <button
                      key={snippet.name}
                      onClick={() => applySnippet(snippet.code)}
                      className="snippet-button"
                    >
                      <span className="snippet-plus">+</span>
                      {snippet.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="css-editor-section">
                <h3 className="subsection-title">محرر CSS</h3>
                <textarea
                  value={currentSlide.customCss || ''}
                  onChange={(e) => updateSlide({ customCss: e.target.value })}
                  placeholder=".poster-root { ... }"
                  className="css-editor"
                  dir="ltr"
                />
                <button
                  onClick={() => updateSlide({ customCss: '' })}
                  className="css-reset"
                >
                  <RotateCcw size={12} /> إعادة تعيين
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Download Button */}
        <div className="download-section">
          <button onClick={handleDownload} disabled={isExporting} className="download-button">
            {isExporting ? <Loader2 className="spinner" size={18} /> : <Download size={18} />}
            {isExporting ? 'جاري التصدير...' : 'تحميل الشريحة'}
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="workspace">
        
        {/* Background Gradients */}
        <div className="workspace-bg-top" />
        <div className="workspace-bg-bottom" />

        {/* Slide Controls */}
        <div className="slide-controls">
          <div className="slide-indicator">
            <span className="slide-label">شريحة {currentIndex + 1}</span>
            <div className="slide-dots">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`slide-dot ${currentIndex === i ? 'active' : ''}`}
                />
              ))}
              <button onClick={addSlide} className="slide-add">
                <Plus size={12} />
              </button>
            </div>
          </div>
          <button onClick={() => removeSlide(currentIndex)} className="slide-delete">
            <Trash2 size={16} />
          </button>
        </div>

        {/* Preview Container */}
        <div className="preview-container">
          
          {/* Navigation Arrows */}
          <button 
            onClick={() => setCurrentIndex(p => Math.max(0, p - 1))} 
            disabled={currentIndex === 0} 
            className="nav-arrow prev"
          >
            <ChevronRight size={20} />
          </button>
          
          <button 
            onClick={() => setCurrentIndex(p => Math.min(slides.length - 1, p + 1))} 
            disabled={currentIndex === slides.length - 1} 
            className="nav-arrow next"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Slide Canvas */}
          <div className="slide-canvas">
            <SlideCanvas data={currentSlide} onUpdate={updateSlide} />
          </div>
        </div>

        {/* Footer Info */}
        <p className="workspace-footer">
          1080 × 1920 • جودة عالية • {isExporting ? 'جاري المعالجة...' : 'جاهز للتصدير'}
        </p>
      </main>
    </div>
  );
};

export default App;
