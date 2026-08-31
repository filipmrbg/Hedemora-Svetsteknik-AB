import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  Phone,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  TrainTrack,
  Disc,
  Wrench,
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import Button from '../components/Button';
import CTABanner from '../components/CTABanner';
import ReviewCard from '../components/ReviewCard';
import SocialBanner from '../components/SocialBanner';
import ProjectsGallery from '../components/ProjectsGallery';
import FAQAccordion from '../components/FAQAccordion';
import CallModal from '../components/CallModal';
import TypewriterText from '../components/TypewriterText';
import { ServiceIcon } from '../components/ServiceIcons';
import { usePageTitle } from '../hooks/usePageTitle';
import services, { ServiceItem } from '../data/services';
import images from '../data/images';

const container: React.CSSProperties = {
  maxWidth: 'var(--container-max)',
  margin: '0 auto',
  padding: '0 clamp(20px, 5vw, 40px)',
};

const homeFaqItems = [
  {
    question: 'Kostar det något att få en offert?',
    answer: 'Nej, vi erbjuder alltid kostnadsfria offerter och teknisk rådgivning helt utan förbindelser.',
  },
  {
    question: 'Vilka svetsmetoder och material arbetar ni med?',
    answer: 'Vi behärskar TIG-svetsning, MIG/MAG och manuell metallbågsvetsning (MMA) i olegerat konstruktionsstål, rostfritt, syrafast stål samt aluminium.',
  },
  {
    question: 'Vad innebär ISO 3834-2 och EN 1090 EXC3/EXC4?',
    answer: 'Det är internationella och europeiska kvalitetsstandarder för svetsning av bärande stålkonstruktioner och tryckkärl. Vi bistår med allt från svetsprocedurer (WPS/WPQR) och svetsansvar till fullständig certifiering.',
  },
  {
    question: 'Utför ni mobila svetsarbeten på plats hos kund?',
    answer: 'Ja, vi utför både tillverkning i verkstaden i Hedemora och mobila svetsuppdrag på plats hos industrier och vid spåranläggningar i hela Dalarna och Mellansverige.',
  },
  {
    question: 'Hur snabbt kan ni ta er an akuta reparationer?',
    answer: 'Vid akuta maskinhaverier eller driftstopp på industrier och spåranläggningar prioriterar vi snabb insats för att minimera produktionsbortfall.',
  },
];

