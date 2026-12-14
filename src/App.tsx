/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SkillsSection } from './components/SkillsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactFooter } from './components/ContactFooter';
import { ContactModal } from './components/ContactModal';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100">
      <Navbar onOpenContact={() => setContactOpen(true)} />

      <main>
        <HeroSection onOpenContact={() => setContactOpen(true)} />
        <SkillsSection />
        <AchievementsSection />
        <ProjectsSection />
      </main>

      <ContactFooter onOpenContact={() => setContactOpen(true)} />

      <ContactModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
