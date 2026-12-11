import React, { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Banknote, Bell, Bookmark, BriefcaseBusiness, Building2, CheckCircle2, ClipboardCheck, ClipboardList, Cloud, Code2, Compass, Eye, EyeOff, FileText, Landmark, Lightbulb, LogOut, MapPin, Megaphone, Palette, Search, ShieldCheck, Sparkles, Target, UserPlus, UserRoundCheck, Users, ChartNoAxesCombined } from 'lucide-react';
import { jobs } from './data';
import { authService } from './services/authService';
import TopCompanies from './components/TopCompanies';
import useInView from './hooks/useInView';
import './landing-enhancements.css';
import './steps-flow.css';

const aboutEase = [0.22, 0.75, 0.25, 1];
const aboutSectionVariants = { hidden: {}, visible: {} };
const aboutTextVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16 } },
};
const aboutPointsVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.25, delayChildren: 1.35 } },
};
const aboutLabelVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: aboutEase } },
};
const aboutHeadingVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: aboutEase } },
};
const aboutDescriptionVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: aboutEase } },
};
const aboutPointVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.72, ease: aboutEase } },
};
const reducedAboutVariants = {
  hidden: { opacity: 1, y: 0 },
  visible: { opacity: 1, y: 0, transition: { duration: 0 } },
};
const reducedAboutContainerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0, delayChildren: 0 } } };

const features = [
  [Search, 'Smart Job Search', 'Find relevant opportunities by role, location, and experience.'],
  [FileText, 'Resume Builder', 'Create a professional resume with a clear, structured format.'],
  [Target, 'Skill Gap Analyzer', 'Compare your skills with the requirements of roles you want.'],
  [ClipboardList, 'Application Tracker', 'Keep track of applications and their next steps.'],
  [Bookmark, 'Saved Jobs', 'Keep interesting opportunities together for later.'],
  [Lightbulb, 'Interview Preparation', 'Find questions and resources to help you prepare.'],
  [Sparkles, 'Personalized Recommendations', 'Discover roles that fit your skills and interests.'],
  [Building2, 'Company Explorer', 'Explore company profiles and their available opportunities.'],
  [ChartNoAxesCombined, 'Career Insights', 'Learn about in-demand skills and career trends.'],
  [Bell, 'Job Alerts', 'Stay up to date with new roles that match your preferences.'],
  [UserRoundCheck, 'Profile Strength Checker', 'See where your professional profile could improve.'],
  [Banknote, 'Salary Insights', 'Explore salary ranges by role and experience level.'],
];

const trendingRoles = [
  { title: 'Software / Web Developer', openings: '1,240', Icon: Code2 },
  { title: 'Business Analyst', openings: '860', Icon: ChartNoAxesCombined },
  { title: 'Data Analyst', openings: '740', Icon: Compass },
  { title: 'UI/UX Designer', openings: '520', Icon: Palette },
  { title: 'Digital Marketing Executive', openings: '680', Icon: Megaphone },
  { title: 'Sales Executive', openings: '930', Icon: Users },
  { title: 'HR Executive', openings: '410', Icon: UserRoundCheck },
  { title: 'Project Manager', openings: '590', Icon: ClipboardList },
  { title: 'Cybersecurity Analyst', openings: '360', Icon: ShieldCheck },
  { title: 'Cloud Engineer', openings: '480', Icon: Cloud },
  { title: 'AI / ML Engineer', openings: '320', Icon: Sparkles },
  { title: 'Financial Analyst', openings: '450', Icon: Landmark },
];

