import dynamic from 'next/dynamic'
import Hero from '@/sections/Hero.jsx'
import GroundDivider from '@/components/GroundDivider.jsx'
import LatestArticleLink from '@/components/LatestArticleLink.jsx'
import SiteNav from '@/components/SiteNav.jsx'
import EarlierProjectsSection from '@/sections/EarlierProjectsSection.jsx'
import ArticlesSection from '@/sections/ArticlesSection.jsx'
import { personJsonLd, jsonLd } from '@/site'

const TechSection = dynamic(() => import('@/sections/TechSection.jsx'))
const LetterMorphSection = dynamic(() => import('@/sections/LetterMorphSection.jsx'))
const ProjectsSection = dynamic(() => import('@/sections/ProjectsSection.jsx'))
const AgentSection = dynamic(() => import('@/sections/AgentSection.jsx'))
const FooterSection = dynamic(() => import('@/sections/FooterSection.jsx'))

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(personJsonLd)} />
      <SiteNav />
      <LatestArticleLink />
      <Hero />
      <GroundDivider /> 
      <TechSection />
      <LetterMorphSection />
      <GroundDivider />
      <ProjectsSection />
      <GroundDivider />
      <EarlierProjectsSection />
      <ArticlesSection />
      <GroundDivider />
      <AgentSection />
      <GroundDivider />
      <FooterSection />
    </>
  )
}
