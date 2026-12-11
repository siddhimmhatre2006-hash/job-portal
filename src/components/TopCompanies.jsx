import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Building2, BriefcaseBusiness, Code2, Landmark, Megaphone, Palette, Users } from 'lucide-react';
import googleLogo from '../assets/company-logos/google.svg';
import amazonLogo from '../assets/company-logos/amazon.svg';
import './TopCompanies.css';
import './TopCompaniesMotion.css';
import useInView from '../hooks/useInView';

const companies = [
  { name: 'Google', logo: 'google', color: '#4285f4', photo: 'photo-1486406146926-c627a92ad1ab', tagline: 'Build helpful technology for people everywhere.', tags: [['Technology', Code2], ['Internet', BriefcaseBusiness]], more: '+1' },
  { name: 'Microsoft', logo: 'microsoft', color: '#0078d4', photo: 'photo-1497366754035-f200968a6e72', tagline: 'Create products and tools that empower others.', tags: [['Technology', Code2], ['Cloud', BriefcaseBusiness]], more: '+1' },
  { name: 'Amazon', logo: 'amazon', color: '#232f3e', photo: 'photo-1497366216548-37526070297c', tagline: 'Invent and make everyday experiences better.', tags: [['E-commerce', BriefcaseBusiness], ['Cloud', Code2]], more: '+1' },
  { name: 'Infosys', logo: 'infosys', color: '#007cc3', photo: 'photo-1497366811353-6870744d04b2', tagline: 'Help businesses navigate digital change.', tags: [['IT Services', Code2], ['Consulting', Users]], more: '+1' },
  { name: 'TCS', logo: 'tcs', color: '#4d4dff', photo: 'photo-1486406146926-c627a92ad1ab', tagline: 'Work on technology that helps organizations grow.', tags: [['IT Services', Code2], ['Consulting', Users]], more: '+1' },
  { name: 'Accenture', logo: 'accenture', color: '#a100ff', photo: 'photo-1497366754035-f200968a6e72', tagline: 'Shape the future of business and technology.', tags: [['Consulting', Users], ['Technology', Code2]], more: '+1' },
  { name: 'Deloitte', logo: 'deloitte', color: '#176b45', photo: 'photo-1497366216548-37526070297c', tagline: 'Bring ideas and expertise to complex challenges.', tags: [['Consulting', Users], ['Finance', Landmark]], more: '+1' },
  { name: 'Goldman Sachs', logo: 'goldmansachs', color: '#6e9bc5', photo: 'photo-1497366811353-6870744d04b2', tagline: 'Explore careers across global financial services.', tags: [['Finance', Landmark], ['Technology', Code2]], more: '+1' },
  { name: 'Wipro', logo: 'wipro', color: '#5f2da8', photo: 'photo-1486406146926-c627a92ad1ab', tagline: 'Solve business challenges with technology and design.', tags: [['IT Services', Code2], ['Design', Palette]], more: '+1' },
  { name: 'IBM', logo: 'ibm', color: '#1261fe', photo: 'photo-1497366754035-f200968a6e72', tagline: 'Build expertise in technology, research, and services.', tags: [['Technology', Code2], ['Research', BriefcaseBusiness]], more: '+1' },
  { name: 'Apple', logo: 'apple', color: '#111111', photo: 'photo-1486406146926-c627a92ad1ab', tagline: 'Create products that enrich people’s everyday lives.', tags: [['Technology', Code2], ['Consumer products', BriefcaseBusiness]], more: '+1' },
  { name: 'Adobe', logo: 'adobe', color: '#ff0000', photo: 'photo-1497366754035-f200968a6e72', tagline: 'Build tools that help everyone create digital experiences.', tags: [['Technology', Code2], ['Design', Palette]], more: '+1' },
  { name: 'Meta', logo: 'meta', color: '#0866ff', photo: 'photo-1497366216548-37526070297c', tagline: 'Help people connect and build communities.', tags: [['Technology', Code2], ['Social media', Users]], more: '+1' },
];

function CompanyLogo({ company }) {
  const [source, setSource] = useState(0);
  const domains = {
    Google: 'google.com', Microsoft: 'microsoft.com', Amazon: 'amazon.com', Infosys: 'infosys.com',
    TCS: 'tcs.com', Accenture: 'accenture.com', Deloitte: 'deloitte.com', 'Goldman Sachs': 'goldmansachs.com',
    Wipro: 'wipro.com', IBM: 'ibm.com', Apple: 'apple.com', Adobe: 'adobe.com', Meta: 'meta.com',
  };
  const simpleIconUrl = `https://cdn.simpleicons.org/${company.logo}/${company.color.slice(1)}`;
  const faviconUrl = `https://www.google.com/s2/favicons?domain=${domains[company.name]}&sz=128`;
  const localLogo = company.name === 'Google' ? googleLogo : company.name === 'Amazon' ? amazonLogo : null;
  const logoSources = localLogo ? [localLogo, simpleIconUrl, faviconUrl] : [simpleIconUrl, faviconUrl];

  return <span className={`top-company-wordmark${company.name === 'Google' ? ' top-company-wordmark-google' : ''}`}>
    {source >= logoSources.length
      ? <span className="top-company-logo-fallback">{company.name}</span>
      : <img src={logoSources[source]} alt={`${company.name} logo`} loading="lazy" onError={() => setSource(current => current + 1)} />}
  </span>;
}

