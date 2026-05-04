import Navbar from '@/components/layout/Navbar'
import HeroSection from '@/components/home/HeroSection'
import CollectionSection from '@/components/home/CollectionSection'
import ContactSection from '@/components/home/ContactSection'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <CollectionSection />
        <ContactSection />
      </main>
    </>
  )
}
