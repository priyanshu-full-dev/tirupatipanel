import AudioGuideSection from '../components/AudioGuideSection.jsx'
import FeaturesSection from '../components/FeaturesSection.jsx'
import HelpCenterSection from '../components/HelpCenterSection.jsx'
import HeroSection from '../components/HeroSection.jsx'
import LiveFeedsMarquee from '../components/LiveFeedsMarquee.jsx'
import PanelsSection from '../components/PanelsSection.jsx'
import ShowcaseSection from '../components/ShowcaseSection.jsx'

export default function Home({ selectedCategory, onSelectCategory, onOpenContact }) {
  return (
    <main className="relative">
      <HeroSection onOpenContact={onOpenContact} />
      <LiveFeedsMarquee />
      <PanelsSection
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
        onGetPanel={onOpenContact}
      />
      <ShowcaseSection onOpenContact={onOpenContact} />
      <FeaturesSection />
      <AudioGuideSection />
      <HelpCenterSection />
    </main>
  )
}
