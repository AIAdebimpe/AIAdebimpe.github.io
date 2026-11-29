import HeroSection from '../components/home/HeroSection'
import HighlightsSection from '../components/home/HighlightsSection'
import ExpertiseSection from '../components/home/ExpertiseSection'
import FeaturedResearch from '../components/home/FeaturedResearch'
import FeaturedProjects from '../components/home/FeaturedProjects'
import CallToAction from '../components/home/CallToAction'

export default function Home() {
  return (
    <>
      <HeroSection />
      <HighlightsSection />
      <ExpertiseSection />
      <FeaturedResearch />
      <FeaturedProjects />
      <CallToAction />
    </>
  )
}