export default function TopCompanies() {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [sectionRef, sectionVisible] = useInView({ threshold: 0.1 });
  const [visibleCards, setVisibleCards] = useState(() => new Set());

  const syncActiveIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = [...track.querySelectorAll('.top-company-card')];
    if (!cards.length) return;
    const offset = track.getBoundingClientRect().left;
    let nearest = 0;
    let distance = Infinity;
    cards.forEach((card, index) => {
      const nextDistance = Math.abs(card.getBoundingClientRect().left - offset);
      if (nextDistance < distance) { nearest = index; distance = nextDistance; }
    });
    setActiveIndex(nearest);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    track.addEventListener('scroll', syncActiveIndex, { passive: true });
    window.addEventListener('resize', syncActiveIndex);
    return () => {
      track.removeEventListener('scroll', syncActiveIndex);
      window.removeEventListener('resize', syncActiveIndex);
    };
  }, [syncActiveIndex]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const cards = [...track.querySelectorAll('.top-company-card')];
    if (!('IntersectionObserver' in window)) {
      setVisibleCards(new Set(cards.map((_, index) => index)));
      return undefined;
    }
    const observer = new IntersectionObserver(entries => {
      setVisibleCards(current => {
        const next = new Set(current);
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const index = cards.indexOf(entry.target);
            if (index !== -1) next.add(index);
          }
        });
        return next;
      });
    }, { root: track, threshold: 0.2 });
    cards.forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const goTo = index => {
    const cards = trackRef.current?.querySelectorAll('.top-company-card');
    if (!cards?.length) return;
    const targetIndex = Math.max(0, Math.min(index, cards.length - 1));
    cards[targetIndex].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
    setActiveIndex(targetIndex);
  };

  return <section ref={sectionRef} className={`top-companies-section${sectionVisible ? ' is-visible' : ''}`} aria-labelledby="top-companies-title">
    <div className="top-companies-heading">
      <span className="top-companies-kicker"><span aria-hidden="true">✦</span> Find your people</span>
      <h2 id="top-companies-title">Top <span className="cc-heading-highlight">Companies</span> to Work At</h2>
      <p>Explore well-known teams with opportunities across India.</p>
    </div>
    <div className="top-companies-carousel">
      <button className="company-carousel-arrow company-arrow-left" aria-label="Show previous company" onClick={() => goTo(activeIndex - 1)} disabled={activeIndex === 0}><ArrowLeft size={18}/></button>
      <div className="top-companies-track" ref={trackRef}>
        {companies.map((company, index) => <Link className={`top-company-card${visibleCards.has(index) ? ' is-visible' : ''}`} style={{ '--company-index': index }} key={company.name} to={`/jobs?q=${encodeURIComponent(company.name)}`} aria-label={`Browse jobs at ${company.name}`}>
          <div className="top-company-photo" style={{ '--office-image': `url(https://images.unsplash.com/${company.photo}?auto=format&fit=crop&w=760&q=80)` }} role="img" aria-label="Representative modern office building" />
          <div className="top-company-content">
            <CompanyLogo company={company}/>
            <p className="top-company-tagline">{company.tagline}</p>
            <div className="top-company-tags">{company.tags.map(([label, Icon]) => <span className="top-company-tag" key={label}><Icon size={12}/>{label}</span>)}<span className="top-company-more">{company.more}</span></div>
            <div className="top-company-link">Explore company jobs <ArrowRight size={14}/></div>
          </div>
        </Link>)}
      </div>
      <button className="company-carousel-arrow company-arrow-right" aria-label="Show next company" onClick={() => goTo(activeIndex + 1)} disabled={activeIndex === companies.length - 1}><ArrowRight size={18}/></button>
    </div>
    <div className="top-companies-pagination" aria-label="Company carousel pagination">{companies.map((company, index) => <button key={company.name} className={index === activeIndex ? 'active' : ''} aria-label={`Show ${company.name}`} aria-current={index === activeIndex ? 'true' : undefined} onClick={() => goTo(index)}/>)}</div>
  </section>;
}
