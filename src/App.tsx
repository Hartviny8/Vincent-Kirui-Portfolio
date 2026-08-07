import { useState, useEffect } from 'react';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Certifications } from './components/Certifications';
import { Testimonials } from './components/Testimonials';
import { TechStackGrid } from './components/TechStackGrid';
import { Statistics } from './components/Statistics';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { AiAssistantWidget } from './components/AiAssistantWidget';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [cursorEnabled, setCursorEnabled] = useState(true);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [isDark]);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Scroll Progress Indicator */}
      <ScrollProgressBar />

      {/* Custom Trailing Cursor */}
      <CustomCursor enabled={cursorEnabled} />

      {/* Floating Glass Navigation Bar */}
      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark(!isDark)}
        cursorEnabled={cursorEnabled}
        onToggleCursor={() => setCursorEnabled(!cursorEnabled)}
        onOpenResume={() => setResumeModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          isDark={isDark}
          onOpenResume={() => setResumeModalOpen(true)}
        />

        {/* 2. About Me Section */}
        <About isDark={isDark} />

        {/* 3. Skills Matrix Section */}
        <Skills isDark={isDark} />

        {/* 4. Services Offered */}
        <Services isDark={isDark} />

        {/* 5. Featured Production Projects */}
        <Projects isDark={isDark} />

        {/* 6. Experience & Education Timeline */}
        <ExperienceTimeline isDark={isDark} />

        {/* 7. Industry Certifications */}
        <Certifications isDark={isDark} />

        {/* 8. Testimonials & Endorsements */}
        <Testimonials isDark={isDark} />

        {/* 9. Interactive Tech Stack Grid */}
        <TechStackGrid isDark={isDark} />

        {/* 10. Animated Statistics Counter */}
        <Statistics isDark={isDark} />

        {/* 11. Contact Form & Direct Links */}
        <Contact isDark={isDark} />
      </main>

      {/* 12. Footer */}
      <Footer
        isDark={isDark}
        onOpenResume={() => setResumeModalOpen(true)}
      />

      {/* Interactive CV / Resume Viewer Modal */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        isDark={isDark}
      />

      {/* Floating AI Recruiter Assistant Widget */}
      <AiAssistantWidget isDark={isDark} />
    </div>
  );
}
