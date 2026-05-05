import { useState } from 'react'
import { WeddingProvider, useWedding } from './context/WeddingContext'
import Header from './components/Header'
import TabNav from './components/TabNav'
import KenteStrip from './components/KenteStrip'

import Overview from './tabs/Overview'
import Engagement from './tabs/Engagement'
import Announcement from './tabs/Announcement'
import KnockingCeremony from './tabs/KnockingCeremony'
import TraditionalWedding from './tabs/TraditionalWedding'
import WhiteWedding from './tabs/WhiteWedding'
import BridalParty from './tabs/BridalParty'
import PhotosVideo from './tabs/PhotosVideo'
import InspoBoard from './tabs/InspoBoard'
import Invitations from './tabs/Invitations'
import TikTokContent from './tabs/TikTokContent'

const TAB_MAP = {
  overview:     <Overview />,
  engagement:   <Engagement />,
  announcement: <Announcement />,
  knocking:     <KnockingCeremony />,
  traditional:  <TraditionalWedding />,
  white:        <WhiteWedding />,
  bridal:       <BridalParty />,
  photos:       <PhotosVideo />,
  inspo:        <InspoBoard />,
  invitations:  <Invitations />,
  tiktok:       <TikTokContent />,
}

function AppShell() {
  const [tab, setTab] = useState('overview')
  const { syncStatus } = useWedding()

  if (syncStatus === 'loading') {
    return (
      <div className="loading-screen">
        <div className="spinner" />
        <div className="loading-title">Our Wedding</div>
        <div className="loading-sub">Syncing your plans…</div>
      </div>
    )
  }

  const handleTabSelect = id => {
    setTab(id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app-wrapper">
      <Header />
      <KenteStrip />
      <TabNav active={tab} onSelect={handleTabSelect} />
      <main className="content" role="main">
        {TAB_MAP[tab]}
      </main>
    </div>
  )
}

export default function App() {
  return (
    <WeddingProvider>
      <AppShell />
    </WeddingProvider>
  )
}
