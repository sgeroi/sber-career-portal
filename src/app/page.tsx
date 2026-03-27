import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import WorldsSection from '@/components/WorldsSection'
import CareerMirrorSection from '@/components/CareerMirrorSection'
import EcosystemMap from '@/components/EcosystemMap'
import VideoSection from '@/components/VideoSection'
import WrappedSection from '@/components/WrappedSection'
import FooterSection from '@/components/FooterSection'

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <WorldsSection />
      <CareerMirrorSection />
      <EcosystemMap />
      <VideoSection />
      <WrappedSection />
      <FooterSection />
    </>
  )
}