function TrendingRoles() {
  const [touchPaused, setTouchPaused] = useState(false);
  const [headingRef, headingVisible] = useInView({ threshold: 0.15 });
  const rows = [trendingRoles.slice(0, 6), trendingRoles.slice(6), [...trendingRoles.slice(2, 8)]];
  const pauseOnTouch = event => { if (event.pointerType === 'touch') setTouchPaused(true); };
  const resumeTouch = event => { if (event.pointerType === 'touch') setTouchPaused(false); };

  return <section ref={headingRef} className={`cc-trending cc-heading-reveal${headingVisible ? ' is-visible' : ''}${touchPaused ? ' is-touch-paused' : ''}`} aria-labelledby="trending-title">
    <div className="cc-trending-heading"><span className="cc-eyebrow">Explore what’s in demand</span><h2 id="trending-title">Trending <span className="cc-heading-highlight">Job Roles</span></h2><p>Popular career paths, with sample opening counts.</p></div>
    <div className="cc-marquee" onPointerDown={pauseOnTouch} onPointerUp={resumeTouch} onPointerCancel={resumeTouch}>
      {rows.map((row, rowIndex) => <div className={`cc-marquee-window cc-marquee-row-${rowIndex + 1}`} key={rowIndex}>
        <div className="cc-marquee-track">
          {[0, 1].map(copy => <div className="cc-marquee-group" key={copy} aria-hidden={copy === 1}>
            {row.map(({ title, openings, Icon }) => <Link className="cc-role-card" to={`/jobs?q=${encodeURIComponent(title)}`} key={title} tabIndex={copy === 1 ? -1 : undefined}>
              <span className="cc-role-icon"><Icon size={18}/></span><span className="cc-role-name">{title}</span><small>{openings} sample openings</small><ArrowRight className="cc-role-arrow" size={15}/>
            </Link>)}
          </div>)}
        </div>
      </div>)}
    </div>
    <Link className="cc-trending-all" to="/jobs">View All Roles <ArrowRight size={15}/></Link>
  </section>;
}

function FeatureShowcase() {
  const [touchPaused, setTouchPaused] = useState(false);
  const rows = [features.slice(0, 6), features.slice(6)];
  const pauseOnTouch = event => { if (event.pointerType === 'touch') setTouchPaused(true); };
  const resumeTouch = event => { if (event.pointerType === 'touch') setTouchPaused(false); };

  return <div className={`cc-feature-showcase${touchPaused ? ' is-touch-paused' : ''}`} onPointerDown={pauseOnTouch} onPointerUp={resumeTouch} onPointerCancel={resumeTouch}>
    {rows.map((row, rowIndex) => <div className="cc-feature-marquee-window" key={rowIndex}>
      <div className={`cc-feature-marquee-track${rowIndex === 1 ? ' is-reversed' : ''}`}>
        {[0, 1].map(copy => <div className="cc-feature-marquee-group" key={copy} aria-hidden={copy === 1}>
          {row.map(([Icon, title, description], index) => <article className="cc-feature" key={title} style={{ '--feature-index': index }}>
            <span className="cc-feature-icon"><Icon size={18}/></span><div className="cc-feature-copy"><h3>{title}</h3><p>{description}</p></div><ArrowRight className="cc-feature-arrow" size={16}/>
          </article>)}
        </div>)}
      </div>
    </div>)}
  </div>;
}

export function AboutSection() {
  const reduceAboutMotion = useReducedMotion();
  const [aboutRef, aboutVisible] = useInView({ threshold: 0.2 });
  const aboutItemMotion = reduceAboutMotion ? reducedAboutVariants : undefined;
  const aboutContainerMotion = reduceAboutMotion ? reducedAboutContainerVariants : undefined;

  return <motion.section ref={aboutRef} className={`cc-section cc-about cc-heading-reveal${aboutVisible ? ' is-visible' : ''}`} id="about" variants={aboutSectionVariants} initial={reduceAboutMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
    <motion.div className="cc-section-heading" variants={aboutContainerMotion || aboutTextVariants}>
      <motion.span className="cc-eyebrow" variants={aboutItemMotion || aboutLabelVariants}>About CareerConnect</motion.span>
      <motion.h2 variants={aboutItemMotion || aboutHeadingVariants}>Recruitment that feels <span className="cc-heading-highlight">more connected.</span></motion.h2>
      <motion.p variants={aboutItemMotion || aboutDescriptionVariants}>CareerConnect is designed to simplify recruitment by bringing job seekers and employers together through one clear platform.</motion.p>
    </motion.div>
    <motion.div className="cc-about-points" variants={aboutContainerMotion || aboutPointsVariants}>
      <motion.article className="cc-about-point" variants={aboutItemMotion || aboutPointVariants} whileHover={reduceAboutMotion ? undefined : { y: -4, scale: 1.012, transition: { duration: 0.28, ease: aboutEase } }}><span className="cc-about-point-icon"><Search size={18}/></span><span className="cc-about-point-label">Discover career opportunities</span></motion.article>
      <motion.article className="cc-about-point" variants={aboutItemMotion || aboutPointVariants} whileHover={reduceAboutMotion ? undefined : { y: -4, scale: 1.012, transition: { duration: 0.28, ease: aboutEase } }}><span className="cc-about-point-icon"><Users size={18}/></span><span className="cc-about-point-label">Connect with recruiters</span></motion.article>
      <motion.article className="cc-about-point" variants={aboutItemMotion || aboutPointVariants} whileHover={reduceAboutMotion ? undefined : { y: -4, scale: 1.012, transition: { duration: 0.28, ease: aboutEase } }}><span className="cc-about-point-icon"><FileText size={18}/></span><span className="cc-about-point-label">Simplify job applications</span></motion.article>
      <motion.article className="cc-about-point" variants={aboutItemMotion || aboutPointVariants} whileHover={reduceAboutMotion ? undefined : { y: -4, scale: 1.012, transition: { duration: 0.28, ease: aboutEase } }}><span className="cc-about-point-icon"><BriefcaseBusiness size={18}/></span><span className="cc-about-point-label">Manage recruitment activity</span></motion.article>
    </motion.div>
  </motion.section>;
}

function CountUp({ value, active }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setCount(value);
      return undefined;
    }

    const start = performance.now();
    const duration = 900;
    let frame;
    const update = now => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [active, value]);

  return new Intl.NumberFormat('en-IN').format(count);
}

