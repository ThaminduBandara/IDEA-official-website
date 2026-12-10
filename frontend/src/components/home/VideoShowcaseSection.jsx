import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  Play, Pause, Volume2, VolumeX, Flame,
  ArrowRight, Maximize2, CheckCircle2, PhoneCall
} from 'lucide-react';
import { sanityClient, MOBILE_KITCHEN_AD_QUERY } from '../../sanityClient';

export function VideoShowcaseSection({ onContentLoaded }) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isInView, setIsInView] = useState(false);

  // Live Sanity Data
  const [adData, setAdData] = useState(null);

  useEffect(() => {
    sanityClient
      .fetch(MOBILE_KITCHEN_AD_QUERY)
      .then((data) => {
        if (data) setAdData(data);
      })
      .catch((err) => console.error('Error fetching mobile kitchen ad from Sanity:', err))
      .finally(() => {
        onContentLoaded?.('mobileKitchen');
      });
  }, [onContentLoaded]);

  // Resilient fallback values matching current design
  const badge = adData?.badge || 'Product Spotlight • නවතම ජංගම මුළුතැන්ගෙය';
  const mainHeadline = adData?.mainHeadline || 'The All-New Mobile Kitchen';
  const subHeadline =
    adData?.subHeadline ||
    'Indoor & Outdoor 2-Burner Clean Biomass Kitchen. Zero smoke, cuts firewood expenses by 50%, and cooks anywhere with portable ease.';
  const videoSrc = adData?.videoFileUrl || adData?.externalVideoUrl || '/videos/idea-documentary.mp4';
  const posterImg = adData?.posterImageUrl || null;
  const productBadge = adData?.productBadge || 'Heavy-Duty Double Burner Design';
  const productTitle = adData?.productTitle || 'Cook Clean, Cook Anywhere';
  const productDescription =
    adData?.productDescription ||
    'The IDEA Mobile Kitchen (ජංගම මුළුතැන්ගෙය) combines traditional clay pot cooking with modern thermal efficiency. Engineered with high-retention refractory chambers and a built-in smoke chimney, you can prepare meals indoors without smoke or outdoors in the garden.';
  const sellingPoints =
    adData?.sellingPoints && adData.sellingPoints.length > 0
      ? adData.sellingPoints
      : [
          {
            title: 'Dual Burner Efficiency',
            description: 'Cook two clay pots simultaneously while saving 50%+ on fuelwood expenses.',
          },
          {
            title: 'Smoke-Free Indoors',
            description: 'Flue pipe directs smoke outside, protecting your family’s respiratory health.',
          },
          {
            title: 'Portable & Weatherproof',
            description: 'Easily moved between indoor kitchen, garden, verandah, or small restaurant.',
          },
          {
            title: 'National Delivery',
            description: 'Delivered directly to homes and institutions across all 25 districts in Sri Lanka.',
          },
        ];
  const hotlineLabel = adData?.hotlineLabel || 'Direct Inquiries & Orders Hotline';
  const hotlineNumber = adData?.hotlineNumber || '076 601 3396';
  const hotlineSubtext =
    adData?.hotlineSubtext || 'Call or WhatsApp our team for pricing, specifications & islandwide delivery.';
  const callButtonText = adData?.callButtonText || 'Call Now';
  const inquireButtonText = adData?.inquireButtonText || 'Inquire Online';

  // Highlight the product name with a single, restrained brand color.
  const renderHeadline = (headline) => {
    if (!headline) return null;
    const parts = headline.split(/(Mobile Kitchen|ජංගම මුළුතැන්ගෙය)/i);
    if (parts.length > 1) {
      return (
        <>
          {parts[0]}
          <span className="text-[#00684a]">
            {parts[1]}
          </span>
          {parts.slice(2).join('')}
        </>
      );
    }
    return headline;
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!videoRef.current) return;

        if (entry.isIntersecting) {
          setIsInView(true);
          videoRef.current.muted = isMuted;
          videoRef.current.play()
            .then(() => setIsPlaying(true))
            .catch((err) => {
              console.warn('Scroll autoplay blocked by browser policy:', err);
            });
        } else {
          setIsInView(false);
          videoRef.current.pause();
          setIsPlaying(false);
        }
      },
      {
        threshold: 0.25,
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [isMuted]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const toggleSound = (e) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleFullscreen = (e) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    } else if (videoRef.current.webkitRequestFullscreen) {
      videoRef.current.webkitRequestFullscreen();
    }
  };

  const cleanPhone = hotlineNumber.replace(/\s+/g, '');

  return (
    <section 
      ref={containerRef}
      className="relative w-full py-16 sm:py-24 bg-slate-50 text-slate-900 overflow-hidden border-b border-slate-200"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#00684a]">
            {badge}
          </div>

          <h2 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {renderHeadline(mainHeadline)}
          </h2>

          <p className="max-w-2xl mx-auto text-slate-600 text-base sm:text-lg leading-relaxed">
            {subHeadline}
          </p>
        </div>

        {/* Advertisement Split Layout: Portrait Video on Left, Feature Spotlight on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Portrait Video Player Showcase (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-xs sm:max-w-sm rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-black group">
              
              <div className="relative w-full aspect-9/16 bg-black flex items-center justify-center">
                {/* HTML5 Video Element */}
                <video
                  ref={videoRef}
                  src={videoSrc}
                  poster={posterImg}
                  muted={isMuted}
                  loop
                  playsInline
                  preload="metadata"
                  onClick={togglePlay}
                  className="w-full h-full object-cover bg-black cursor-pointer"
                >
                  Your browser does not support HTML5 video streaming.
                </video>

                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30 pointer-events-none" />

                {/* Top Status Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 text-white text-[11px] font-medium">
                    <span className={`w-2 h-2 rounded-full ${isInView && isPlaying ? 'bg-emerald-400' : 'bg-slate-400'}`}></span>
                    <span>{isInView && isPlaying ? 'Autoplaying' : 'Scroll to Play'}</span>
                  </span>

                  <span className="px-2.5 py-1 rounded-full bg-black/70 text-white text-[11px] font-medium">
                    HD Video
                  </span>
                </div>

                {/* Center Play/Pause Indicator (when paused) */}
                {!isPlaying && (
                  <div 
                    onClick={togglePlay}
                    className="absolute inset-0 flex items-center justify-center bg-black/40 cursor-pointer z-10"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#00684a] text-white flex items-center justify-center shadow-md hover:bg-[#00563d] active:scale-95 transition-all">
                      <Play className="w-7 h-7 fill-current ml-1 text-white" />
                    </div>
                  </div>
                )}

                {/* Bottom Sound & Control Pill */}
                <div className="absolute bottom-4 left-3 right-3 flex items-center justify-between gap-2 z-20">
                  <button
                    onClick={togglePlay}
                    className="p-2 rounded-lg bg-black/70 hover:bg-black/90 text-white transition-colors flex items-center justify-center cursor-pointer"
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                  </button>

                  <button
                    onClick={toggleSound}
                    className={`flex-1 py-2 px-3 rounded-lg border transition-colors flex items-center justify-center gap-1.5 text-xs font-semibold cursor-pointer ${
                      isMuted
                        ? 'bg-white/95 border-white text-slate-800 hover:bg-white'
                        : 'bg-[#00684a] border-[#00684a] text-white hover:bg-[#00563d]'
                    }`}
                  >
                    {isMuted ? (
                      <>
                        <VolumeX className="w-4 h-4" />
                        <span>Tap to Unmute Audio</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-4 h-4" />
                        <span>Audio Playing</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleFullscreen}
                    className="p-2 rounded-lg bg-black/70 hover:bg-black/90 text-white transition-colors flex items-center justify-center cursor-pointer"
                    aria-label="Fullscreen"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Commercial Product Advertisement & Order Callout (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-50 text-[#00684a] border border-emerald-100 text-xs font-semibold">
                <Flame className="w-4 h-4" />
                <span>{productBadge}</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                {productTitle}
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {productDescription}
              </p>
            </div>

            {/* Feature Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {sellingPoints.map((point, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5 shadow-sm">
                  <div className="flex items-center gap-2 text-slate-800 font-semibold text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#00684a] shrink-0" />
                    <span>{point.title}</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Order Hotline Box */}
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-5">
              <div className="space-y-1 text-center sm:text-left">
                <span className="text-xs font-bold text-[#00684a] uppercase tracking-wide block">
                  {hotlineLabel}
                </span>
                <a 
                  href={`tel:${cleanPhone}`} 
                  className="text-3xl sm:text-4xl font-extrabold text-slate-900 hover:text-[#00684a] transition-colors inline-flex items-center gap-2"
                >
                  <PhoneCall className="w-6 h-6 text-[#00684a]" />
                  <span>{hotlineNumber}</span>
                </a>
                <p className="text-xs text-slate-600">
                  {hotlineSubtext}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
                <a
                  href={`tel:${cleanPhone}`}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#00684a] hover:bg-[#00563d] text-white font-semibold text-sm rounded-lg transition-colors cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>{callButtonText}</span>
                </a>
                <Link
                  to="/contact"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-semibold text-sm rounded-lg transition-colors cursor-pointer"
                >
                  <span>{inquireButtonText}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default VideoShowcaseSection;
