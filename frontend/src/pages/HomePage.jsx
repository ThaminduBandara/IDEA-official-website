import { useCallback, useState } from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { ImpactSection } from '../components/home/ImpactSection';
import { VideoShowcaseSection } from '../components/home/VideoShowcaseSection';
import { FeaturedProjectsSection } from '../components/home/FeaturedProjectsSection';
import { LatestNewsSection } from '../components/home/LatestNewsSection';
import { LoadingScreen } from '../components/common/LoadingScreen';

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

      {isLoading && <LoadingScreen />}
    </div>
  );
}

export default HomePage;
