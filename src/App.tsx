/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MethodAndTanajSection from './components/MethodAndTanajSection';
import AlefBetLabSection from './components/AlefBetLabSection';
import HistoryAndYeshuaSection from './components/HistoryAndYeshuaSection';
import MishkanAndMitzvotSection from './components/MishkanAndMitzvotSection';
import PrayerAndParashotSection from './components/PrayerAndParashotSection';
import CatalogAndFooter from './components/CatalogAndFooter';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A0A0B] text-white selection:bg-[#3D8BFF]/35 selection:text-white">
        <Navbar />
        <main>
          <HeroSection />
          <MethodAndTanajSection />
          <AlefBetLabSection />
          <HistoryAndYeshuaSection />
          <MishkanAndMitzvotSection />
          <PrayerAndParashotSection />
          <CatalogAndFooter />
        </main>
      </div>
    </MotionConfig>
  );
}
