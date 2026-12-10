import { useCallback, useState } from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { ImpactSection } from '../components/home/ImpactSection';
import { VideoShowcaseSection } from '../components/home/VideoShowcaseSection';
import { FeaturedProjectsSection } from '../components/home/FeaturedProjectsSection';
import { LatestNewsSection } from '../components/home/LatestNewsSection';
import ideaLogo from '../assets/logo.png';

export function HomePage() {
  const [loadedSections, setLoadedSections] = useState({});
  const handleContentLoaded = useCallback((section) => {
    setLoadedSections((loaded) => (
      loaded[section] ? loaded : { ...loaded, [section]: true }
    ));
  }, []);
  const isLoading = Object.keys(loadedSections).length < 4;

  return (
    <div className="w-full min-h-screen bg-slate-50">
      {/* 1. High-Impact Sanity-Style Hero Section */}
      <HeroSection onContentLoaded={handleContentLoaded} />

      {/* 2. Impact Over the Years Statistics Counter Section */}
      <ImpactSection />

      {/* 3. Dedicated Mission in Action Video Showcase Spotlight */}
      <VideoShowcaseSection onContentLoaded={handleContentLoaded} />

      {/* 4. Featured Projects Interactive Card Grid */}
      <FeaturedProjectsSection onContentLoaded={handleContentLoaded} />

      {/* 5. Latest News & Events Section */}
      <LatestNewsSection onContentLoaded={handleContentLoaded} />

      {isLoading && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
          role="status"
          aria-live="polite"
          aria-label="Loading website content"
        >
          <img
            src={ideaLogo}
            alt="IDEA"
            className="h-20 w-20 animate-[spin_3s_linear_infinite] object-contain"
          />
        </div>
      )}
    </div>
  );
}

export default HomePage;