function LandingStats() {
  const [statsRef, statsVisible] = useInView({ threshold: 0.35 });
  const stats = [[2400, '+', 'Jobs available'], [8500, '+', 'Registered candidates'], [640, '+', 'Active recruiters'], [1200, '+', 'Successful connections']];

  return <section ref={statsRef} className={`cc-stats cc-scroll-reveal${statsVisible ? ' is-visible' : ''}`}>
    {stats.map(([value, suffix, label]) => <div key={label}><b><CountUp value={value} active={statsVisible}/>{suffix}</b><span>{label} <small>Demo statistic</small></span></div>)}
  </section>;
}

const candidateSteps = [
  [UserPlus, 'Create your account'],
  [Search, 'Explore and apply for jobs'],
  [ClipboardCheck, 'Track your applications'],
];

const recruiterSteps = [
  [Building2, 'Create a recruiter account'],
  [BriefcaseBusiness, 'Post job opportunities'],
  [Users, 'Manage candidates and applications'],
];

function HowSteps({ steps }) {
  return <ol>{steps.map(([Icon, label], index) => <li key={label}>
    <b>{`0${index + 1}`}</b><Icon className="cc-how-step-icon" size={19} aria-hidden="true"/><span>{label}</span>
  </li>)}</ol>;
}

export function LandingPage() {
  const [featuresRef, featuresVisible] = useInView();
  const [howRef, howVisible] = useInView();
  const howSectionRef = useRef(null);
  const [ctaRef, ctaVisible] = useInView({ threshold: 0.25 });

  useEffect(() => {
    const section = howSectionRef.current;
    if (!section) return undefined;
    const updateProgress = () => {
      const rect = section.getBoundingClientRect();
      const range = window.innerHeight + rect.height;
      const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / range));
      section.style.setProperty('--how-progress', progress);
      section.dataset.activeStep = String(Math.min(3, Math.max(1, Math.ceil(progress * 3))));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const setHowSectionRef = node => {
    howSectionRef.current = node;
    howRef.current = node;
  };

  return <div className="cc-site">
    <header className="cc-nav"><Link to="/" className="cc-brand"><span><BriefcaseBusiness size={19}/></span>CareerConnect</Link><nav><a href="#about">About</a><a href="#features">Features</a><a href="#how">How It Works</a><a href="#contact">Contact</a></nav><div><Link className="cc-login" to="/auth">Login</Link><Link className="cc-button" to="/auth?mode=signup">Get Started <ArrowRight size={16}/></Link></div></header>
    <main>
      <section className="cc-hero"><div className="cc-hero-copy"><span className="cc-eyebrow"><Sparkles size={14}/> A clearer path to your next role</span><h1><span className="cc-hero-line">Find Your Next</span><span className="cc-hero-line">Opportunity with <em>CareerConnect</em></span></h1><p>One thoughtful place for job seekers and recruiters to discover great opportunities and make meaningful connections.</p><div className="cc-hero-actions"><Link className="cc-button" to="/jobs">Explore Jobs <ArrowRight size={16}/></Link><Link className="cc-button cc-button-light" to="/auth?mode=signup">Get Started</Link></div></div><div className="cc-visual" aria-label="Career opportunity illustration"><div className="cc-circle cc-circle-one"/><div className="cc-circle cc-circle-two"/><span className="cc-orbit-dot cc-orbit-dot-one"/><span className="cc-orbit-dot cc-orbit-dot-two"/><span className="cc-orbit-dot cc-orbit-dot-three"/><div className="cc-visual-card"><div className="cc-visual-top"><span className="cc-visual-icon"><BriefcaseBusiness/></span><span className="cc-open">● Open role</span></div><small>PRODUCT &amp; ENGINEERING</small><h3>Product Designer</h3><p><Building2 size={15}/> Northstar Studio</p><p><MapPin size={15}/> Remote · Full-time</p><div className="cc-visual-bottom"><b>Great teams are hiring</b><CheckCircle2 size={19}/></div></div><div className="cc-float-note"><span>✓</span><div><b>New opportunity</b><small>Find your next fit</small></div></div></div></section>
      <LandingStats/>
      <TopCompanies/>
      <TrendingRoles/>
      <AboutSection/>
      <section ref={featuresRef} className={`cc-section cc-features cc-feature-reveal cc-heading-reveal${featuresVisible ? ' is-visible' : ''}`} id="features"><div className="cc-section-heading"><span className="cc-eyebrow">EXPLORE CAREER TOOLS</span><h2>Everything in <span className="cc-heading-highlight">One Place</span></h2><p className="cc-feature-subtitle">Tools for Your Next <span className="cc-heading-highlight">Career Move</span></p><p>Helpful features keep candidates and hiring teams moving forward.</p></div><FeatureShowcase/></section>
      <section ref={setHowSectionRef} className={`cc-section cc-how cc-scroll-reveal cc-heading-reveal${howVisible ? ' is-visible' : ''}`} id="how"><div className="cc-section-heading"><span className="cc-eyebrow">How it works</span><h2>Simple steps. <span className="cc-heading-highlight">Better momentum.</span></h2></div><div className="cc-how-grid"><article><small>FOR CANDIDATES</small><h3>Your next role, step by step</h3><HowSteps steps={candidateSteps}/></article><article><small>FOR RECRUITERS</small><h3>Build your team with confidence</h3><HowSteps steps={recruiterSteps}/></article></div></section>
      <section ref={ctaRef} className={`cc-cta cc-scroll-reveal cc-heading-reveal${ctaVisible ? ' is-visible' : ''}`}><div><span className="cc-eyebrow">Your next chapter can start today</span><h2>Your Next <span className="cc-heading-highlight">Career Move</span> Starts Here</h2><p>Join CareerConnect and make your next opportunity easier to find.</p></div><Link className="cc-button cc-button-white" to="/auth?mode=signup">Join CareerConnect <ArrowRight size={16}/></Link></section>
    </main><footer className="cc-footer" id="contact"><div className="cc-footer-main"><div><Link to="/" className="cc-brand"><span><BriefcaseBusiness size={19}/></span>CareerConnect</Link><p>A thoughtful place to discover work and connect great teams.</p></div><div><b>Explore</b><a href="#about">About</a><a href="#features">Features</a><Link to="/jobs">Browse jobs</Link></div><div><b>Get in touch</b><a href="mailto:hello@careerconnect.example">hello@careerconnect.example</a><span>Social links coming soon</span></div></div><div className="cc-footer-bottom">© 2026 CareerConnect · Demo platform</div></footer>
  </div>;
}

export function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState(() => window.location.pathname === '/register' || new URLSearchParams(window.location.search).get('mode') === 'signup' ? 'signup' : 'login');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', role: 'candidate', terms: false, remember: true });
  const update = event => setForm(current => ({ ...current, [event.target.name]: event.target.type === 'checkbox' ? event.target.checked : event.target.value }));
  const submit = async event => {
    event.preventDefault(); setMessage({ type: '', text: '' });
    if (mode === 'signup' && form.password !== form.confirm) return setMessage({ type: 'error', text: 'Passwords do not match.' });
    if (mode === 'signup' && !form.terms) return setMessage({ type: 'error', text: 'Please agree to the Terms and Conditions.' });
    setBusy(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 250));
      const user = mode === 'signup' ? authService.register({ name: form.name, email: form.email, role: form.role }) : authService.login({ email: form.email, password: form.password });
      setMessage({ type: 'success', text: 'Demo sign-in complete. Opening your dashboard…' });
      navigate('/dashboard', { replace: true, state: { user } });
    } catch (error) { setMessage({ type: 'error', text: error.message }); }
    finally { setBusy(false); }
  };
  return authService.current() ? <Navigate to="/dashboard" replace/> : <main className="cc-auth"><section className="cc-auth-art"><Link to="/" className="cc-brand"><span><BriefcaseBusiness size={19}/></span>CareerConnect</Link><div className="cc-auth-art-copy"><span className="cc-eyebrow">Make your next move</span><h1>Good work starts with the right connection.</h1><p>Discover opportunities, meet great teams, and keep your career moving.</p><div className="cc-auth-mini"><BriefcaseBusiness/><span><b>Opportunity is closer than you think</b><small>Explore roles from teams building what’s next.</small></span></div></div></section><section className="cc-auth-panel"><Link to="/" className="cc-back-home">← Back to home</Link><div className="cc-auth-form-wrap"><span className="cc-eyebrow">{mode === 'signup' ? 'Create your account' : 'Welcome back'}</span><h2>{mode === 'signup' ? 'Start your next chapter' : 'Sign in to CareerConnect'}</h2><p>{mode === 'signup' ? 'Choose how you’ll use CareerConnect.' : 'Use your demo account to continue.'}</p><div className="cc-auth-tabs"><button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => { setMode('login'); setMessage({ type: '', text: '' }); }}>Login</button><button type="button" className={mode === 'signup' ? 'active' : ''} onClick={() => { setMode('signup'); setMessage({ type: '', text: '' }); }}>Sign Up</button></div><form onSubmit={submit} className="cc-form">{mode === 'signup' && <label>Full name<input name="name" value={form.name} onChange={update} autoComplete="name" required minLength="2" placeholder="Your name"/></label>}<label>Email address<input name="email" type="email" value={form.email} onChange={update} autoComplete="email" required placeholder="you@example.com"/></label><label>Password<div className="cc-password"><input name="password" type={showPassword ? 'text' : 'password'} value={form.password} onChange={update} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} required minLength="8" placeholder="At least 8 characters"/><button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(value => !value)}>{showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}</button></div></label>{mode === 'signup' && <><label>Confirm password<input name="confirm" type={showPassword ? 'text' : 'password'} value={form.confirm} onChange={update} required minLength="8" placeholder="Re-enter your password"/></label><label>Account type<select name="role" value={form.role} onChange={update}><option value="candidate">Job Seeker</option><option value="recruiter">Recruiter</option></select></label><label className="cc-check"><input name="terms" type="checkbox" checked={form.terms} onChange={update}/> I agree to the Terms and Conditions</label></>}{mode === 'login' && <div className="cc-form-options"><label className="cc-check"><input name="remember" type="checkbox" checked={form.remember} onChange={update}/> Remember me</label><button type="button" onClick={() => setMessage({ type: 'info', text: 'Password recovery will be available when a backend is connected.' })}>Forgot password?</button></div>}{message.text && <p className={`cc-message ${message.type}`} role="status">{message.text}</p>}<button className="cc-button cc-submit" disabled={busy}>{busy ? 'Please wait…' : mode === 'signup' ? 'Create Account' : 'Login'} {!busy && <ArrowRight size={16}/>}</button></form><p className="cc-demo-note">Demo authentication only. Passwords are never saved; use a memorable test password.</p></div></section></main>;
}