export default function Home() {
  usePageTitle(
    'Hedemora Svetsteknik AB | Industrisvetsning, Järnväg & Kvalitetssäkring',
    'Kvalificerad industrisvetsning, järnvägssvetsning, kvalitetssäkring enligt ISO 3834-2 & EN 1090 samt fälgrenovering i Hedemora och Dalarna.'
  );

  const heroBgRef = useRef<HTMLDivElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [isCallModalOpen, setIsCallModalOpen] = useState(false);
  const [isHeroLoaded, setIsHeroLoaded] = useState(false);
  const [activeServiceIndex, setActiveServiceIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setIsHeroLoaded(true), 60);
    return () => clearTimeout(timer);
  }, []);

  const switchTab = (index: number) => {
    if (index === activeTab || phase !== 'visible') return;
    setActiveTab(index);
    setPhase('exiting');
    setTimeout(() => {
      setDisplayedTab(index);
      setPhase('entering');
      setTimeout(() => setPhase('visible'), 400);
    }, 120);
  };

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (heroBgRef.current) {
            heroBgRef.current.style.transform = `translate3d(0, ${window.scrollY * 0.5}px, 0)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;

    const attemptPlay = () => {
      if (!video) return;
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      const promise = video.play();
      if (promise !== undefined) {
        promise.catch(() => {});
      }
    };

    attemptPlay();

    const events = ['loadedmetadata', 'loadeddata', 'canplay', 'canplaythrough', 'playing'];
    events.forEach((event) => video.addEventListener(event, attemptPlay));

    const unlockPlay = () => {
      if (video && video.paused) {
        attemptPlay();
      }
    };

    window.addEventListener('touchstart', unlockPlay, { passive: true });
    window.addEventListener('touchend', unlockPlay, { passive: true });
    window.addEventListener('scroll', unlockPlay, { passive: true });
    window.addEventListener('click', unlockPlay, { passive: true });

    return () => {
      events.forEach((event) => video.removeEventListener(event, attemptPlay));
      window.removeEventListener('touchstart', unlockPlay);
      window.removeEventListener('touchend', unlockPlay);
      window.removeEventListener('scroll', unlockPlay);
      window.removeEventListener('click', unlockPlay);
    };
  }, []);

  return (
    <main style={{ fontFamily: 'var(--font-family)' }}>

      {/* ── SECTION 1: HERO ─────────────────────────────────────── */}
      <section style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        paddingTop: '120px',
        paddingBottom: '80px',
        boxSizing: 'border-box',
        background: '#0b1120',
      }}>
        {/* Parallax Background Video */}
        <div
          ref={heroBgRef}
          style={{
            position: 'absolute',
            inset: '-20% 0',
            zIndex: 0,
            willChange: 'transform',
          }}
        >
          <video
            ref={heroVideoRef}
            src="https://d8j0ntlcm91z4.cloudfront.net/user_3G5LlmMYORSdAk8SxzXrK2S0Is5/hf_20260830_134656_4919953f-76ff-47f4-b027-4706e16df600.mp4"
            preload="auto"
            autoPlay
            loop
            muted
            playsInline
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
            }}
          >
            <source src="https://d8j0ntlcm91z4.cloudfront.net/user_3G5LlmMYORSdAk8SxzXrK2S0Is5/hf_20260830_134656_4919953f-76ff-47f4-b027-4706e16df600.mp4" type="video/mp4" />
            <source src="/hero-welding-bg.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Dark overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.85) 0%, rgba(15, 23, 42, 0.72) 50%, rgba(15, 23, 42, 0.92) 100%)',
          zIndex: 1,
        }} />

        <div style={{ ...container, position: 'relative', zIndex: 2, width: '100%', display: 'flex', justifyContent: 'flex-start' }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            textAlign: 'left',
            maxWidth: '740px',
            margin: '0',
            paddingTop: '60px',
            paddingBottom: '40px',
          }}>
            {/* Top Location Line */}
            <div className="hero-fade-item hero-fade-sub">
              <span
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  fontSize: 'clamp(0.74rem, 1.2vw, 0.86rem)',
                  fontWeight: 800,
                  color: 'var(--color-primary)',
                  display: 'block',
                  marginBottom: '14px',
                }}
              >
                SVETSTEKNIK & SMIDE I HEDEMORA
              </span>
            </div>

            {/* Huge Bold Headline with 120 FPS Silk-Smooth Reveal Mask */}
            <h1
              style={{
                fontFamily: "'Outfit', sans-serif",
                color: '#ffffff',
                fontSize: 'clamp(2.8rem, 6.5vw, 5.2rem)',
                fontWeight: 900,
                lineHeight: 1.02,
                textTransform: 'uppercase',
                letterSpacing: '-0.01em',
                margin: '0 0 24px 0',
                textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
              }}
            >
              <span className="hero-reveal-line">
                <span className="hero-reveal-inner hero-delay-1">
                  HEDEMORA
                </span>
              </span>
              <span className="hero-reveal-line">
                <span className="hero-reveal-inner hero-delay-2" style={{ color: 'var(--color-primary)' }}>
                  SVETSTEKNIK AB
                </span>
              </span>
            </h1>

            {/* Subtitle / Description */}
            <div className="hero-fade-item hero-fade-desc">
              <p
                style={{
                  fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif",
                  color: 'rgba(255, 255, 255, 0.9)',
                  fontSize: 'clamp(1rem, 1.8vw, 1.18rem)',
                  lineHeight: 1.65,
                  maxWidth: '620px',
                  margin: '0 0 36px 0',
                  textShadow: '0 1px 8px rgba(0, 0, 0, 0.6)',
                  fontWeight: 400,
                  borderLeft: '2px solid var(--color-primary)',
                  paddingLeft: '16px',
                }}
              >
                Högkvalitativ industrisvetsning, certifierad licenssvetsning och järnvägsunderhåll i Hedemora och hela Dalarna. Vi kombinerar gediget hantverk med modern teknik för resultat som håller i generationer.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="hero-fade-item hero-fade-buttons">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  flexWrap: 'wrap',
                  marginBottom: '36px',
                }}
              >
                <Button variant="primary" size="lg" href="/offert">
                  Få kostnadsfri offert <ArrowRight size={18} />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  href="tel:022539180"
                  onClick={(e) => {
                    if (window.innerWidth > 768) {
                      e.preventDefault();
                      setIsCallModalOpen(true);
                    }
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <Phone size={18} />
                    Ring 0225-391 80
                  </span>
                </Button>
              </div>
            </div>

            {/* Trust Points Row */}
            <div className="hero-fade-item hero-fade-trust">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'clamp(14px, 3vw, 24px)',
                  flexWrap: 'wrap',
                  paddingTop: '20px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.15)',
                }}
              >
                {[
                  'SS-EN ISO 9606 Licensierad',
                  'ISO 3834-2 Kvalitetssäkrad',
                  'EN 1090 EXC3 & EXC4',
                  'Jour & Fältservice',
                ].map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'rgba(255, 255, 255, 0.85)', fontSize: '0.85rem', fontWeight: 600 }}>
                    <CheckCircle2 size={15} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CALL MODAL POPUP ────────────────────────────────────── */}
      <CallModal
        isOpen={isCallModalOpen}
        onClose={() => setIsCallModalOpen(false)}
      />

      {/* ── SECTION 2: VÅRA TJÄNSTER (CLEAN VISUAL 4-CARD GRID WITH FIXED PARALLAX BG) ── */}
      <section
        id="tjanster"
        className="svc-parallax-section"
        style={{
          position: 'relative',
          padding: 'clamp(80px, 10vw, 120px) 0',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          backgroundImage: `linear-gradient(180deg, rgba(11, 17, 32, 0.94) 0%, rgba(15, 23, 42, 0.88) 50%, rgba(11, 17, 32, 0.96) 100%), url('/services-parallax-bg.jpg')`,
          backgroundAttachment: 'fixed',
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div style={container}>
          {/* Section Header */}
          <div style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: '44px',
            flexWrap: 'wrap',
            gap: '20px',
          }}>
            <ScrollReveal animation="fade-up">
              <span style={{
                color: 'var(--color-primary)',
                fontWeight: 800,
                fontSize: '0.82rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '10px',
                fontFamily: "'Outfit', sans-serif",
              }}>
                Våra Tjänster
              </span>
              <h2 style={{
                color: '#ffffff',
                fontWeight: 900,
                fontSize: 'clamp(2rem, 3.8vw, 2.8rem)',
                letterSpacing: '-0.025em',
                lineHeight: 1.15,
                margin: 0,
                textTransform: 'uppercase',
                fontFamily: "'Outfit', sans-serif",
              }}>
                Kvalificerat hantverk & industriell expertis
              </h2>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={80}>
              <Link
                to="/tjanster"
                style={{
                  color: 'rgba(255, 255, 255, 0.85)',
                  textDecoration: 'none',
                  fontSize: '0.92rem',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontFamily: "'Outfit', sans-serif",
                  padding: '10px 20px',
                  borderRadius: '999px',
                  background: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(245, 158, 11, 0.15)';
                  e.currentTarget.style.borderColor = 'rgba(245, 158, 11, 0.4)';
                  e.currentTarget.style.color = '#ffffff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.06)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                  e.currentTarget.style.color = 'rgba(255, 255, 255, 0.85)';
                }}
              >
                <span>Alla våra tjänster</span>
                <ArrowRight size={16} color="var(--color-primary)" />
              </Link>
            </ScrollReveal>
          </div>

          {/* 4 Clean, Stunning Full-Bleed Cards without People */}
          <div className="svc-clean-grid">
            {[
              {
                slug: 'industrisvetsning',
                title: 'Industrisvetsning',
                desc: 'Kvalificerad licenssvetsning i stål, rostfritt och aluminium. Tryckkärl, rörledningar och bärande stålkonstruktioner.',
                image: '/service-industrisvetsning.jpg',
                href: '/tjanster#industrisvetsning',
              },
              {
                slug: 'jarnvagssvetsning',
                title: 'Järnvägssvetsning',
                desc: 'Skarv- och påläggssvetsning av räl och spårväxlar, slipersbyten och felavhjälpning med behörig SOS-spårpersonal.',
                image: '/service-jarnvagssvetsning.jpg',
                href: '/tjanster#jarnvagssvetsning',
              },
              {
                slug: 'kvalitetssakring',
                title: 'Kvalitetssäkring & Svetsansvar',
                desc: 'Certifierad svetsansvarig (IWS/EWS), upprättande av WPS/WPQR svetsdatablad och stöd inför certifiering och revision.',
                image: '/service-kvalitetssakring.jpg',
                href: '/tjanster#kvalitetssakring',
              },
              {
                slug: 'falgrenovering',
                title: 'Däck- & Fälgrenovering',
                desc: 'TIG-svetsning av spruckna aluminiumfälgar, hydraulisk riktning, CNC-plansvarvning och komplett däckservice.',
                image: '/service-falgrenovering.jpg',
                href: '/tjanster#falgrenovering',
              },
            ].map((svc, index) => (
              <ScrollReveal key={svc.slug} animation="fade-up" delay={index * 80} style={{ height: '100%' }}>
                <Link to={svc.href} className="svc-clean-card">
                  {/* Photo background */}
                  <img src={svc.image} alt={svc.title} className="svc-clean-card-img" />

                  {/* Dark gradient overlay */}
                  <div className="svc-clean-card-overlay" />

                  {/* Bottom: Content info */}
                  <div className="svc-clean-card-body">
                    <h3 className="svc-clean-card-title">{svc.title}</h3>
                    <p className="svc-clean-card-desc">{svc.desc}</p>
                    <div className="svc-clean-card-link">
                      <span>Läs mer</span>
                      <ArrowRight size={15} className="svc-clean-card-arrow" />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: OM HEDEMORA SVETSTEKNIK AB ─────────────── */}
      <section style={{ background: '#ffffff', padding: 'clamp(60px, 8vw, 100px) 0', borderTop: '1px solid #e2e8f0' }}>
        <div style={container}>
          <div className="two-col" style={{
            display: 'grid',
            gridTemplateColumns: 'clamp(280px, 35%, 400px) 1fr',
            gap: '60px',
            alignItems: 'center',
          }}>
            {/* Left: Company Image Card */}
            <ScrollReveal animation="fade-left" duration={0.8}>
              <div style={{
                position: 'relative',
                width: '100%',
                maxWidth: '440px',
                margin: '0 auto',
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 12px 36px rgba(15, 23, 42, 0.08)',
                border: '1px solid #e2e8f0',
                background: '#f8fafc',
                height: '380px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '16px',
              }}>
                <img
                  src={images.about.hero.url || '/about-us.jpg'}
                  alt="Hedemora Svetsteknik AB"
                  loading="eager"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: '16px',
                    display: 'block',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  }}
                />
              </div>
            </ScrollReveal>

            {/* Right: text */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <ScrollReveal animation="fade-right" duration={0.8}>
                <h2 style={{
                  color: 'var(--color-text-dark)',
                  fontWeight: 800,
                  fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                  lineHeight: 1.2,
                  margin: '0 0 14px 0',
                }}>
                  Er partner inom industrisvetsning & järnvägsteknik i Dalarna
                </h2>
              </ScrollReveal>
              <ScrollReveal animation="scale-x-left" delay={200} duration={0.6}>
                <span style={{ display: 'block', width: '60px', height: '3px', background: 'var(--color-primary)', borderRadius: '2px', margin: '0 0 24px' }} />
              </ScrollReveal>
              <ScrollReveal animation="fade-right" duration={0.8} delay={100}>
                <p style={{
                  color: 'var(--color-gray-600)',
                  fontSize: '1rem',
                  lineHeight: 1.75,
                  margin: '0 0 32px 0',
                }}>
                  Hedemora Svetsteknik AB drivs av Anton och erbjuder kvalificerade svetstjänster för industrin, certifierat järnvägsunderhåll samt konsultation inom kvalitetssäkringssystem ISO 3834-2 och EN 1090 (EXC3 och EXC4). Med gedigen erfarenhet och strikt kvalitetsfokus säkerställer vi hållbara och godkända konstruktioner.
                </p>
              </ScrollReveal>
              <ScrollReveal animation="fade-right" duration={0.8} delay={200}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {[
                    'Licensierad industrisvetsning (TIG, MIG/MAG, MMA)',
                    'Specialistkompetens inom spår- och järnvägsunderhåll',
                    'Konsultation och svetsansvar för ISO 3834-2 & EN 1090 (EXC3/EXC4)',
                    'Lokal verkstad i Hedemora med mobila resurser i hela regionen',
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <CheckCircle2 size={24} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                      <span style={{ color: 'var(--color-text-dark)', fontWeight: 600, fontSize: '0.95rem' }}>
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
              <ScrollReveal animation="fade-right" duration={0.8} delay={250}>
                <div style={{ marginTop: '32px' }}>
                  <Button variant="dark" href="/om-oss">
                    Läs mer om oss
                  </Button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: REFERENSER / PROJEKT ──────────────────────── */}
      <ProjectsGallery />



      {/* ── SECTION 6: MID CTA ──────────────────────────────────── */}
      <section style={{
        position: 'relative',
        padding: 'clamp(50px, 7vw, 80px) 0',
        textAlign: 'center',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(/hero-main.webp)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(15,23,42,0.88)' }} />
        <div style={{ ...container, position: 'relative', zIndex: 1 }}>
          <ScrollReveal animation="scale-in">
            <h2 style={{
              color: 'var(--color-white)',
              fontWeight: 800,
              fontSize: 'clamp(1.8rem, 3vw, 2.6rem)',
              margin: '0 0 12px 0',
            }}>
              Behöver ni svetskompetens eller certifieringsstöd?
            </h2>
            <p style={{
              color: 'rgba(255,255,255,0.75)',
              fontSize: '1rem',
              margin: '0 0 32px 0',
              lineHeight: 1.7,
            }}>
              Vi återkopplar med prisförslag och rådgivning inom 24 timmar.
            </p>
            <Button variant="primary" size="lg" href="/offert">
              Begär offert
            </Button>
          </ScrollReveal>
        </div>
      </section>

      {/* ── SECTION 7: KUNDRECENSIONER ──────────────────────────── */}
      <section style={{ background: 'var(--color-light)', padding: 'clamp(60px, 8vw, 100px) 0' }}>
        <div style={container}>
          {/* Clean Authentic Split-Header */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '24px',
            marginBottom: '44px',
          }}>
            <div>
              <ScrollReveal animation="fade-right">
                <span style={{
                  color: 'var(--color-primary)',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '8px',
                }}>
                  Kundomdömen
                </span>
                <h2 style={{
                  color: 'var(--color-text-dark)',
                  fontWeight: 800,
                  fontSize: 'clamp(1.9rem, 3.4vw, 2.6rem)',
                  letterSpacing: '-0.025em',
                  margin: 0,
                  lineHeight: 1.2,
                }}>
                  Vad säger våra kunder?
                </h2>
              </ScrollReveal>
            </div>

            <div>
              <ScrollReveal animation="fade-left" delay={100}>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '0.92rem',
                  color: '#4b5563',
                  fontWeight: 500,
                  background: '#ffffff',
                  padding: '10px 18px',
                  borderRadius: '50px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 2px 8px rgba(15, 23, 42, 0.04)',
                }}>
                  <svg viewBox="0 0 24 24" width="18" height="18" style={{ flexShrink: 0 }}>
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.69a5.74 5.74 0 0 1-2.49 3.77v3.13h4.01c2.34-2.16 3.69-5.32 3.69-8.75z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.97-1.08 7.96-2.91l-4.01-3.13c-1.11.75-2.53 1.19-3.95 1.19-3.04 0-5.61-2.05-6.53-4.82H1.31v3.23A12 12 0 0 0 12 24z" />
                    <path fill="#FBBC05" d="M5.47 14.33A7.16 7.16 0 0 1 5 12c0-.8.14-1.58.39-2.33V6.44H1.31A11.96 11.96 0 0 0 0 12c0 2.05.52 4 1.31 5.67l4.16-3.34z" />
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.22 0 12 0A12 12 0 0 0 1.31 6.44l4.16 3.23a7.18 7.18 0 0 1 6.53-4.92z" />
                  </svg>
                  <span style={{ fontWeight: 700, color: '#111827' }}>5.0 / 5</span>
                  <div style={{ display: 'flex', gap: '2px' }}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={15} fill="#FBBC05" color="#FBBC05" />
                    ))}
                  </div>
                  <span style={{ color: 'var(--color-gray-600)', fontSize: '0.85rem' }}>(Omdömen i Dalarna)</span>
                </div>
              </ScrollReveal>
            </div>
          </div>

          <div className="reviews-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
          }}>
            {[
              {
                name: 'Johan E.',
                location: 'Hedemora',
                text: 'Hedemora Svetsteknik AB hjälpte oss med licenssvetsning av ett komplext rörsystem för vår processanläggning. Mycket noggrant utfört med fullständig spårbarhet, perfekta svetsfogar och snabb leverans.',
                stars: 5,
                date: 'för 2 veckor sedan',
                authorSub: 'Industrikund • Verifierat omdöme',
                avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120&h=120'
              },
              {
                name: 'Markus L.',
                location: 'Avesta',
                text: 'Vi anlitade Anton för svetsansvar och kvalitetsledning enligt EN 1090 EXC3. Oerhört kunnig och strukturerad – hjälpte oss genom hela processen med WPS:er och certifieringsstöd. Rekommenderas varmt!',
                stars: 5,
                date: 'för en månad sedan',
                authorSub: 'Tillverkningsindustri • 8 omdömen',
                avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120'
              },
              {
                name: 'Karin M.',
                location: 'Borlänge',
                text: 'Fick en sprucken och skev aluminiumfälg reparerad, svetsad och riktad i deras verkstad. Otroligt professionellt bemötande och fälgen blev som ny. Riktigt hantverk!',
                stars: 5,
                date: 'för 2 månader sedan',
                authorSub: 'Lokal guide • 14 omdömen',
                avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120&h=120'
              },
            ].map((review, i) => {
              const delay = i * 150;
              return (
                <ScrollReveal key={i} animation="fade-up" delay={delay}>
                  <ReviewCard review={review} />
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 8: VANLIGA FRÅGOR (FAQ) ─────────────────────── */}
      <section style={{
        background: '#0f172a',
        padding: 'clamp(70px, 9vw, 110px) 0',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Subtle decorative glow */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 85% 25%, rgba(245, 158, 11, 0.08) 0%, transparent 60%)',
          pointerEvents: 'none',
        }} />
        <div style={{ ...container, position: 'relative', zIndex: 1 }}>
          <FAQAccordion
            items={homeFaqItems}
            title="Vanliga frågor"
            subtitle="Här hittar du svar på vanliga frågor om våra svetstjänster, standarder och hur vi arbetar."
            buttonText="Kontakta oss direkt"
            buttonLink="/kontakt"
            dark={true}
          />
        </div>
      </section>

      {/* ── SOCIAL MEDIA BANNER ─────────────────────────────────── */}
      <SocialBanner />

      {/* ── SECTION 10: CTA BANNER ───────────────────────────────── */}
      <CTABanner />

      {/* ── COMPONENT STYLES ─────────────────────────────────────── */}
      <style>{`
        /* 120 FPS Ultra-Smooth Masked Hero Reveal */
        .hero-reveal-line {
          display: block;
          overflow: hidden;
          padding: 0.1em 0 0.08em 0;
          contain: paint;
        }
        .hero-reveal-line + .hero-reveal-line {
          margin-top: -0.1em;
        }
        .hero-reveal-inner {
          display: block;
          transform: translate3d(0, 110%, 0);
          opacity: 0;
          animation: heroSlideUpMask 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          will-change: transform, opacity;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          -webkit-font-smoothing: antialiased;
          transform-style: preserve-3d;
        }
        .hero-reveal-inner.hero-delay-1 {
          animation-delay: 0.1s;
        }
        .hero-reveal-inner.hero-delay-2 {
          animation-delay: 0.25s;
        }
        @keyframes heroSlideUpMask {
          0% {
            transform: translate3d(0, 110%, 0);
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          100% {
            transform: translate3d(0, 0, 0);
            opacity: 1;
          }
        }

        .hero-fade-item {
          opacity: 0;
          transform: translate3d(0, 18px, 0);
          will-change: transform, opacity;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          animation: heroFadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .hero-fade-sub {
          animation-delay: 0.05s;
        }
        .hero-fade-desc {
          animation-delay: 0.38s;
        }
        .hero-fade-buttons {
          animation-delay: 0.5s;
        }
        .hero-fade-trust {
          animation-delay: 0.62s;
        }

        @keyframes heroFadeIn {
          0% {
            opacity: 0;
            transform: translate3d(0, 18px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        /* ── CLEAN 4-CARD VISUAL GRID ── */
        .svc-clean-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .svc-clean-card {
          position: relative;
          height: 440px;
          border-radius: 14px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 28px 24px;
          text-decoration: none;
          box-sizing: border-box;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: #0f172a;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .svc-clean-card:hover {
          transform: translateY(-8px);
          border-color: rgba(245, 158, 11, 0.55);
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.45);
        }

        .svc-clean-card-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .svc-clean-card:hover .svc-clean-card-img {
          transform: scale(1.06);
        }

        .svc-clean-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(11, 17, 32, 0.12) 0%, rgba(11, 17, 32, 0.45) 40%, rgba(11, 17, 32, 0.95) 100%);
          transition: background 0.3s ease;
        }

        .svc-clean-card:hover .svc-clean-card-overlay {
          background: linear-gradient(180deg, rgba(11, 17, 32, 0.06) 0%, rgba(11, 17, 32, 0.4) 35%, rgba(11, 17, 32, 0.92) 100%);
        }

        .svc-clean-card-body {
          position: relative;
          z-index: 2;
        }

        .svc-clean-card-title {
          font-family: 'Outfit', sans-serif;
          font-size: 1.28rem;
          font-weight: 800;
          color: #ffffff;
          line-height: 1.25;
          margin: 0 0 8px 0;
          transition: color 0.2s ease;
        }

        .svc-clean-card:hover .svc-clean-card-title {
          color: #ffffff;
        }

        .svc-clean-card-desc {
          color: rgba(255, 255, 255, 0.75);
          font-size: 0.86rem;
          line-height: 1.55;
          margin: 0 0 16px 0;
        }

        .svc-clean-card-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: var(--color-primary);
          font-weight: 700;
          font-size: 0.88rem;
          font-family: 'Outfit', sans-serif;
          transition: gap 0.2s ease;
        }

        .svc-clean-card:hover .svc-clean-card-link {
          gap: 10px;
        }

        .svc-clean-card-arrow {
          transition: transform 0.25s ease;
        }

        .svc-clean-card:hover .svc-clean-card-arrow {
          transform: translateX(3px);
        }

        @media (max-width: 1080px) {
          .svc-clean-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .svc-clean-grid {
            grid-template-columns: 1fr;
          }
          .svc-clean-card {
            height: 380px;
          }
        }
        .steps-grid-wrapper {
          display: flex;
          align-items: flex-start;
          justify-content: center;
        }
        .review-card-el {
          background: var(--color-white);
          border: 1px solid #EDE8E0;
          border-radius: var(--border-radius-lg);
          padding: 28px 30px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }
        .review-card-el:hover {
          transform: translateY(-5px) rotate(-0.5deg);
          box-shadow: 0 16px 40px rgba(28,21,16,0.10);
        }
        @media (max-width: 1024px) {
          .reviews-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 768px) {
          .two-col { grid-template-columns: 1fr !important; gap: 32px !important; }
          .reviews-grid { grid-template-columns: 1fr !important; gap: 20px !important; }
        }
      `}</style>
    </main>
  );
}