export function ProtectedRoute({ children }) { return authService.current() ? children : <Navigate to="/auth" replace/>; }

export function Dashboard({ saved = [], toggleSaved = () => {} }) {
  const user = authService.current();
  const navigate = useNavigate();
  const [showPostForm, setShowPostForm] = useState(false);
  const [posted, setPosted] = useState(() => { try { const items = JSON.parse(localStorage.getItem('careerconnect-demo-posts') || '[]'); return Array.isArray(items) ? items : []; } catch { return []; } });
  if (!user) return <Navigate to="/auth" replace/>;
  const recruiter = user.role === 'recruiter';
  const signOut = () => { authService.logout(); navigate('/', { replace: true }); };
  const savedJobs = jobs.filter(job => saved.includes(job.id));
  return <div className="cc-dash"><aside className="cc-sidebar"><Link to="/" className="cc-brand"><span><BriefcaseBusiness size={19}/></span>CareerConnect</Link><small>{recruiter ? 'RECRUITER WORKSPACE' : 'CANDIDATE WORKSPACE'}</small><Link className="active" to="/dashboard">Overview</Link>{!recruiter && <><Link to="/jobs">Find Jobs</Link><Link to="/saved">Saved Jobs</Link><Link to="/profile">My Profile</Link></>}{recruiter && <><Link to="/jobs">Manage Jobs</Link><a href="#applications">Applications</a><a href="#candidates">Candidates</a></>}<button onClick={signOut}><LogOut size={16}/> Log out</button></aside><main className="cc-dash-main"><header className="cc-dash-top"><span>Dashboard / Overview</span><Link to="/profile">{user.name?.slice(0,1).toUpperCase() || 'U'} <b>{user.name}</b></Link></header><section className="cc-dash-content"><span className="cc-eyebrow">{recruiter ? 'Recruiter overview' : 'Candidate overview'}</span><h1>Welcome back, {user.name?.split(' ')[0] || 'there'}.</h1><p>{recruiter ? 'Here’s a snapshot of your hiring activity.' : 'Here’s a quick look at your career search.'}</p>{recruiter ? <><div className="cc-dash-actions"><button type="button" className="cc-button" onClick={() => setShowPostForm(open => !open)}><BriefcaseBusiness size={16}/> Post a New Job</button><Link to="/profile" className="cc-button cc-button-light">Edit Company Profile</Link></div>{showPostForm && <form className="cc-post-form" onSubmit={event => { event.preventDefault(); const form = new FormData(event.currentTarget); const next = [{ title: String(form.get('title')).trim(), company: String(form.get('company')).trim(), location: String(form.get('location')).trim(), id: Date.now() }, ...posted]; setPosted(next); localStorage.setItem('careerconnect-demo-posts', JSON.stringify(next)); event.currentTarget.reset(); setShowPostForm(false); }}><b>Demo job post</b><p>This draft is saved only in this browser. It will not be published to a job board.</p><label>Job title<input name="title" required placeholder="e.g. Product Designer"/></label><label>Company<input name="company" required defaultValue={user.name}/></label><label>Location<input name="location" required placeholder="Remote or city"/></label><button className="cc-button">Save demo post</button></form>}<div className="cc-dash-stats"><article><span>Active job posts</span><b>{3 + posted.length}</b><small>Includes {posted.length} local demo posts</small></article><article><span>Applications received</span><b>24</b><small>Demo data</small></article><article><span>Shortlisted candidates</span><b>8</b><small>Demo data</small></article></div><div className="cc-dash-section" id="applications"><div><h2>Recruitment activity</h2><Link to="/jobs">Browse job listings <ArrowRight size={15}/></Link></div><div className="cc-activity-row"><span className="cc-row-icon"><Users/></span><span><b>Review applications</b><small>Manage candidates for your open roles</small></span><span className="cc-status">Coming soon</span></div><div className="cc-activity-row" id="candidates"><span className="cc-row-icon"><BriefcaseBusiness/></span><span><b>Manage posted jobs</b><small>Keep your opportunities up to date</small></span><span className="cc-status">{posted.length} local demo posts</span></div>{posted.map(post=><div className="cc-activity-row" key={post.id}><span className="cc-row-icon"><BriefcaseBusiness/></span><span><b>{post.title}</b><small>{post.company} · {post.location} · Demo only</small></span></div>)}</div></> : <><div className="cc-dash-stats"><article><span>Recommended jobs</span><b>{jobs.length}</b><small>Matched to your interests</small></article><article><span>Saved jobs</span><b>{savedJobs.length}</b><small>On your shortlist</small></article><article><span>Applications</span><b>0</b><small>Connect a backend to apply</small></article></div><div className="cc-dash-section"><div><h2>Recommended jobs</h2><Link to="/jobs">Explore all <ArrowRight size={15}/></Link></div>{jobs.slice(0,4).map(job=><div className="cc-activity-row" key={job.id}><span className="cc-row-icon"><BriefcaseBusiness/></span><span><b>{job.title}</b><small>{job.company} · {job.location}</small></span><button className="cc-save" onClick={() => toggleSaved(job.id)}>{saved.includes(job.id) ? 'Saved' : 'Save job'}</button><Link className="cc-row-link" to={`/jobs/${job.id}`}>Details</Link></div>)}</div><div className="cc-dash-actions"><Link to="/jobs" className="cc-button"><Search size={16}/> Search jobs</Link><Link to="/profile" className="cc-button cc-button-light">Manage profile</Link></div></>}</section></main></div>;
}
