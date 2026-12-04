import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import pesLogo from 'figma:asset/8e3599e8cf48cb8d8f26df2a82ca87b3022474e5.png';
import seanCaseyImg from 'figma:asset/6b619395caff23e602bad6dc24b86b809e8050e5.png';
import charleyFrankImg from 'figma:asset/9aebcfcf1482450556ff80e8de37eb016977bfe1.png';
import bobCastelliniImg from 'figma:asset/2f30168ff5e9ea8d584b7b47f15e7e0a2b44e460.png';
import triffonCallosImg from 'figma:asset/3f9ae7744e148bdf64ee26ac0d00d715918ee0cf.png';
import ericSchmidtImg from '../imports/Screen_Shot_2026-04-11_at_1.44.45_PM.png';
import montanaFieldImg from '../imports/Montana_Field.jpg';
import midAmericaBallyardImg from '../imports/IMG_3392-1.JPG';
import lasalleImg from '../imports/Screen_Shot_2026-04-11_at_12.05.08_PM.png';
import midAmericaImg1 from '../imports/IMG_3389.JPG';
import midAmericaImg2 from '../imports/IMG_3392-1.JPG';
const midAmericaImg3 = '/MAB - Fields 1 & 2 - New Photos for Website/DJI_0673.JPG';
const madisonvilleImg1 = '/Madisonville - April 2025/DJI_0688.JPG';
const unionCountyImg1 = '/Union County Email 3_3/DJI_0497.JPG';
const unionCountyImg2 = '/Union County Email 3_3/DJI_0501.JPG';
const unionCountyImg3 = '/Union County Email 3_3/DJI_0540.JPG';
const unionCountyImg4 = '/Union County Email 3_3/DJI_0543.JPG';
const unionCountyImg5 = '/Union County Email 3_3/DJI_0548.JPG';
const unionCountyImg6 = '/Union County Email 3_3/DJI_0552.JPG';
const madisonvilleImg2 = '/Madisonville - April 2025/DJI_0692.JPG';
const madisonvilleImg3 = '/Madisonville - April 2025/IMG_3478.JPG';
const midAmericaImg4 = '/MAB - Fields 1 & 2 - New Photos for Website/DJI_0686 (1).JPG';
import lasalleImg1 from '../imports/Screen_Shot_2026-04-16_at_2.08.42_PM.png';
import lasalleImg2 from '../imports/Screen_Shot_2026-04-16_at_2.08.51_PM.png';
import miracleLeagueMontanaImg from '../imports/MiracleLeagueofNWMontana2.jpg';
import montanaImg1 from '../imports/559259139_1475000403542124_384880869590998768_n.jpg';
import montanaImg2 from '../imports/558221582_1475000390208792_8851038685594466274_n.jpg';
import montanaImg3 from '../imports/558207527_1475000366875461_7744129187080954682_n.jpg';
import montanaImg4 from '../imports/557544972_1475000356875462_1267753251753461216_n.jpg';
import montanaImg5 from '../imports/560631107_1482303399478491_8891698241763623776_n.jpg';
import montanaImg6 from '../imports/MiracleLeagueNWMontana1.jpg';
import montanaImg7 from '../imports/MiracleLeagueofNWMontana2-1.jpg';
import plymouthImg1 from '../imports/PlymouthAfter1.JPG';
import plymouthImg2 from '../imports/PlymouthBefore.JPG';
import plymouthImg3 from '../imports/Plymouthflag.JPG';
const plymouthImg4 = '/Team.png';
import centralFloridaImg from '../imports/MLCentralFlorida2.jpg';
import floridaImg1 from '../imports/MLCentralFlorida1.jpg';
import floridaImg2 from '../imports/MLCentralFlorida2-1.jpg';
import floridaImg3 from '../imports/MLCentralFlorida3.jpg';
import floridaImg4 from '../imports/MLCentralFloridaB4.jpg';
import floridaImg5 from '../imports/MLCentralFloridaB5.jpg';
import lasalleClientLogo from '../imports/Screen_Shot_2026-04-11_at_12.05.08_PM-1.png';
import client2Logo from '../imports/Screen_Shot_2026-04-16_at_3.53.13_PM.png';
import client3Logo from '../imports/Screen_Shot_2026-04-16_at_3.53.37_PM.png';
import client4Logo from '../imports/Screen_Shot_2026-04-16_at_3.53.53_PM.png';
import client5Logo from '../imports/Screen_Shot_2026-04-16_at_3.54.11_PM.png';
import { Button } from './components/ui/button';
import { Card, CardContent } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Input } from './components/ui/input';
import { Textarea } from './components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './components/ui/accordion';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import {
  Trophy,
  Shield,
  Users,
  ChevronRight,
  Star,
  Instagram,
  Facebook,
  Linkedin,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Download,
  FileDown,
  Menu,
  X,
  ArrowRight,
  Zap,
  Heart,
  Building,
  GraduationCap,
  Briefcase,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  Gauge,
  Leaf,
  ChevronLeft,
  Award,
  Thermometer,
  Lock,
  BarChart3,
  FileText,
  CheckCircle,
} from 'lucide-react';

type Page = 'home' | 'services' | 'technology' | 'team' | 'gallery' | 'contact' | 'partners' | 'project-detail';

export default function App() {
  const getInitialPage = (): { page: Page; slug: string | null } => {
    const path = window.location.pathname;
    if (path.startsWith('/projects/')) return { page: 'project-detail', slug: path.replace('/projects/', '') };
    if (path === '/projects') return { page: 'gallery', slug: null };
    if (path === '/services') return { page: 'services', slug: null };
    if (path === '/technology') return { page: 'technology', slug: null };
    if (path === '/team') return { page: 'team', slug: null };
    if (path === '/partners') return { page: 'partners', slug: null };
    if (path === '/contact') return { page: 'contact', slug: null };
    return { page: 'home', slug: null };
  };

  const initial = getInitialPage();
  const [currentPage, setCurrentPage] = useState<Page>(initial.page);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [projectIndex, setProjectIndex] = useState(0);
  const [hoveredNavItem, setHoveredNavItem] = useState<string | null>(null);
  const [scrollY, setScrollY] = useState(0);
  const [currentProjectSlug, setCurrentProjectSlug] = useState<string | null>(getInitialPage().slug);

  // Navigate with URL update
  const navigateTo = (page: Page, slug?: string) => {
    setCurrentPage(page);
    if (page === 'project-detail' && slug) {
      setCurrentProjectSlug(slug);
      window.history.pushState({ page, slug }, '', `/projects/${slug}`);
    } else if (page === 'gallery') {
      window.history.pushState({ page }, '', '/projects');
    } else if (page === 'home') {
      window.history.pushState({ page }, '', '/');
    } else {
      window.history.pushState({ page }, '', `/${page}`);
    }
  };

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePop = (e: PopStateEvent) => {
      const path = window.location.pathname;
      if (path.startsWith('/projects/')) {
        const slug = path.replace('/projects/', '');
        setCurrentPage('project-detail');
        setCurrentProjectSlug(slug);
      } else if (path === '/projects') {
        setCurrentPage('gallery');
      } else if (path === '/services') {
        setCurrentPage('services');
      } else if (path === '/technology') {
        setCurrentPage('technology');
      } else if (path === '/team') {
        setCurrentPage('team');
      } else if (path === '/partners') {
        setCurrentPage('partners');
      } else if (path === '/contact') {
        setCurrentPage('contact');
      } else {
        setCurrentPage('home');
        setCurrentProjectSlug(null);
      }
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);
  const [triffonExpanded, setTriffonExpanded] = useState(false);

  // Per-page meta tags for SEO
  useEffect(() => {
    const metaMap: Record<Page, { title: string; description: string; url: string }> = {
      home: {
        title: 'PES Field Systems | Synthetic Turf Installation & Sports Field Construction',
        description: 'PES Field Systems builds safer synthetic turf fields for schools, municipalities, Miracle League organizations, and communities nationwide. U.S. patented rubber infill technology. Based in Cincinnati, Ohio.',
        url: 'https://www.pesfieldsystems.com/',
      },
      services: {
        title: 'Services | PES Field Systems — Synthetic Turf Installation',
        description: 'PES Field Systems installs baseball fields, Miracle League adaptive fields, soccer, football, and multi-sport synthetic turf nationwide. Request a quote today.',
        url: 'https://www.pesfieldsystems.com/services',
      },
      technology: {
        title: 'Technology | PES Field Systems — Patented Turf Infill System',
        description: 'Learn about the U.S. patented rubber infill placement technology behind PES Field Systems — delivering superior fall impact safety, cooler surfaces, and longer field life.',
        url: 'https://www.pesfieldsystems.com/technology',
      },
      team: {
        title: 'Team | PES Field Systems — Leadership',
        description: 'Meet the PES Field Systems team: Eric Schmidt (CEO) and Triffon Callos (VP), bringing decades of experience in synthetic turf construction and community development.',
        url: 'https://www.pesfieldsystems.com/team',
      },
      gallery: {
        title: 'Projects | PES Field Systems — Completed Synthetic Turf Fields',
        description: 'View completed synthetic turf field projects by PES Field Systems, including Miracle League fields in Montana, Michigan, and Florida, and baseball fields in Cincinnati, Ohio.',
        url: 'https://www.pesfieldsystems.com/projects',
      },
      contact: {
        title: 'Contact | PES Field Systems — Get a Quote',
        description: 'Contact PES Field Systems for a quote on synthetic turf installation, Miracle League fields, or athletic field construction. Based in Cincinnati, OH. Serving clients nationwide.',
        url: 'https://www.pesfieldsystems.com/contact',
      },
      partners: {
        title: 'Partners | PES Field Systems — Become a Partner',
        description: 'Partner with PES Field Systems as a subcontractor, supplier, or bidder on synthetic turf field construction projects nationwide.',
        url: 'https://www.pesfieldsystems.com/partners',
      },
      'project-detail': {
        title: 'Project | PES Field Systems — Synthetic Turf Field',
        description: 'Completed synthetic turf field construction project by PES Field Systems. View photos, specifications, and details.',
        url: 'https://www.pesfieldsystems.com/projects',
      },
    };
    const meta = metaMap[currentPage] || metaMap.home;
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', meta.url);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', meta.url);
  }, [currentPage]);

  // Scroll detection for nav background and parallax
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  // Load Elfsight script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://elfsightcdn.com/platform.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup script on unmount
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  // Featured Projects (COMPLETED)
  const featuredProjects = [
    {
      slug: 'mid-america-ballyard',
      name: 'Mid-America Ballyard',
      location: 'Cincinnati, OH',
      type: 'Baseball / Softball',
      image: midAmericaBallyardImg,
      completed: true,
    },
    {
      slug: 'lasalle-high-school',
      name: 'LaSalle High School',
      location: 'Cincinnati, OH',
      type: 'Baseball / Softball',
      image: lasalleImg,
      completed: true,
    },
    {
      slug: 'miracle-league-nw-montana',
      name: 'Miracle League of NW Montana',
      location: 'Kalispell, MT',
      type: 'Adaptive Field',
      image: miracleLeagueMontanaImg,
      completed: true,
    },
    {
      slug: 'miracle-league-plymouth',
      name: 'Miracle League of Plymouth',
      location: 'Plymouth, MI',
      type: 'Adaptive Field',
      image: plymouthImg1,
      completed: true,
    },
    {
      slug: 'union-county',
      name: 'Union County',
      location: 'South Carolina',
      type: 'Baseball / Softball',
      image: unionCountyImg1,
      completed: true,
    },
    {
      slug: 'madisonville',
      name: 'Madisonville',
      location: 'Madisonville, OH',
      type: 'Baseball / Softball',
      image: madisonvilleImg1,
      completed: true,
    },
    {
      slug: 'miracle-league-central-florida',
      name: 'Miracle League of Central Florida',
      location: 'Orlando, FL',
      type: 'Adaptive Field',
      image: centralFloridaImg,
      completed: true,
    },
  ];

  // Who We Serve cards with images
  const whoWeServeCards = [
    {
      title: 'Schools & Athletics',
      description: 'Professional-grade fields for teams and athletic programs.',
      image: 'https://images.unsplash.com/photo-1768327508185-c2ddb12356fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzeW50aGV0aWMlMjB0dXJmJTIwYXRobGV0aWMlMjBmaWVsZHxlbnwxfHx8fDE3NzU4MzA5ODR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'Municipal & Parks',
      description: 'Community recreation spaces and public athletic facilities.',
      image: 'https://images.unsplash.com/photo-1528552904359-07bab3b488ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb290YmFsbCUyMGZpZWxkJTIwdHVyZiUyMGNsb3NldXB8ZW58MXx8fHwxNzc1ODMwOTg1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'Contractors',
      description: 'Subcontractor partnerships for general contractors and builders.',
      image: 'https://images.unsplash.com/photo-1764863747272-dd01488d460a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBmaWVsZCUyMGNvbnN0cnVjdGlvbnxlbnwxfHx8fDE3NzU4MzA5ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'Architects',
      description: 'Technical specifications and material documentation for design teams.',
      image: 'https://images.unsplash.com/photo-1746003625470-8dde780622f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdGhsZXRpYyUyMHRyYWluaW5nJTIwZmllbGR8ZW58MXx8fHwxNzc1ODMwOTg2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'Daycares',
      description: 'Safe, durable play surfaces for childcare facilities.',
      image: 'https://images.unsplash.com/photo-1763218812866-a237afef2cc0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXljYXJlJTIwcGxheWdyb3VuZCUyMHN1cmZhY2V8ZW58MXx8fHwxNzc1ODMwOTg1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      title: 'Nonprofits',
      description: 'Adaptive and inclusive fields for all athletes and abilities.',
      image: 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=800',
    },
  ];

  // Services We Offer (with NOW BOOKING badges)
  const services = [
    {
      icon: Trophy,
      title: 'Baseball & Softball Fields',
      desc: 'Professional-grade diamonds feature permanent or movable pitching mounds and bases, with a poured-in-place composite layer beneath the turf for consistent fielding and sliding performance.',
      completed: true
    },
    {
      icon: Trophy,
      title: 'Soccer & Lacrosse Fields',
      desc: 'Engineered to reduce heat index, deliver consistent bounce and playability, and eliminate granular infill from shoes and equipment.',
      completed: false
    },
    {
      icon: Trophy,
      title: 'Football Fields',
      desc: 'Regulation fields built for safety, performance, and long-term durability, while maintaining cooler surface temperatures and cleaner play.',
      completed: false
    },
    {
      icon: Trophy,
      title: 'Golf Putting Greens',
      desc: 'Custom-built putting greens delivering precision surfaces and true roll consistency.',
      completed: false
    },
    {
      icon: Heart,
      title: 'Adaptive Fields',
      desc: 'Inclusive field designs that support athletes of all abilities and accessibility needs.',
      completed: true
    },
    {
      icon: Users,
      title: 'Playground & Play Areas',
      desc: 'Safe, impact-absorbing synthetic turf surfaces for playgrounds, parks, and outdoor recreation spaces designed for kids of all ages.',
      completed: false
    },
    {
      icon: Users,
      title: 'Parks & Recreation',
      desc: 'Community-focused spaces including trails, playgrounds, and gathering areas.',
      completed: false
    },
    {
      icon: Sparkles,
      title: 'Custom Projects',
      desc: 'Unique outdoor environments tailored to your vision, site conditions, and goals.',
      completed: false
    },
  ];

  // Brand Pillars
  const brandPillars = [
    {
      icon: Shield,
      title: 'SAFETY',
      description: 'Patented technology ensures maximum fall impact protection for all athletes',
    },
    {
      icon: Zap,
      title: 'SUPERIOR PLAYABILITY',
      description: 'Regulated infill placement delivers consistent, professional-grade performance',
    },
    {
      icon: TrendingUp,
      title: 'SELF-SUSTAINABLE',
      description: 'Cooler surfaces and reduced maintenance create long-term value',
    },
  ];

  // Persona Gateway
  const personas = [
    {
      icon: Building,
      title: 'MUNICIPAL & PARKS',
      description: 'Community field solutions',
    },
    {
      icon: GraduationCap,
      title: 'SCHOOLS & UNIVERSITIES',
      description: 'Educational athletic facilities',
    },
    {
      icon: Heart,
      title: 'MIRACLE LEAGUE',
      description: 'Adaptive & inclusive fields',
    },
    {
      icon: Users,
      title: 'DAYCARE CENTERS',
      description: 'Safe play environments',
    },
    {
      icon: Briefcase,
      title: 'COMMERCIAL & PRIVATE',
      description: 'Custom installations',
    },
  ];

  // Google Reviews / Testimonials
  const testimonials = [
    {
      name: 'Sean Casey',
      role: 'Former MLB All-Star and Cincinnati Reds HOFer',
      quote: 'After seeing the fields PES Field Systems built for our community, I knew our athletes were getting the same Major-League level experience I was blessed to have in my career. Eric and his team aren\'t just building fields - they\'re helping kids - and because of PES Field Systems, we now have one of the greatest facilities in the country.',
      image: seanCaseyImg,
    },
    {
      name: 'Charley Frank',
      role: 'Executive Director of the Reds Community Fund',
      quote: 'PES Field Systems continues to deliver first-class fields and community spaces, producing tremendous results at an extremely competitive price. Their outstanding work and customer service have made them the trusted synthetic field partner behind some of our most impactful Reds Community Fund projects.',
      image: charleyFrankImg,
    },
    {
      name: 'Bob Castellini',
      role: 'Owner and Managing Partner of the Cincinnati Reds',
      quote: 'PES Field Systems is the kind of exceptional community partner organizations like the Cincinnati Reds rely on to help keep youth on the field and playing baseball. Their generosity, innovation, and commitment to improving facilities have a profound and lasting impact on every team and community they support.',
      image: bobCastelliniImg,
    },
  ];

  // Board Members
  const boardMembers = [
    {
      name: 'Eric Schmidt',
      role: 'CEO & Owner',
      bio: 'Eric founded PES Field Systems in 2021 with a vision to revolutionize synthetic turf construction through innovative engineering and unwavering commitment to athlete safety. As the architect behind the company\'s U.S. patented infill regulation technology, Eric has transformed how athletic fields are built across the country. With decades of industry expertise and a passion for delivering superior playing surfaces, he leads PES with a hands-on approach that ensures every project meets the highest standards of quality, performance, and customer satisfaction.',
      email: 'eric@pesfieldsystems.com',
      image: ericSchmidtImg,
    },
    {
      name: 'Triffon Callos',
      role: 'Vice President',
      bio: `Triffon Callos serves as Vice President of PES Field Systems, where he works with municipalities, schools, parks departments, sports organizations, and private developers to design and deliver athletic field projects throughout the United States. With more than 20 years of leadership experience spanning business development, project management, public service, and community engagement, Triffon brings a unique perspective to every project. His background includes extensive work with public entities, capital improvement planning, budgeting, stakeholder coordination, and strategic growth initiatives. In addition to his role with PES Field Systems, Triffon has served as an elected Green Township Trustee since 2014 and has been elected to office four times. Through his public service, he has helped oversee major infrastructure, parks, public safety, and community development initiatives for one of Ohio's largest townships. In March 2025, Triffon was appointed by the Governor of Ohio to serve as a Commissioner for the Ohio Casino Control Commission. Triffon's passion for athletics extends beyond his professional work. He previously served as Head Varsity Baseball Coach at Summit Country Day, leading the program to multiple regional appearances, a regional championship, and a State Championship game appearance. A lifelong resident of Cincinnati's west side, Triffon is the proud father of three children and remains actively involved in his community through youth sports, civic leadership, and volunteer service.`,
      email: 'triffon@pesfieldsystems.com',
      image: triffonCallosImg,
    },
  ];

  const faqs = [
    {
      q: 'What makes PES Field Systems different from other turf companies?',
      a: 'Our U.S. patented technology regulates granular infill placement beneath the turf, delivering superior fall impact safety, Controlled Heat Index °F, and enhanced playability that traditional systems simply cannot match.',
    },
    {
      q: 'How quickly can you complete a project?',
      a: 'Project timelines vary based on scope and complexity, but we work closely with each customer to align with your budget, permitting requirements, and schedule. We\'ll provide a detailed timeline during our initial consultation.',
    },
    {
      q: 'Do you specialize in Miracle League and adaptive fields?',
      a: 'Absolutely! Miracle League fields and adaptive facilities are core to our mission. We create inclusive playing surfaces designed specifically for athletes of all abilities, with safety as our top priority.',
    },
    {
      q: 'What geographic areas do you serve?',
      a: 'We serve customers nationwide, utilizing both in-house construction resources and licensed subcontractors under our direct supervision to ensure quality and consistency across every installation.',
    },
    {
      q: 'Are warranties included with your installations?',
      a: 'Yes, all PES projects come with comprehensive industry-standard performance warranties. Specific warranty terms are tailored to your project scope and materials used.',
    },
    {
      q: 'Can I download architect specifications?',
      a: 'Yes! Detailed architect specifications are available for download in the specifications section below. These documents provide complete technical details for planning and bidding purposes.',
    },
  ];

  // Navigation Component
  const Navigation = () => (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200`}
        style={{
          background: '#000000',
          borderBottom: 'none'
        }}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center">
              <img
                src={pesLogo}
                alt="PES Field Systems"
                className="h-36 cursor-pointer"
                style={{ objectFit: 'contain', objectPosition: 'left center' }}
                onClick={() => {
                  setCurrentPage('home');
                  window.scrollTo(0, 0);
                }}
              />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-5">
              <button
                onClick={() => navigateTo('home')}
                onMouseEnter={() => setHoveredNavItem('home')}
                onMouseLeave={() => setHoveredNavItem(null)}
                className="text-white hover:text-[#BBDEFB] transition-colors duration-200 no-underline relative pb-1"
                style={{ fontSize: '15px', letterSpacing: '0.06em', textDecoration: 'none', fontWeight: '600' }}
              >
                HOME
                <span className="absolute bottom-0 left-0 h-0.5 bg-[#1565C0] transition-all duration-300" style={{ width: hoveredNavItem === 'home' ? '100%' : '0%' }}></span>
              </button>
              <button
                onClick={() => navigateTo('services')}
                onMouseEnter={() => setHoveredNavItem('services')}
                onMouseLeave={() => setHoveredNavItem(null)}
                className="text-white hover:text-[#BBDEFB] transition-colors duration-200 no-underline relative pb-1"
                style={{
                  fontSize: '15px',
                  letterSpacing: '0.06em',
                  textDecoration: 'none',
                  fontWeight: '600'
                }}
              >
                SERVICES
                <span 
                  className="absolute bottom-0 left-0 h-0.5 bg-[#1565C0] transition-all duration-300"
                  style={{ width: hoveredNavItem === 'services' ? '100%' : '0%' }}
                ></span>
              </button>
              <button
                onClick={() => navigateTo('gallery')}
                onMouseEnter={() => setHoveredNavItem('projects')}
                onMouseLeave={() => setHoveredNavItem(null)}
                className="text-white hover:text-[#BBDEFB] transition-colors duration-200 no-underline relative pb-1"
                style={{
                  fontSize: '15px',
                  letterSpacing: '0.06em',
                  textDecoration: 'none',
                  fontWeight: '600'
                }}
              >
                PROJECTS
                <span 
                  className="absolute bottom-0 left-0 h-0.5 bg-[#1565C0] transition-all duration-300"
                  style={{ width: hoveredNavItem === 'projects' ? '100%' : '0%' }}
                ></span>
              </button>
              <button
                onClick={() => navigateTo('technology')}
                onMouseEnter={() => setHoveredNavItem('technology')}
                onMouseLeave={() => setHoveredNavItem(null)}
                className="text-white hover:text-[#BBDEFB] transition-colors duration-200 no-underline relative pb-1"
                style={{
                  fontSize: '15px',
                  letterSpacing: '0.06em',
                  textDecoration: 'none',
                  fontWeight: '600'
                }}
              >
                OUR TECHNOLOGY
                <span
                  className="absolute bottom-0 left-0 h-0.5 bg-[#1565C0] transition-all duration-300"
                  style={{ width: hoveredNavItem === 'technology' ? '100%' : '0%' }}
                ></span>
              </button>
              <button
                onClick={() => navigateTo('team')}
                onMouseEnter={() => setHoveredNavItem('team')}
                onMouseLeave={() => setHoveredNavItem(null)}
                className="text-white hover:text-[#BBDEFB] transition-colors duration-200 no-underline relative pb-1"
                style={{
                  fontSize: '15px',
                  letterSpacing: '0.06em',
                  textDecoration: 'none',
                  fontWeight: '600'
                }}
              >
                TEAM
                <span
                  className="absolute bottom-0 left-0 h-0.5 bg-[#1565C0] transition-all duration-300"
                  style={{ width: hoveredNavItem === 'team' ? '100%' : '0%' }}
                ></span>
              </button>
              <button
                onClick={() => navigateTo('partners')}
                onMouseEnter={() => setHoveredNavItem('partners')}
                onMouseLeave={() => setHoveredNavItem(null)}
                className="text-white hover:text-[#BBDEFB] transition-colors duration-200 no-underline relative pb-1"
                style={{
                  fontSize: '15px',
                  letterSpacing: '0.06em',
                  textDecoration: 'none',
                  fontWeight: '600'
                }}
              >
                PARTNERS
                <span 
                  className="absolute bottom-0 left-0 h-0.5 bg-[#1565C0] transition-all duration-300"
                  style={{ width: hoveredNavItem === 'partners' ? '100%' : '0%' }}
                ></span>
              </button>
              <button
                onClick={() => navigateTo('contact')}
                onMouseEnter={() => setHoveredNavItem('contact')}
                onMouseLeave={() => setHoveredNavItem(null)}
                className="text-white hover:text-[#BBDEFB] transition-colors duration-200 no-underline relative pb-1"
                style={{
                  fontSize: '15px',
                  letterSpacing: '0.06em',
                  textDecoration: 'none',
                  fontWeight: '600'
                }}
              >
                CONTACT
                <span 
                  className="absolute bottom-0 left-0 h-0.5 bg-[#1565C0] transition-all duration-300"
                  style={{ width: hoveredNavItem === 'contact' ? '100%' : '0%' }}
                ></span>
              </button>
              <motion.button 
                className="bg-[#1565C0] text-white hover:bg-[#1976D2] transition-colors duration-200"
                onClick={() => navigateTo('contact')}
                whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(30, 63, 216, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                style={{
                  borderRadius: '4px',
                  padding: '12px 24px',
                  fontWeight: 'bold',
                  letterSpacing: '0.05em',
                  boxShadow: 'none'
                }}
              >
                GET A QUOTE
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white z-50"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed inset-0 z-40 flex items-center justify-center transition-transform duration-300 ${
          mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
        style={{ background: '#FFFFFF' }}
      >
        <div className="flex flex-col items-center gap-6 pt-48 pb-12 overflow-y-auto h-full w-full">
          <button
            onClick={() => {
              navigateTo('home');
              setMobileMenuOpen(false);
            }}
            className="text-[#0D47A1] hover:text-[#1565C0] transition-colors duration-200 text-2xl"
            style={{ letterSpacing: '0.06em', fontSize: '18px', fontWeight: '600' }}
          >
            HOME
          </button>
          <button
            onClick={() => {
              setCurrentPage('services');
              setMobileMenuOpen(false);
            }}
            className="text-[#0D47A1] hover:text-[#1565C0] transition-colors duration-200 text-2xl"
            style={{ letterSpacing: '0.06em', fontSize: '18px', fontWeight: '600' }}
          >
            SERVICES
          </button>
          <button
            onClick={() => {
              setCurrentPage('gallery');
              setMobileMenuOpen(false);
            }}
            className="text-[#0D47A1] hover:text-[#1565C0] transition-colors duration-200 text-2xl"
            style={{ letterSpacing: '0.06em', fontSize: '18px', fontWeight: '600' }}
          >
            PROJECTS
          </button>
          <button
            onClick={() => {
              setCurrentPage('technology');
              setMobileMenuOpen(false);
            }}
            className="text-[#0D47A1] hover:text-[#1565C0] transition-colors duration-200 text-2xl"
            style={{ letterSpacing: '0.06em', fontSize: '18px', fontWeight: '600' }}
          >
            OUR TECHNOLOGY
          </button>
          <button
            onClick={() => {
              setCurrentPage('team');
              setMobileMenuOpen(false);
            }}
            className="text-[#0D47A1] hover:text-[#1565C0] transition-colors duration-200 text-2xl"
            style={{ letterSpacing: '0.06em', fontSize: '18px', fontWeight: '600' }}
          >
            TEAM
          </button>
          <button
            onClick={() => {
              setCurrentPage('partners');
              setMobileMenuOpen(false);
            }}
            className="text-[#0D47A1] hover:text-[#1565C0] transition-colors duration-200 text-2xl"
            style={{ letterSpacing: '0.06em', fontSize: '18px', fontWeight: '600' }}
          >
            PARTNERS
          </button>
          <button
            onClick={() => {
              setCurrentPage('contact');
              setMobileMenuOpen(false);
            }}
            className="text-[#0D47A1] hover:text-[#1565C0] transition-colors duration-200 text-2xl"
            style={{ letterSpacing: '0.06em', fontSize: '18px', fontWeight: '600' }}
          >
            CONTACT
          </button>
          <button 
            className="bg-[#1565C0] text-white hover:bg-[#1976D2] transition-colors duration-200 mt-4"
            onClick={() => {
              setCurrentPage('contact');
              setMobileMenuOpen(false);
            }}
            style={{
              borderRadius: '4px',
              padding: '12px 24px',
              fontWeight: 'bold',
              letterSpacing: '0.05em',
              boxShadow: 'none'
            }}
          >
            GET A QUOTE
          </button>
        </div>
      </div>
    </>
  );

  // Footer Component
  const Footer = () => (
    <footer 
      className="text-[#0D47A1]"
      style={{
        background: '#FFFFFF',
        borderTop: '1px solid rgba(30, 63, 216, 0.3)'
      }}
    >
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Left Column - Brand & Address */}
          <div>
            <img 
              src={pesLogo} 
              alt="PES Field Systems" 
              className="h-24 mb-4"
              style={{ objectFit: 'contain', objectPosition: 'left center' }}
            />
            <p 
              className="text-[#0D47A1] mb-4"
              style={{ 
                fontSize: '13px', 
                lineHeight: '1.6',
                fontWeight: '600'
              }}
            >
              Safer Fields. Superior Play. Self-Sustainable.
            </p>
            <p 
              className="text-[#0D47A1]"
              style={{ 
                fontSize: '13px', 
                lineHeight: '1.6'
              }}
            >
              3460 Oakmeadow Lane<br />
              Cincinnati, Ohio 45239
            </p>
          </div>

          {/* Center Column - Quick Links */}
          <div>
            <div className="space-y-2">
              <button
                onClick={() => navigateTo('services')}
                className="block text-[#0D47A1] hover:text-[#0D47A1] transition-colors duration-200"
                style={{ fontSize: '13px' }}
              >
                Services
              </button>
              <button
                onClick={() => navigateTo('gallery')}
                className="block text-[#0D47A1] hover:text-[#0D47A1] transition-colors duration-200"
                style={{ fontSize: '13px' }}
              >
                Projects
              </button>
              <button
                onClick={() => navigateTo('technology')}
                className="block text-[#0D47A1] hover:text-[#0D47A1] transition-colors duration-200"
                style={{ fontSize: '13px' }}
              >
                Technology
              </button>
              <button
                onClick={() => navigateTo('team')}
                className="block text-[#0D47A1] hover:text-[#0D47A1] transition-colors duration-200"
                style={{ fontSize: '13px' }}
              >
                Team
              </button>
              <button
                onClick={() => navigateTo('partners')}
                className="block text-[#0D47A1] hover:text-[#0D47A1] transition-colors duration-200"
                style={{ fontSize: '13px' }}
              >
                Partners
              </button>
              <button
                onClick={() => navigateTo('contact')}
                className="block text-[#0D47A1] hover:text-[#0D47A1] transition-colors duration-200"
                style={{ fontSize: '13px' }}
              >
                Contact
              </button>
            </div>
          </div>

          {/* Right Column - CTA */}
          <div>
            <p 
              className="text-[#0D47A1] mb-4"
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: '700',
                fontSize: '16px'
              }}
            >
              Ready to build?
            </p>
            <a 
              href="#contact-form"
              className="inline-block text-[#0D47A1] px-6 py-3 transition-colors duration-200"
              style={{
                background: '#1565C0',
                borderRadius: '4px',
                fontSize: '14px',
                fontWeight: '700'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#1976D2'}
              onMouseLeave={(e) => e.currentTarget.style.background = '#1565C0'}
            >
              Get a Quote
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div 
          className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4"
          style={{
            borderTop: '1px solid rgba(183, 198, 207, 0.15)'
          }}
        >
          <p className="text-[#0D47A1]" style={{ fontSize: '12px' }}>
            Copyright 2026 PES Field Systems
          </p>
          <p className="text-[#0D47A1]" style={{ fontSize: '12px' }}>
            <a href="https://bestwebsites.tech" target="_blank" rel="noopener noreferrer" style={{ color: "#BBDEFB", textDecoration: "underline" }}>Built by Best Websites LLC</a>
          </p>
        </div>
      </div>
    </footer>
  );

  // SERVICES PAGE
  if (currentPage === 'services') {
    return (
      <div className="min-h-screen" style={{ background: '#FFFFFF' }}>
        <Navigation />

        {/* Hero Section */}
        <section
          className="pt-48 pb-32"
          style={{
            background: 'linear-gradient(180deg, #0D47A1 0%, #1565C0 100%)'
          }}
        >
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center" style={{ background: "rgba(0,0,0,0.55)", borderRadius: "12px", padding: "48px 40px", backdropFilter: "blur(2px)" }}>
              <p
                className="uppercase mb-6 text-[#1565C0]"
                style={{
                  fontSize: '12px',
                  letterSpacing: '0.14em',
                  fontWeight: '700'
                }}
              >
                What We Build
              </p>
              <h1
                className="text-white mb-8"
                style={{
                  fontFamily: 'Rajdhani, sans-serif',
                  fontWeight: '700',
                  fontSize: '64px',
                  lineHeight: '1.1',
                  letterSpacing: '-0.02em'
                }}
              >
                Our Services
              </h1>
              <div className="w-24 h-1 bg-[#1565C0] mx-auto mb-10"></div>
              <p
                className="text-white max-w-3xl mx-auto"
                style={{
                  fontSize: '18px',
                  lineHeight: '1.7'
                }}
              >
              PES Field Systems partners closely with schools, municipalities, Miracle League organizations, and athletic programs nationwide to design and build synthetic turf fields that meet your budget, permitting, and schedule requirements. Using in-house construction resources or licensed subcontractors under our direct supervision, we deliver custom athletic fields and outdoor recreation spaces with industry-standard performance warranties.              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-32" style={{ background: '#FFFFFF' }}>
          <div className="container mx-auto px-6">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Baseball & Softball */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="group"
                  style={{
                    background: 'rgba(30, 63, 216, 0.18)',
                    border: '2px solid rgba(30, 63, 216, 0.2)',
                    borderRadius: '12px',
                    padding: '32px',
                    transition: 'all 0.3s ease'
                  }}
                  whileHover={{ scale: 1.03 }}
                >
                  <Trophy className="w-10 h-10 text-[#1565C0] mb-4" />
                  <h3
                    className="text-white mb-3"
                    style={{
                      fontSize: '20px',
                      fontWeight: '700'
                    }}
                  >
                    Baseball & Softball Fields
                  </h3>
                  <p className="text-[#2D3748]" style={{ fontSize: '15px', lineHeight: '1.6' }}>
                    Professional-grade diamonds feature permanent or movable pitching mounds and bases, with a poured-in-place composite layer beneath the turf for consistent fielding and sliding performance.
                  </p>
                </motion.div>

                {/* Soccer & Lacrosse */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="group"
                  style={{
                    background: 'rgba(30, 63, 216, 0.18)',
                    border: '2px solid rgba(30, 63, 216, 0.2)',
                    borderRadius: '12px',
                    padding: '32px',
                    transition: 'all 0.3s ease'
                  }}
                  whileHover={{ scale: 1.03 }}
                >
                  <Zap className="w-10 h-10 text-[#1565C0] mb-4" />
                  <h3
                    className="text-white mb-3"
                    style={{
                      fontSize: '20px',
                      fontWeight: '700'
                    }}
                  >
                    Soccer & Lacrosse Fields
                  </h3>
                  <p className="text-[#2D3748]" style={{ fontSize: '15px', lineHeight: '1.6' }}>
                    Engineered to reduce heat index, deliver consistent bounce and playability, and eliminate granular infill from shoes and equipment.
                  </p>
                </motion.div>

                {/* Football */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="group"
                  style={{
                    background: 'rgba(30, 63, 216, 0.18)',
                    border: '2px solid rgba(30, 63, 216, 0.2)',
                    borderRadius: '12px',
                    padding: '32px',
                    transition: 'all 0.3s ease'
                  }}
                  whileHover={{ scale: 1.03 }}
                >
                  <Shield className="w-10 h-10 text-[#1565C0] mb-4" />
                  <h3
                    className="text-white mb-3"
                    style={{
                      fontSize: '20px',
                      fontWeight: '700'
                    }}
                  >
                    Football Fields
                  </h3>
                  <p className="text-[#2D3748]" style={{ fontSize: '15px', lineHeight: '1.6' }}>
                    Regulation fields built for safety, performance, and long-term durability, while maintaining a Controlled Heat Index and cleaner play.
                  </p>
                </motion.div>

                {/* Golf Putting Greens */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="group"
                  style={{
                    background: 'rgba(30, 63, 216, 0.18)',
                    border: '2px solid rgba(30, 63, 216, 0.2)',
                    borderRadius: '12px',
                    padding: '32px',
                    transition: 'all 0.3s ease'
                  }}
                  whileHover={{ scale: 1.03 }}
                >
                  <Gauge className="w-10 h-10 text-[#1565C0] mb-4" />
                  <h3
                    className="text-white mb-3"
                    style={{
                      fontSize: '20px',
                      fontWeight: '700'
                    }}
                  >
                    Golf Putting Greens
                  </h3>
                  <p className="text-[#2D3748]" style={{ fontSize: '15px', lineHeight: '1.6' }}>
                    Custom-built putting greens delivering precision surfaces and true roll consistency.
                  </p>
                </motion.div>

                {/* Adaptive Fields */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="group"
                  style={{
                    background: 'rgba(30, 63, 216, 0.18)',
                    border: '2px solid rgba(30, 63, 216, 0.2)',
                    borderRadius: '12px',
                    padding: '32px',
                    transition: 'all 0.3s ease'
                  }}
                  whileHover={{ scale: 1.03 }}
                >
                  <Heart className="w-10 h-10 text-[#1565C0] mb-4" />
                  <h3
                    className="text-white mb-3"
                    style={{
                      fontSize: '20px',
                      fontWeight: '700'
                    }}
                  >
                    Adaptive Fields
                  </h3>
                  <p className="text-[#2D3748]" style={{ fontSize: '15px', lineHeight: '1.6' }}>
                    Inclusive field designs that support athletes of all abilities and accessibility needs.
                  </p>
                </motion.div>

                {/* Playground & Play Areas */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="group"
                  style={{
                    background: 'rgba(30, 63, 216, 0.18)',
                    border: '2px solid rgba(30, 63, 216, 0.2)',
                    borderRadius: '12px',
                    padding: '32px',
                    transition: 'all 0.3s ease'
                  }}
                  whileHover={{ scale: 1.03 }}
                >
                  <Users className="w-10 h-10 text-[#1565C0] mb-4" />
                  <h3
                    className="text-white mb-3"
                    style={{
                      fontSize: '20px',
                      fontWeight: '700'
                    }}
                  >
                    Playground & Play Areas
                  </h3>
                  <p className="text-[#2D3748]" style={{ fontSize: '15px', lineHeight: '1.6' }}>
                    Safe, age-appropriate outdoor spaces designed for learning, movement, and play.
                  </p>
                </motion.div>

                {/* Parks & Recreation */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="group"
                  style={{
                    background: 'rgba(30, 63, 216, 0.18)',
                    border: '2px solid rgba(30, 63, 216, 0.2)',
                    borderRadius: '12px',
                    padding: '32px',
                    transition: 'all 0.3s ease'
                  }}
                  whileHover={{ scale: 1.03 }}
                >
                  <Leaf className="w-10 h-10 text-[#1565C0] mb-4" />
                  <h3
                    className="text-white mb-3"
                    style={{
                      fontSize: '20px',
                      fontWeight: '700'
                    }}
                  >
                    Parks & Recreation
                  </h3>
                  <p className="text-[#2D3748]" style={{ fontSize: '15px', lineHeight: '1.6' }}>
                    Community-focused spaces including trails, playgrounds, and gathering areas.
                  </p>
                </motion.div>

                {/* Custom Projects */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  className="group"
                  style={{
                    background: 'rgba(30, 63, 216, 0.18)',
                    border: '2px solid rgba(30, 63, 216, 0.2)',
                    borderRadius: '12px',
                    padding: '32px',
                    transition: 'all 0.3s ease'
                  }}
                  whileHover={{ scale: 1.03 }}
                >
                  <Sparkles className="w-10 h-10 text-[#1565C0] mb-4" />
                  <h3
                    className="text-white mb-3"
                    style={{
                      fontSize: '20px',
                      fontWeight: '700'
                    }}
                  >
                    Custom Projects
                  </h3>
                  <p className="text-[#2D3748]" style={{ fontSize: '15px', lineHeight: '1.6' }}>
                    Unique outdoor environments tailored to your vision, site conditions, and goals.
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section
          className="py-32"
          style={{
            background: 'linear-gradient(135deg, #1565C0 0%, #1976D2 100%)'
          }}
        >
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2
                className="text-white mb-6"
                style={{
                  fontFamily: 'Rajdhani, sans-serif',
                  fontWeight: '700',
                  fontSize: '56px',
                  lineHeight: '1.2'
                }}
              >
                Ready to start your project?
              </h2>
              <p className="text-white mb-10 opacity-90" style={{ fontSize: '18px', lineHeight: '1.6' }}>
                Let's discuss how PES Field Systems can bring your vision to life with our patented technology and expert team.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  onClick={() => navigateTo('contact')}
                  className="px-10 py-4 bg-white text-[#1565C0] hover:bg-[#E6E6E6] transition-all duration-200"
                  style={{
                    fontSize: '16px',
                    fontWeight: '700',
                    borderRadius: '8px',
                    letterSpacing: '0.05em'
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Get Started
                </motion.button>
                <motion.button
                  onClick={() => navigateTo('technology')}
                  className="px-10 py-4 bg-transparent text-white border-2 border-white hover:bg-white hover:text-[#1565C0] transition-all duration-200"
                  style={{
                    fontSize: '16px',
                    fontWeight: '700',
                    borderRadius: '8px',
                    letterSpacing: '0.05em'
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Learn About Our Technology
                </motion.button>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    );
  }

  // HOME PAGE
  if (currentPage === 'home') {
    return (
      <div className="min-h-screen" style={{ background: '#FFFFFF' }}>
        <Navigation />

        {/* Hero Section */}
        <section 
          className="relative min-h-screen flex items-center pt-20 overflow-hidden"
        >
          {/* Background Image with Parallax */}
          <div className="absolute inset-0">
            <div
              style={{
                transform: typeof window !== 'undefined' && window.innerWidth > 768 ? `translateY(${scrollY * 0.5}px)` : 'none',
                  transition: 'transform 0.1s ease-out',
                  height: '120%',
                  width: '100%',
                  position: 'absolute',
                top: '-10%',
              }}
            >
              <img
                src="/HomepageHero_Montana.png"
                alt="Athletic Field Background"
                className="w-full h-full"
                style={{
                  objectFit: 'cover',
                  objectPosition: 'center'
                }}
              />
            </div>

          </div>

          {/* Content */}
          <div className="container relative mx-auto px-6 py-24">
            <div className="max-w-4xl mx-auto text-center">
              <motion.p 
                className="text-white mb-6 uppercase"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                style={{ 
                  fontSize: '12px', 
                  letterSpacing: '0.12em',
                  fontWeight: '600',
                  textShadow: '0 2px 12px rgba(0,0,0,0.6)'
                }}
              >
                U.S. Patented Technology
              </motion.p>
              
              <motion.h1 
                className="text-white mb-8 hero-h1-animate"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: '700',
                  fontSize: 'clamp(40px, 8vw, 72px)',
                  lineHeight: '1.1',
                  letterSpacing: '-0.03em',
                  textShadow: '0 2px 20px rgba(0,0,0,0.5), 0 1px 6px rgba(0,0,0,0.4)'
                }}
              >
                Safer Fields.  Superior Play.  Self-Sustainable.<br />
              </motion.h1>
              
              <motion.p 
                className="text-white mb-10 hero-subheadline-animate mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                style={{
                  fontSize: '18px',
                  lineHeight: '1.6',
                  maxWidth: '520px',
                  textShadow: '0 2px 16px rgba(0,0,0,0.6), 0 1px 4px rgba(0,0,0,0.5)'
                }}
              >
                The only synthetic turf system with a U.S. patent delivering uncompromised fall impact safety, cooler surface temperatures, and significantly lower maintenance costs for athletes of all abilities nationwide
               </motion.p>
              <div className="flex flex-wrap gap-4 justify-center">
                <motion.button 
                  className="bg-[#1565C0] text-white hover:bg-[#1976D2] transition-colors duration-200"
                  onClick={() => navigateTo('contact')}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: '0 10px 30px rgba(30, 63, 216, 0.4)'
                  }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  style={{
                    borderRadius: '4px',
                    padding: '14px 28px',
                    fontWeight: 'bold',
                    letterSpacing: '0.02em'
                  }}
                >
                  Tell Us About Your Project
                </motion.button>
                
                <motion.button 
                 className="bg-white text-[#0D47A1] border-2 border-white hover:bg-[#E3F2FD] transition-colors duration-200 font-bold shadow-lg"
                  onClick={() => navigateTo('gallery')}
                  whileHover={{ 
                    scale: 1.05,
                    borderColor: '#1976D2'
                  }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  style={{
                    borderRadius: '4px',
                    padding: '14px 28px',
                    fontWeight: 'bold',
                    letterSpacing: '0.02em'
                  }}
                >
                  See Our Work
                </motion.button>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-10 left-1/2"
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: 1,
              y: [0, 10, 0]
            }}
            transition={{
              opacity: { delay: 0.8, duration: 0.6 },
              y: { 
                repeat: Infinity,
                duration: 1.5,
                ease: 'easeInOut'
              }
            }}
            style={{ transform: 'translateX(-50%)' }}
          >
            <div
              className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2"
            >
              <motion.div
                className="w-1.5 h-1.5 bg-white rounded-full"
                animate={{ y: [0, 16, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  ease: 'easeInOut'
                }}
              />
            </div>
          </motion.div>

          {/* Bottom horizontal rule */}
          <div 
            className="absolute bottom-0 left-0 right-0"
            style={{
              height: '1px',
              background: 'rgba(30, 63, 216, 0.3)'
            }}
          />
        </section>

        {/* Three Pillars Bar */}
        <section 
          className="w-full flex items-center"
          style={{ 
            height: '140px',
            background: 'linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 100%)'
          }}
        >
          <div className="container mx-auto px-6">
            <div className="flex items-center justify-between max-w-5xl mx-auto">
              {/* Item 1: Safer Fields */}
              <div className="flex items-center gap-3">
                <Shield className="w-10 h-10 text-[#1565C0]" strokeWidth={2} />
                <div>
                  <div 
                    style={{ 
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: '700',
                      fontSize: '18px',
                      color: '#0A1428'
                    }}
                  >
                    Safer Fields
                  </div>
                  <div 
                    style={{ fontSize: '14px', color: '#4A5568' }}
                  >
                    Patented fall impact protection
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div 
                className="h-16 w-px"
                style={{ background: 'rgba(10, 20, 40, 0.08)' }}
              />

              {/* Item 2: Superior Play */}
              <div className="flex items-center gap-3">
                <Gauge className="w-10 h-10 text-[#1565C0]" strokeWidth={2} />
                <div>
                  <div 
                    style={{ 
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: '700',
                      fontSize: '18px',
                      color: '#0A1428'
                    }}
                  >
                    Superior Play
                  </div>
                  <div 
                    style={{ fontSize: '14px', color: '#4A5568' }}
                  >
                    Engineered for athletes of all abilities
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div 
                className="h-16 w-px"
                style={{ background: 'rgba(10, 20, 40, 0.08)' }}
              />

              {/* Item 3: Self-Sustainable */}
              <div className="flex items-center gap-3">
                <Leaf className="w-10 h-10 text-[#1565C0]" strokeWidth={2} />
                <div>
                  <div 
                    style={{ 
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: '700',
                      fontSize: '18px',
                      color: '#0A1428'
                    }}
                  >
                    Self-Sustainable
                  </div>
                  <div 
                    style={{ fontSize: '14px', color: '#4A5568' }}
                  >
                    Low maintenance. Long-lasting.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Current Clients Section */}
        <section
          className="py-8"
          style={{
            background: '#F7F9FC'
          }}
        >
          <div className="container mx-auto px-6">
            <div className="max-w-7xl mx-auto text-center">
              <h2
                className="mb-6"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: '700',
                  fontSize: '24px',
                  color: '#0A1428',
                  letterSpacing: '-0.02em'
                }}
              >
                Clients
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 items-center">
                {/* Client Logo 1 - LaSalle High School */}
                <div
                  className="flex items-center justify-center h-64 transition-all duration-300 cursor-pointer"
                >
                  <img
                    src={lasalleClientLogo}
                    alt="LaSalle High School"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                {/* Client Logo 2 */}
                <div
                  className="flex items-center justify-center h-64 transition-all duration-300 cursor-pointer"
                >
                  <img
                    src={client2Logo}
                    alt="Mid-America Ballyard"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                {/* Client Logo 3 */}
                <div
                  className="flex items-center justify-center h-64 transition-all duration-300 cursor-pointer"
                >
                  <img
                    src={client3Logo}
                    alt="Miracle League of NW Montana"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                {/* Client Logo 4 */}
                <div
                  className="flex items-center justify-center h-64 transition-all duration-300 cursor-pointer"
                >
                  <img
                    src={client4Logo}
                    alt="Miracle League of Plymouth"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                {/* Client Logo 5 */}
                <div
                  className="flex items-center justify-center h-64 transition-all duration-300 cursor-pointer"
                >
                  <img
                    src={client5Logo}
                    alt="Miracle League of Central Florida"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Technology Section */}
        <section
          className="py-40"
          style={{
            background: 'linear-gradient(135deg, #0D47A1 0%, #1565C0 100%)'
          }}
        >
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Left Column - 55% */}
                <div className="lg:col-span-7">
                  {/* Eyebrow */}
                  <p
                    className="uppercase mb-6"
                    style={{
                      fontSize: '12px',
                      letterSpacing: '0.14em',
                      fontWeight: '700',
                      color: 'rgba(255, 255, 255, 0.8)'
                    }}
                  >
                    U.S. Patented Turf Technology, Cincinnati, Ohio
                  </p>

                  {/* Heading */}
                  <h2
                    className="text-white mb-4"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: '700',
                      fontSize: '56px',
                      lineHeight: '1.2'
                    }}
                  >
                    The science behind safer fields.
                  </h2>
                  <div className="w-24 h-1 bg-white mb-8"></div>

                  {/* Body Paragraphs */}
                  <div className="space-y-4 mb-10">
                    <p className="text-white/90" style={{ fontSize: '16px', lineHeight: '1.6' }}>
                      Our patented technology regulates granular infill placement beneath synthetic turf surfaces.
                      Unlike traditional systems where infill sits loose on top, our regulated approach ensures consistent
                      fall protection across the entire field.
                    </p>
                    <p className="text-white/90" style={{ fontSize: '16px', lineHeight: '1.6' }}>
                      This innovation delivers significantly cooler surface temperatures, eliminates infill migration into
                      shoes and equipment, and maintains optimal performance standards year after year.
                    </p>
                  </div>

                  {/* Three Stat Callouts */}
                  <div className="grid grid-cols-3 gap-6 mb-10">
                    <div style={{ borderTop: '2px solid #1565C0', paddingTop: '12px' }}>
                      <p
                        className="text-white"
                        style={{
                          fontSize: '14px',
                          fontWeight: '700',
                          lineHeight: '1.4'
                        }}
                      >
                        Uncompromised Fall Safety
                      </p>
                    </div>
                    <div style={{ borderTop: '2px solid #1565C0', paddingTop: '12px' }}>
                      <p
                        className="text-white"
                        style={{
                          fontSize: '14px',
                          fontWeight: '700',
                          lineHeight: '1.4'
                        }}
                      >
                        Cooler Surface Temps
                      </p>
                    </div>
                    <div style={{ borderTop: '2px solid #1565C0', paddingTop: '12px' }}>
                      <p
                        className="text-white"
                        style={{
                          fontSize: '14px',
                          fontWeight: '700',
                          lineHeight: '1.4'
                        }}
                      >
                        Zero Infill Migration
                      </p>
                    </div>
                  </div>

                  {/* CTA Link */}
                  <button
                    onClick={() => navigateTo('technology')}
                    className="text-white inline-flex items-center gap-2 hover:text-white/90 transition-colors"
                    style={{
                      fontSize: '16px',
                      fontWeight: '600'
                    }}
                  >
                    Learn About Our Technology
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Right Column - 45% Technical Diagram */}
                <div className="lg:col-span-5">
                  <div
                    style={{
                      background: '#FFFFFF',
                      borderRadius: '8px',
                      padding: '40px 32px',
                      border: '2px solid #1565C0'
                    }}
                  >
                    {/* Cross-section diagram */}
                    <div className="space-y-6">
                      <div className="text-center mb-6">
                        <p
                          className="text-white"
                          style={{
                            fontSize: '14px',
                            fontWeight: '700',
                            letterSpacing: '0.05em'
                          }}
                        >
                          TURF CROSS-SECTION
                        </p>
                      </div>

                      {/* Layer visualization */}
                      <div className="space-y-3">
                        {/* Layer 1 */}
                        <div
                          style={{
                            background: 'rgba(30, 63, 216, 0.20)',
                            border: '1px solid #1565C0',
                            borderRadius: '4px',
                            padding: '16px',
                            borderLeft: '4px solid #1565C0'
                          }}
                        >
                          <p className="text-[#1565C0]" style={{ fontSize: '13px', fontWeight: '700', marginBottom: '4px' }}>
                            Synthetic Turf Surface
                          </p>
                          <p className="text-[#1565C0]/70" style={{ fontSize: '11px' }}>
                            Professional-grade playing surface
                          </p>
                        </div>

                        {/* Layer 2 - Patent Layer */}
                        <div
                          style={{
                            background: 'rgba(30, 63, 216, 0.20)',
                            border: '2px solid #1565C0',
                            borderRadius: '4px',
                            padding: '16px',
                            borderLeft: '4px solid #1565C0'
                          }}
                        >
                          <p className="text-[#1565C0]" style={{ fontSize: '13px', fontWeight: '700', marginBottom: '4px' }}>
                            Regulated Infill ★
                          </p>
                          <p className="text-[#1565C0]/70" style={{ fontSize: '11px' }}>
                            Patented placement technology
                          </p>
                        </div>

                        {/* Layer 3 */}
                        <div
                          style={{
                            background: 'rgba(30, 63, 216, 0.20)',
                            border: '1px solid #1565C0',
                            borderRadius: '4px',
                            padding: '16px',
                            borderLeft: '4px solid #1565C0'
                          }}
                        >
                          <p className="text-[#1565C0]" style={{ fontSize: '13px', fontWeight: '700', marginBottom: '4px' }}>
                            Shock Absorption Layer
                          </p>
                          <p className="text-[#1565C0]/70" style={{ fontSize: '11px' }}>
                            Fall impact protection system
                          </p>
                        </div>

                        {/* Layer 4 */}
                        <div
                          style={{
                            background: 'rgba(30, 63, 216, 0.20)',
                            border: '1px solid #1565C0',
                            borderRadius: '4px',
                            padding: '16px',
                            borderLeft: '4px solid #1565C0'
                          }}
                        >
                          <p className="text-[#1565C0]" style={{ fontSize: '13px', fontWeight: '700', marginBottom: '4px' }}>
                            Base & Drainage
                          </p>
                          <p className="text-[#1565C0]/70" style={{ fontSize: '11px' }}>
                            Engineered foundation
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#1565C0]/30">
                        <p className="text-[#1976D2]" style={{ fontSize: '11px', fontWeight: '600' }}>
                          ★ U.S. Patent Protected Technology
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Brand Pillars Section */}
        <section className="py-40" style={{ background: '#FFFFFF' }}>
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-20">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <Badge className="bg-[#1976D2]/20 text-[#1976D2] border border-[#BBDEFB] mb-6 font-bold tracking-wider">
                    OUR FOUNDATION
                  </Badge>
                  <h2 className="text-6xl md:text-7xl font-black text-[#1A202C] mb-6 tracking-tight">
                    THREE CORE PILLARS
                  </h2>
                  <div className="w-24 h-1 bg-[#1565C0] mx-auto mb-6"></div>
                  <p className="text-xl text-[#2D3748] max-w-2xl mx-auto">
                    Every PES Field Systems installation is built on these fundamental principles
                  </p>
                </motion.div>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {brandPillars.map((pillar, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                  >
                    <Card className="bg-[#E3F2FD] border-[#BBDEFB] hover:border-[#1976D2] transition-all hover:shadow-2xl hover:shadow-[#1565C0]/20 group h-full">
                      <CardContent className="p-10 text-center">
                        <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-r from-[#1565C0] via-[#1976D2] to-[#BBDEFB] rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                          <pillar.icon className="w-12 h-12 text-[#1565C0]" />
                        </div>
                        <h3 className="text-2xl font-black text-[#0D47A1] mb-4 tracking-wide">
                          {pillar.title}
                        </h3>
                        <p className="text-[#2D3748] leading-relaxed">
                          {pillar.description}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CENTERPIECE: Before/After Transformation Slider */}
        <section
          className="py-40 relative overflow-hidden"
          style={{
            background: 'linear-gradient(180deg, #0D47A1 0%, #1565C0 100%)'
          }}
        >
          <div className="container mx-auto px-6">
            <div className="max-w-7xl mx-auto">
              {/* Title */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
              >
                <h2
                  className="text-white mb-8"
                  style={{
                    fontFamily: 'Rajdhani, sans-serif',
                    fontWeight: '700',
                    fontSize: 'clamp(48px, 8vw, 72px)',
                    lineHeight: '1.1',
                    letterSpacing: '0.02em',
                    textTransform: 'uppercase'
                  }}
                >
                  Witness The Transformation
                </h2>
              </motion.div>

              {/* Elfsight Before and After Slider */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mb-12"
              >
                <div
                  className="elfsight-app-37404716-ca71-432b-96ab-cb969861acb0"
                  data-elfsight-app-lazy
                ></div>
              </motion.div>

              {/* Stats Bar */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="grid grid-cols-2 gap-8 mb-12 max-w-sm mx-auto md:flex md:flex-wrap md:justify-center md:items-center md:max-w-none"
                style={{
                  borderTop: '1px solid rgba(79, 115, 214, 0.3)',
                  borderBottom: '1px solid rgba(79, 115, 214, 0.3)',
                  paddingTop: '24px',
                  paddingBottom: '24px'
                }}
              >
                <div className="text-center">
                  <div
                    className="text-[#1976D2]"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: '700',
                      fontSize: '32px'
                    }}
                  >
                    25+
                  </div>
                  <div
                    className="text-white"
                    style={{
                      fontSize: '14px',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase'
                    }}
                  >
                    Fields Transformed
                  </div>
                </div>

               <div
                  className="hidden md:block h-12 w-px"
                  style={{ background: 'rgba(79, 115, 214, 0.3)' }}
                />

                <div className="text-center">
                  <div
                    className="text-[#1976D2]"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: '700',
                      fontSize: '32px'
                    }}
                  >
                    Controlled
                  </div>
                  <div
                    className="text-white"
                    style={{
                      fontSize: '14px',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase'
                    }}
                  >
                    Heat Index
                  </div>
                </div>

                <div
                  className="h-12 w-px"
                  style={{ background: 'rgba(79, 115, 214, 0.3)' }}
                />

                <div className="text-center">
                  <div
                    className="text-[#1976D2]"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: '700',
                      fontSize: '32px'
                    }}
                  >
                    Zero
                  </div>
                  <div
                    className="text-white"
                    style={{
                      fontSize: '14px',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase'
                    }}
                  >
                    Infill Migration
                  </div>
                </div>

                <div
                  className="h-12 w-px"
                  style={{ background: 'rgba(79, 115, 214, 0.3)' }}
                />

                <div className="text-center">
                  <div
                    className="text-[#1976D2]"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: '700',
                      fontSize: '32px'
                    }}
                  >
                    10+
                  </div>
                  <div
                    className="text-white"
                    style={{
                      fontSize: '14px',
                      letterSpacing: '0.05em',
                      textTransform: 'uppercase'
                    }}
                  >
                    Year Lifespan
                  </div>
                </div>
              </motion.div>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-center"
              >
                <motion.button
                  onClick={() => navigateTo('gallery')}
                  className="bg-[#1565C0] text-white hover:bg-[#1976D2] transition-colors duration-200"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: '0 10px 30px rgba(30, 63, 216, 0.4)'
                  }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    borderRadius: '4px',
                    padding: '16px 32px',
                    fontWeight: 'bold',
                    letterSpacing: '0.05em',
                    fontSize: '16px'
                  }}
                >
                  See Full Project Gallery
                </motion.button>
              </motion.div>
            </div>
          </div>
        </section>

        <div style={{ width: '100%', height: '2px', background: '#1565C0' }}></div>

        {/* What We Build Section */}
        <section className="py-40" style={{ background: '#FFFFFF', borderTop: '2px solid #1565C0', borderBottom: '2px solid #1565C0' }}>
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              {/* Section Header */}
              <div className="mb-16">
                <p
                  className="uppercase mb-6"
                  style={{
                    fontSize: '12px',
                    letterSpacing: '0.14em',
                    color: '#1976D2',
                    fontWeight: '600'
                  }}
                >
                  What We Build
                </p>
                <h2
                  className="text-[#0D47A1] mb-4"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: '700',
                    fontSize: '56px',
                    lineHeight: '1.2'
                  }}
                >
                  Every surface. Every athlete. Every ability.
                </h2>
                <div className="w-24 h-1 bg-[#1565C0]"></div>
              </div>

              {/* Services Grid - 8 cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {services.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{
                      delay: index * 0.05,
                      duration: 0.6,
                      type: 'spring',
                      bounce: 0.4
                    }}
                    whileHover={{
                      scale: 1.05,
                      y: -8,
                      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
                      transition: { duration: 0.3 }
                    }}
                    style={{
                      background: '#E3F2FD',
                      border: '1px solid #BBDEFB',
                      borderLeft: '4px solid #1565C0',
                      borderRadius: '8px',
                      padding: '28px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '16px',
                    }}
                  >
                    {/* Icon */}
                    <motion.div
                      whileHover={{ rotate: 10, scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <service.icon
                        className="text-[#1565C0]"
                        style={{
                          width: '36px',
                          height: '36px',
                          strokeWidth: '2px'
                        }}
                      />
                    </motion.div>

                    {/* Service Name */}
                    <h3
                      className="text-[#0D47A1]"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: '700',
                        fontSize: '18px',
                        lineHeight: '1.3'
                      }}
                    >
                      {service.title}
                    </h3>

                    {/* Service Description */}
                    <p
                      style={{
                        fontSize: '14px',
                        lineHeight: '1.6',
                        color: '#4A5568'
                      }}
                    >
                      {service.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div style={{ width: '100%', height: '2px', background: '#1565C0' }}></div>

        {/* Featured Projects Section */}
        <section id="featured-projects" className="py-40" style={{ background: '#FFFFFF' }}>
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              {/* Section Header */}
              <div className="mb-16">
                <p 
                  className="text-[#1976D2] uppercase mb-6"
                  style={{
                    fontSize: '12px',
                    letterSpacing: '0.14em',
                    fontWeight: '600'
                  }}
                >
                  Our Work
                </p>
                <h2 
                  className="text-[#1A202C] mb-4"
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: '700',
                    fontSize: '56px',
                    lineHeight: '1.2'
                  }}
                >
                  Built. Proven. Trusted.
                </h2>
                <div className="w-24 h-1 bg-[#1565C0]"></div>
              </div>

              {/* Projects Grid - Tighter Horizontal Layout */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {featuredProjects.map((project, index) => (
                  <div key={index}>
                    <div
                      className="overflow-hidden h-full"
                      style={{
                        background: 'rgba(30, 63, 216, 0.20)',
                        border: '2px solid rgba(30, 63, 216, 0.3)',
                        borderRadius: '8px'
                      }}
                    >
                      {/* Image Container with fixed height */}
                      <div className="relative overflow-hidden" style={{ height: '200px' }}>
                        <img
                          src={project.image}
                          alt={project.name}
                          className="w-full h-full object-cover transition-transform duration-300 ease-in-out hover:scale-[1.05]"
                        />
                      </div>
                      {/* Content Area */}
                      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '140px' }}>
                        <div>
                          <h3
                            className="text-[#1A202C] mb-1"
                            style={{
                              fontFamily: 'Inter, sans-serif',
                              fontWeight: '700',
                              fontSize: '14px',
                              lineHeight: '1.3'
                            }}
                          >
                            {project.name}
                          </h3>
                          <p className="text-[#2D3748] mb-1" style={{ fontSize: '12px' }}>
                            {project.location}
                          </p>
                          <p
                            className="text-[#1976D2] mb-3"
                            style={{ fontSize: '12px', fontWeight: '600' }}
                          >
                            {project.type}
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            navigateTo('project-detail', project.slug);
                          }}
                          className="bg-[#1565C0] text-white hover:bg-[#1976D2] transition-colors duration-200 w-full"
                          style={{
                            borderRadius: '4px',
                            padding: '8px 12px',
                            fontSize: '12px',
                            fontWeight: '600',
                            letterSpacing: '0.05em'
                          }}
                        >
                          View Project
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* What They Say Section */}
        <section className="py-40" style={{ background: '#E3F2FD' }}>
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              {/* Section Header */}
              <div className="mb-16 text-center">
                <p 
                  className="uppercase mb-6"
                  style={{
                    fontSize: '12px',
                    letterSpacing: '0.14em',
                    color: '#1976D2',
                    fontWeight: '600'
                  }}
                >
                  Testimonials
                </p>
                <h2 
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: '700',
                    fontSize: '56px',
                    lineHeight: '1.2',
                    color: '#0A1428',
                    marginBottom: '16px'
                  }}
                >
                  Trusted by leaders who know what elite looks like.
                </h2>
                <div className="w-24 h-1 mx-auto" style={{ background: '#1565C0' }}></div>
              </div>

              {/* Testimonials Grid - Static, No Carousel */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={index}
                    style={{
                      background: 'white',
                      borderRadius: '12px',
                      padding: '40px 32px',
                      position: 'relative',
                      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center'
                    }}
                  >
                    {/* Headshot at top */}
                    {testimonial.image ? (
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        style={{
                          width: '200px',
                          height: '200px',
                          borderRadius: '50%',
                          border: '4px solid #1565C0',
                          objectFit: 'cover',
                          marginBottom: '24px'
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          width: '200px',
                          height: '200px',
                          borderRadius: '50%',
                          border: '4px solid #1565C0',
                          background: '#E6E6E6',
                          marginBottom: '24px'
                        }}
                      />
                    )}

                    {/* Decorative Quote Mark */}
                    <div
                      style={{
                        fontSize: '60px',
                        lineHeight: '1',
                        color: '#1565C0',
                        opacity: '0.2',
                        fontFamily: 'Georgia, serif',
                        fontWeight: '700',
                        marginBottom: '16px'
                      }}
                    >
                      "
                    </div>

                    {/* Quote Text */}
                    <p
                      style={{
                        fontSize: '16px',
                        lineHeight: '1.7',
                        fontStyle: 'italic',
                        color: '#0A1428',
                        marginBottom: '24px'
                      }}
                    >
                      {testimonial.quote}
                    </p>

                    {/* Attribution */}
                    <div style={{ textAlign: 'center' }}>
                      <p
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontWeight: '700',
                          fontSize: '18px',
                          marginBottom: '6px',
                          color: '#0A1428'
                        }}
                      >
                        {testimonial.name}
                      </p>
                      <p
                        style={{
                          fontSize: '15px',
                          lineHeight: '1.5',
                          color: '#1976D2'
                        }}
                      >
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Work With PES Section */}
        <section className="py-40" style={{ background: '#FFFFFF' }}>
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              {/* Section Header */}
              <div className="mb-20 text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <p
                    className="uppercase mb-6"
                    style={{
                      fontSize: '12px',
                      letterSpacing: '0.14em',
                      color: '#1976D2',
                      fontWeight: '600'
                    }}
                  >
                    Get Started
                  </p>
                  <h2
                    className="text-[#1A202C] mb-4"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: '700',
                      fontSize: '56px',
                      lineHeight: '1.2'
                    }}
                  >
                    Ready to transform your field?
                  </h2>
                  <div className="w-24 h-1 bg-[#1565C0] mx-auto"></div>
                </motion.div>
              </div>

              {/* 3-Column CTA Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Column 1: Build Your Field */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="group"
                  style={{
                    background: 'rgba(30, 63, 216, 0.20)',
                    border: '2px solid rgba(30, 63, 216, 0.3)',
                    borderRadius: '12px',
                    padding: '40px 32px',
                    textAlign: 'center',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <Building className="w-16 h-16 text-[#1976D2] mx-auto mb-6" />
                  <h3
                    className="text-[#1A202C] mb-4"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: '700',
                      fontSize: '24px'
                    }}
                  >
                    Build Your Field
                  </h3>
                  <p
                    className="text-[#2D3748] mb-8"
                    style={{
                      fontSize: '15px',
                      lineHeight: '1.6'
                    }}
                  >
                    Start a conversation about your next project. We'll guide you through specs, timelines, and budgets.
                  </p>
                  <motion.button
                    onClick={() => navigateTo('contact')}
                    className="bg-[#1565C0] text-white hover:bg-[#1976D2] transition-colors duration-200 w-full"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      borderRadius: '8px',
                      padding: '14px 24px',
                      fontWeight: 'bold',
                      letterSpacing: '0.05em',
                      fontSize: '14px'
                    }}
                  >
                    Contact Us
                  </motion.button>
                </motion.div>

                {/* Column 2: Partner With Us */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="group"
                  style={{
                    background: 'rgba(30, 63, 216, 0.20)',
                    border: '2px solid rgba(30, 63, 216, 0.3)',
                    borderRadius: '12px',
                    padding: '40px 32px',
                    textAlign: 'center',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <Users className="w-16 h-16 text-[#1976D2] mx-auto mb-6" />
                  <h3
                    className="text-[#1A202C] mb-4"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: '700',
                      fontSize: '24px'
                    }}
                  >
                    Partner With Us
                  </h3>
                  <p
                    className="text-[#2D3748] mb-8"
                    style={{
                      fontSize: '15px',
                      lineHeight: '1.6'
                    }}
                  >
                    Contractors, architects, and trade partners—let's collaborate on your next athletic facility.
                  </p>
                  <motion.button
                    onClick={() => navigateTo('partners')}
                    className="bg-[#1565C0] text-white hover:bg-[#1976D2] transition-colors duration-200 w-full"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      borderRadius: '8px',
                      padding: '14px 24px',
                      fontWeight: 'bold',
                      letterSpacing: '0.05em',
                      fontSize: '14px'
                    }}
                  >
                    Learn More
                  </motion.button>
                </motion.div>

                {/* Column 3: Download Specs */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="group"
                  style={{
                    background: 'rgba(30, 63, 216, 0.20)',
                    border: '2px solid rgba(30, 63, 216, 0.3)',
                    borderRadius: '12px',
                    padding: '40px 32px',
                    textAlign: 'center',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <FileText className="w-16 h-16 text-[#1976D2] mx-auto mb-6" />
                  <h3
                    className="text-[#1A202C] mb-4"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: '700',
                      fontSize: '24px'
                    }}
                  >
                    Download Specs
                  </h3>
                  <p
                    className="text-[#2D3748] mb-8"
                    style={{
                      fontSize: '15px',
                      lineHeight: '1.6'
                    }}
                  >
                    Get detailed technical specifications, installation guides, and planning resources.
                  </p>
                  <motion.button
                    onClick={() => navigateTo('technology')}
                    className="bg-[#1565C0] text-white hover:bg-[#1976D2] transition-colors duration-200 w-full"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      borderRadius: '8px',
                      padding: '14px 24px',
                      fontWeight: 'bold',
                      letterSpacing: '0.05em',
                      fontSize: '14px'
                    }}
                  >
                    View Technology
                  </motion.button>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Architect Specs Section */}
        <section className="py-32 bg-gradient-to-r from-[#1565C0] via-[#1976D2] to-[#BBDEFB] text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
               <FileDown className="w-20 h-20 mx-auto mb-8" />
                <h2 className="text-5xl md:text-6xl font-black mb-8 tracking-tight">
                  ARCHITECT SPECIFICATIONS
                </h2>
                <p className="text-xl text-white/90 mb-10">
                  Download detailed technical specifications for planning and bidding purposes
                </p>
                <a href="/architect-specs.pdf" download className="inline-flex items-center bg-white text-[#1565C0] hover:bg-[#E6E6E6] font-black text-base px-8 py-6 tracking-wider rounded-md transition-colors">
                  <Download className="mr-2 w-5 h-5" />
                  DOWNLOAD SPECS (PDF)
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Work With Us Section */}
        <section className="py-32 bg-white" id="contact">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                {/* Left Column - Partners and Bidder List */}
                <div>
                  <h2 
                    className="text-[#0D47A1] mb-10"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: '700',
                      fontSize: '36px'
                    }}
                  >
                    Work With PES
                  </h2>

                  {/* Subsection 1 - Contractor and Trade Partners */}
                  <div 
                    className="mb-8"
                    style={{
                      borderLeft: '2px solid #1565C0',
                      paddingLeft: '16px'
                    }}
                  >
                    <h3 
                      className="text-[#0D47A1] mb-3"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: '700',
                        fontSize: '18px'
                      }}
                    >
                      Contractor and Trade Partners
                    </h3>
                    <p className="text-[#2D3748] mb-4" style={{ fontSize: '15px', lineHeight: '1.6' }}>
                      We collaborate with general contractors, site work specialists, and trades nationwide to deliver 
                      field installations on time and to spec. If you're building the next great athletic facility, 
                      let's work together.
                    </p>
                    <a 
                      href="#contact-form"
                      className="text-[#1565C0] inline-flex items-center gap-2 hover:text-[#1976D2] transition-colors"
                      style={{
                        fontSize: '15px',
                        fontWeight: '600'
                      }}
                    >
                      Submit a Partnership Inquiry
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Subsection 2 - Get on Our Bidder List */}
                  <div 
                    className="mb-8"
                    style={{
                      borderLeft: '2px solid #1565C0',
                      paddingLeft: '16px'
                    }}
                  >
                    <h3 
                      className="text-[#0D47A1] mb-3"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: '700',
                        fontSize: '18px'
                      }}
                    >
                      Get on Our Bidder List
                    </h3>
                    <p className="text-[#2D3748] mb-4" style={{ fontSize: '15px', lineHeight: '1.6' }}>
                      Join our vetted bidder list for upcoming projects. We're always looking for qualified contractors 
                      who meet our standards for safety, precision, and client service.
                    </p>
                    <a 
                      href="#contact-form"
                      className="text-[#1565C0] inline-flex items-center gap-2 hover:text-[#1976D2] transition-colors"
                      style={{
                        fontSize: '15px',
                        fontWeight: '600'
                      }}
                    >
                      Submit a Partnership Inquiry
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Subsection 3 - Our Materials and Suppliers */}
                  <div 
                    style={{
                      borderLeft: '2px solid #1565C0',
                      paddingLeft: '16px'
                    }}
                  >
                    <h3 
                      className="text-[#0D47A1] mb-3"
                      style={{
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: '700',
                        fontSize: '18px'
                      }}
                    >
                      Our Materials and Suppliers
                    </h3>
                    <p className="text-[#0D47A1] mb-6" style={{ fontSize: '15px', lineHeight: '1.6' }}>
                      Every component we install comes from tested, reputable suppliers that meet or exceed industry 
                      safety and performance standards. We don't cut corners on materials because your athletes 
                      deserve better.
                    </p>
                    
                  </div>
                </div>

                {/* Right Column - Contact Form */}
                <div id="contact-form">
                  <h2 
                    className="text-[#0D47A1] mb-6"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: '700',
                      fontSize: '28px'
                    }}
                  >
                    Tell Us About Your Project
                  </h2>
                  
                  <form action="https://api.web3forms.com/submit" method="POST" className="space-y-5">
                    <input type="hidden" name="access_key" value="77400af3-9113-4b92-b903-07e1f50df9a4" />
                      <input type="hidden" name="subject" value="New Project Inquiry - PES Field Systems Website" />
                    {/* Name Field */}
                    <div>
                      <label className="text-[#1A202C] block mb-2" style={{ fontSize: '14px', fontWeight: '600' }}>
                        Name
                      </label>
                      <input 
                        type="text"
                        name="name"
                        required
                        placeholder="Your name"
                        className="w-full text-[#1A202C] bg-[#E3F2FD] outline-none transition-all duration-200"
                        style={{ 
                          border: '1px solid rgba(183, 198, 207, 0.4)',
                          borderRadius: '4px',
                          padding: '14px 16px',
                          fontSize: '14px'
                        }}
                        onFocus={(e) => e.currentTarget.style.borderColor = '#1565C0'}
                        onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(183, 198, 207, 0.4)'}
                      />
                    </div>

                    {/* Email Field */}
                    <div>
                      <label className="text-[#1A202C] block mb-2" style={{ fontSize: '14px', fontWeight: '600' }}>
                        Email
                      </label>
                      <input 
                        type="email"
                        name="email"
                        required
                        placeholder="your@email.com"
                        className="w-full text-[#1A202C] bg-[#E3F2FD] outline-none transition-all duration-200"
                        style={{ 
                          border: '1px solid rgba(183, 198, 207, 0.4)',
                          borderRadius: '4px',
                          padding: '14px 16px',
                          fontSize: '14px'
                        }}
                        onFocus={(e) => e.currentTarget.style.borderColor = '#1565C0'}
                        onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(183, 198, 207, 0.4)'}
                      />
                    </div>

                    {/* Phone Field (Optional) */}
                    <div>
                      <label className="text-[#1A202C] block mb-2" style={{ fontSize: '14px', fontWeight: '600' }}>
                        Phone <span className="text-[#2D3748]"></span>
                      </label>
                      <input 
                        type="tel"
                        name="phone"
                        placeholder="(555) 123-4567"
                        className="w-full text-[#1A202C] bg-[#E3F2FD] outline-none transition-all duration-200"
                        style={{ 
                          border: '1px solid rgba(183, 198, 207, 0.4)',
                          borderRadius: '4px',
                          padding: '14px 16px',
                          fontSize: '14px'
                        }}
                        onFocus={(e) => e.currentTarget.style.borderColor = '#1565C0'}
                        onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(183, 198, 207, 0.4)'}
                      />
                    </div>

                    {/* Inquiry Type Dropdown */}
                    <div>
                      <label className="text-[#1A202C] block mb-2" style={{ fontSize: '14px', fontWeight: '600' }}>
                        Inquiry Type
                      </label>
                      <select 
                        name="inquiry-type"
                        required
                        className="w-full text-[#1A202C] bg-[#E3F2FD] outline-none transition-all duration-200"
                        style={{ 
                          border: '1px solid rgba(183, 198, 207, 0.4)',
                          borderRadius: '4px',
                          padding: '14px 16px',
                          fontSize: '14px'
                        }}
                        onFocus={(e) => e.currentTarget.style.borderColor = '#1565C0'}
                        onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(183, 198, 207, 0.4)'}
                      >
                        <option>General Inquiry</option>
                        <option>Request a Quote</option>
                        <option>Baseball / Softball Field</option>
                        <option>Soccer Field</option>
                        <option>Football Field</option>
                        <option>Lacrosse Field</option>
                        <option>Putting Green</option>
                        <option>Adaptive / Miracle League Field</option>
                        <option>Contractor Partnership</option>
                        <option>Get on Bidder List</option>
                      </select>
                    </div>

                    {/* Message Textarea */}
                    <div>
                      <label className="text-[#1A202C] block mb-2" style={{ fontSize: '14px', fontWeight: '600' }}>
                        Message
                      </label>
                      <textarea 
                        name="message"
                        required
                        rows={5}
                        placeholder="Tell us about your project..."
                        className="w-full text-[#1A202C] bg-[#E3F2FD] outline-none transition-all duration-200 resize-none"
                        style={{ 
                          border: '1px solid rgba(183, 198, 207, 0.4)',
                          borderRadius: '4px',
                          padding: '14px 16px',
                          fontSize: '14px',
                          lineHeight: '1.5'
                        }}
                        onFocus={(e) => e.currentTarget.style.borderColor = '#1565C0'}
                        onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(183, 198, 207, 0.4)'}
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full text-white transition-all duration-200"
                      style={{
                        background: '#1565C0',
                        borderRadius: '4px',
                        padding: '14px 24px',
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '16px',
                        fontWeight: '700'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = '#1976D2'}
                      onMouseLeave={(e) => e.currentTarget.style.background = '#1565C0'}
                    >
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Back to Top Button */}
        {scrollY > 400 && (
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed bottom-8 right-8 z-50 bg-[#1565C0] text-white hover:bg-[#1976D2] transition-colors duration-200 flex items-center justify-center"
            style={{ width: '48px', height: '48px', borderRadius: '50%', boxShadow: '0 4px 20px rgba(30, 63, 216, 0.4)' }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Back to top"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="18 15 12 9 6 15"></polyline>
            </svg>
          </motion.button>
        )}
        <Footer />
      </div>
    );
  }

  // TECHNOLOGY PAGE
  if (currentPage === 'technology') {
    return (
      <div className="min-h-screen" style={{ background: '#FFFFFF' }}>
        <Navigation />

        {/* Hero Section - Patent Showcase */}
        <section
          className="pt-48 pb-32 relative overflow-hidden"
          style={{
            background: 'linear-gradient(180deg, #0D47A1 0%, #1565C0 100%)'
          }}
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 50px, rgba(30, 63, 216, 0.3) 50px, rgba(30, 63, 216, 0.3) 51px)',
            }}></div>
            <div className="absolute inset-0" style={{
              backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(30, 63, 216, 0.3) 50px, rgba(30, 63, 216, 0.3) 51px)',
            }}></div>
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-5xl mx-auto text-center">
              {/* Patent Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-3 mb-8 px-6 py-3"
                style={{
                  background: 'rgba(30, 63, 216, 0.20)',
                  border: '2px solid #1565C0',
                  borderRadius: '50px'
                }}
              >
                <Award className="w-5 h-5 text-[#1565C0]" />
                <span
                  className="text-white"
                  style={{
                    fontSize: '13px',
                    fontWeight: '700',
                    letterSpacing: '0.1em'
                  }}
                >
                  U.S. PATENT #11,946,206
                </span>
              </motion.div>

              {/* Main Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-white mb-6"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: '700',
                  fontSize: '72px',
                  lineHeight: '1.1',
                  letterSpacing: '-0.02em'
                }}
              >
                Revolutionary Technology
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-white/90 mb-12 max-w-3xl mx-auto"
                style={{
                  fontSize: '20px',
                  lineHeight: '1.6'
                }}
              >
                 The only patented system in North America that regulates granular infill beneath synthetic turf surfaces—not on top.
              </motion.p>

              {/* Key Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
              >
                <div className="text-center">
                  <div className="text-white mb-2" style={{ fontSize: '48px', fontWeight: '700' }}>Controlled</div>
                  <div className="text-white" style={{ fontSize: '14px', fontWeight: '600' }}>Heat Index</div>
                </div>
                <div className="text-center">
                  <div className="text-white mb-2" style={{ fontSize: '48px', fontWeight: '700' }}>100%</div>
                  <div className="text-white" style={{ fontSize: '14px', fontWeight: '600' }}>Infill Migration Eliminated</div>
                </div>
                <div className="text-center">
                  <div className="text-white mb-2" style={{ fontSize: '48px', fontWeight: '700' }}>1st</div>
                  <div className="text-white" style={{ fontSize: '14px', fontWeight: '600' }}>Patented System in NA</div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Innovation Story */}
        <section className="py-32" style={{ background: '#FFFFFF' }}>
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <p
                className="uppercase mb-4 text-[#1565C0]"
                style={{
                  fontSize: '12px',
                  letterSpacing: '0.14em',
                  fontWeight: '700'
                }}
              >
                The Innovation
              </p>
              <h2
                className="text-[#0D47A1] mb-8"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: '700',
                  fontSize: '56px',
                  lineHeight: '1.2'
                }}
              >
                The science behind safer fields.
              </h2>
              <div className="w-24 h-1 bg-[#1565C0] mb-10"></div>

              <div className="space-y-6 text-[#2D3748]" style={{ fontSize: '17px', lineHeight: '1.7' }}>
                <p>
                  Traditional synthetic turf systems rely on loose infill sitting <em>on top</em> of the playing surface.
                  This approach creates significant problems: inconsistent fall protection, extreme heat buildup, constant infill
                  migration into shoes and equipment, and expensive ongoing maintenance.
                </p>
                <p>
                  PES Field Systems engineered a fundamentally different solution. Our patented technology creates a bonded head immpact criteria surface beneath the turf, where it's contained and controlled. This breakthrough delivers consistent fall impact safety across the entire field, dramatically reduces surface temperatures, and completely eliminates infill scatter.
                </p>
                <p>
                  The result is a field system that maintains professional-grade performance year after year, with minimal maintenance and maximum athlete safety.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Competitive Advantages Grid */}
        <section
          className="py-32"
          style={{
            background: 'linear-gradient(180deg, #0A1428 0%, #1565C0 100%)'
          }}
        >
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2
                  className="text-white mb-4"
                  style={{
                    fontFamily: 'Rajdhani, sans-serif',
                    fontWeight: '700',
                    fontSize: '56px',
                    lineHeight: '1.2'
                  }}
                >
                  Proven Performance Advantages
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  {
                    icon: Shield,
                    title: 'Uncompromised Fall Safety',
                    description: 'Regulated placement ensures consistent ASTM-compliant fall impact protection across every zone.'
                  },
                  {
                    icon: Thermometer,
                    title: 'Cooler Surface Temps',
                    description: 'Beneath-surface placement reduces heat buildup by up to 20° compared to traditional loose infill.'
                  },
                  {
                    icon: Lock,
                    title: 'Zero Infill Migration',
                    description: 'Contained system completely eliminates infill scatter into shoes, equipment, and adjacent areas.'
                  },
                  {
                    icon: Gauge,
                    title: 'Professional Performance',
                    description: 'Delivers consistent playability meeting or exceeding all professional athletic standards.'
                  },
                  {
                    icon: TrendingUp,
                    title: 'Extended Field Life',
                    description: 'Self-sustainable design maintains performance for 10+ years without infill replacement.'
                  },
                  {
                    icon: BarChart3,
                    title: 'Lower Total Cost',
                    description: 'Minimal maintenance requirements and extended lifespan deliver superior long-term ROI.'
                  },
                ].map((advantage, idx) => {
                  const Icon = advantage.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className="group"
                      style={{
                        background: 'rgba(255, 255, 255, 0.08)',
                        border: '2px solid rgba(255, 255, 255, 0.2)',
                        borderRadius: '12px',
                        padding: '32px',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = '#1565C0';
                        e.currentTarget.style.transform = 'translateY(-4px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(30, 63, 216, 0.3)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}
                    >
                      <div
                        className="mb-4"
                        style={{
                          width: '56px',
                          height: '56px',
                          background: 'rgba(30, 63, 216, 0.2)',
                          borderRadius: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <Icon className="w-7 h-7 text-[#1565C0]" />
                      </div>
                      <h3
                        className="text-white mb-3"
                        style={{
                          fontSize: '20px',
                          fontWeight: '700'
                        }}
                      >
                        {advantage.title}
                      </h3>
                      <p className="text-white/80" style={{ fontSize: '15px', lineHeight: '1.6' }}>
                        {advantage.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Technical Specifications Section */}
        <section className="py-32" style={{ background: '#FFFFFF' }}>
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Left - Content */}
                <div>
                  <p
                    className="uppercase mb-4 text-[#1565C0]"
                    style={{
                      fontSize: '12px',
                      letterSpacing: '0.14em',
                      fontWeight: '700'
                    }}
                  >
                    Documentation
                  </p>
                  <h2
                    className="text-[#0D47A1] mb-6"
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: '700',
                      fontSize: '48px',
                      lineHeight: '1.2'
                    }}
                  >
                    Technical Specifications
                  </h2>
                  <div className="w-24 h-1 bg-[#1565C0] mb-8"></div>

                  <p className="text-[#2D3748] mb-10" style={{ fontSize: '17px', lineHeight: '1.7' }}>
                    Access comprehensive patent and architect specifications for planning and bidding purposes.
                  </p>

                  {/* Download Links */}
                  <div className="space-y-4">
                   <a href="/architect-specs.pdf" download className="flex items-center justify-between p-5 group" style={{ background: 'rgba(30, 63, 216, 0.20)', border: '2px solid rgba(30, 63, 216, 0.3)', borderRadius: '8px', transition: 'all 0.3s ease' }} onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#1565C0'; e.currentTarget.style.background = 'rgba(30, 63, 216, 0.20)'; }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(30, 63, 216, 0.3)'; e.currentTarget.style.background = 'rgba(30, 63, 216, 0.20)'; }}>
                      <div className="flex items-center gap-4">
                        <FileText className="w-6 h-6 text-[#1565C0]" />
                        <div>
                          <div className="text-[#1A202C]" style={{ fontSize: '16px', fontWeight: '600' }}>Architect Specifications</div>
                          <div className="text-[#2D3748]" style={{ fontSize: '13px' }}>Complete technical specs (PDF)</div>
                        </div>
                      </div>
                      <Download className="w-5 h-5 text-[#1565C0]" />
                    </a>

                    <a href="/pes-patent.pdf" download className="flex items-center justify-between p-5 group" style={{ background: 'rgba(30, 63, 216, 0.20)', border: '2px solid rgba(30, 63, 216, 0.3)', borderRadius: '8px', transition: 'all 0.3s ease' }} onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#1565C0'; e.currentTarget.style.background = 'rgba(30, 63, 216, 0.20)'; }} onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(30, 63, 216, 0.3)'; e.currentTarget.style.background = 'rgba(30, 63, 216, 0.20)'; }}>
                      <div className="flex items-center gap-4">
                        <FileText className="w-6 h-6 text-[#1565C0]" />
                        <div>
                          <div className="text-[#1A202C]" style={{ fontSize: '16px', fontWeight: '600' }}>U.S. Patent #11,946,206</div>
                          <div className="text-[#2D3748]" style={{ fontSize: '13px' }}>View or download the full patent document (PDF)</div>
                        </div>
                      </div>
                      <Download className="w-5 h-5 text-[#1565C0]" />
                    </a>
                  </div>
                </div>

                {/* Right - Certifications Grid */}
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { icon: Award, label: 'U.S. Patent Certified' },
                    { icon: Shield, label: 'ASTM Safety Approved' },
                    { icon: CheckCircle2, label: 'ASTM F-1292 Compliant' },
                    { icon: Leaf, label: 'ASTM F-1951 Compliant' },
                  ].map((cert, idx) => {
                    const Icon = cert.icon;
                    return (
                      <div
                        key={idx}
                        className="text-center p-8"
                        style={{
                          background: 'rgba(30, 63, 216, 0.18)',
                          border: '2px solid rgba(30, 63, 216, 0.2)',
                          borderRadius: '12px'
                        }}
                      >
                        <Icon className="w-12 h-12 text-[#1565C0] mx-auto mb-4" />
                        <p className="text-[#1A202C]" style={{ fontSize: '14px', fontWeight: '600' }}>
                          {cert.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section
          className="py-32"
          style={{
            background: 'linear-gradient(135deg, #1565C0 0%, #1976D2 100%)'
          }}
        >
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2
                className="text-white mb-6"
                style={{
                  fontFamily: 'Rajdhani, sans-serif',
                  fontWeight: '700',
                  fontSize: '56px',
                  lineHeight: '1.2'
                }}
              >
                Ready to build with patented technology?
              </h2>
              <p className="text-white mb-10 opacity-90" style={{ fontSize: '18px', lineHeight: '1.6' }}>
                Let's discuss how PES Field Systems can deliver safer, cooler, and more sustainable athletic surfaces for your project.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  onClick={() => navigateTo('contact')}
                  className="px-10 py-4 bg-white text-[#1565C0] hover:bg-[#E6E6E6] transition-all duration-200"
                  style={{
                    fontSize: '16px',
                    fontWeight: '700',
                    borderRadius: '8px',
                    letterSpacing: '0.05em'
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Get Started
                </motion.button>
                <motion.button
                  onClick={() => navigateTo('gallery')}
                  className="px-10 py-4 bg-transparent text-white border-2 border-white hover:bg-white hover:text-[#1565C0] transition-all duration-200"
                  style={{
                    fontSize: '16px',
                    fontWeight: '700',
                    borderRadius: '8px',
                    letterSpacing: '0.05em'
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  View Projects
                </motion.button>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    );
  }

  // TEAM PAGE
  if (currentPage === 'team') {
    return (
      <div className="min-h-screen" style={{ background: '#FFFFFF' }}>
        <Navigation />

        {/* Hero Section */}
        <section
          className="pt-48 pb-16 relative overflow-hidden"
          style={{
            background: 'linear-gradient(180deg, #0D47A1 0%, #1565C0 100%)'
          }}
        >
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <Badge className="bg-[#1976D2]/20 text-[#1976D2] border border-[#BBDEFB] mb-4 font-bold tracking-wider">
                LEADERSHIP TEAM
              </Badge>
              <h1
                className="text-white mb-6"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: '700',
                  fontSize: '72px',
                  lineHeight: '1.1',
                  letterSpacing: '-0.02em'
                }}
              >
                Meet the Team
              </h1>
              <div className="w-24 h-1 bg-[#1565C0] mx-auto mb-6"></div>
              <p
                className="text-white max-w-3xl mx-auto"
                style={{
                  fontSize: '18px',
                  lineHeight: '1.7'
                }}
              >
                The experienced team behind America's only patented synthetic turf infill system — building safer fields for schools, Miracle League organizations, municipalities, and athletic programs nationwide.
              </p>
            </div>
          </div>
        </section>

        {/* Board Members */}
        <section className="py-16" style={{ background: '#FFFFFF' }}>
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {boardMembers.map((member, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                  >
                    <Card className="bg-[#E3F2FD] border-[#BBDEFB] hover:border-[#1976D2] transition-all hover:shadow-xl hover:shadow-[#1565C0]/20">
                      <CardContent className="p-6">
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-full h-96 object-contain rounded-lg mb-4 bg-[#FFFFFF]"
                        />
                        <h3 className="text-2xl font-black text-[#1A202C] mb-1 tracking-tight">
                          {member.name}
                        </h3>
                        <p className="text-[#1976D2] font-bold mb-3 tracking-wide">
                          {member.role}
                        </p>
                        {member.name === 'Triffon Callos' ? (
                          <div>
                            <p className="text-[#2D3748] text-sm leading-relaxed mb-3">
                              Triffon Callos serves as Vice President of PES Field Systems, where he works with municipalities, schools, parks departments, sports organizations, and private developers to design and deliver athletic field projects throughout the United States. With more than 20 years of leadership experience spanning business development, project management, public service, and community engagement, Triffon brings a unique perspective to every project. His background includes extensive work with public entities, capital improvement planning, budgeting, stakeholder coordination, and strategic growth initiatives.
                            </p>
                            {triffonExpanded && (
                              <>
                                <p className="text-[#2D3748] text-sm leading-relaxed mb-3">
                                  His background includes extensive work with public entities, capital improvement planning, budgeting, and strategic growth. Triffon has served as an elected Green Township Trustee since 2014, elected four times. In March 2025, he was appointed by the Governor of Ohio as a Commissioner for the Ohio Casino Control Commission.
                                </p>
                                <p className="text-[#2D3748] text-sm leading-relaxed mb-3">
                                  He previously served as Head Varsity Baseball Coach at Summit Country Day, leading the program to multiple regional appearances and a State Championship game appearance.
                                </p>
                                <p className="text-[#2D3748] text-sm leading-relaxed mb-3">
                                  A lifelong Cincinnati west side resident, Triffon is the proud father of three children and remains actively involved in his community through youth sports, civic leadership, and volunteer service.
                                </p>
                              </>
                            )}
                            {!triffonExpanded && (
                              <button
                                onClick={() => setTriffonExpanded(true)}
                                className="text-[#1565C0] text-sm font-semibold cursor-pointer hover:text-[#1976D2] transition-colors mb-3"
                              >
                                Read More +
                              </button>
                            )}
                          </div>
                        ) : (
                          <p className="text-[#2D3748] text-sm leading-relaxed mb-3">
                            {member.bio}
                          </p>
                        )}
                        {member.email && (
                          <a
                            href={`mailto:${member.email}`}
                            className="text-[#1565C0] hover:text-[#1976D2] font-semibold text-sm transition-colors"
                          >
                            {member.email}
                          </a>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    );
  }

  // GALLERY PAGE
  if (currentPage === 'gallery') {
    return (
      <div className="min-h-screen" style={{ background: '#FFFFFF' }}>
        <Navigation />

        <div className="pt-48 pb-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h1 className="text-6xl md:text-7xl font-black text-[#0D47A1] mb-4 tracking-tight">
                  PROJECT GALLERY
                </h1>
                <p className="text-xl text-[#4A5568]">
                  Explore our completed synthetic turf field installations for schools, Miracle League organizations, municipalities, and athletic programs nationwide
                </p>
              </div>

              <Tabs defaultValue="all" className="w-full">
                <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 mb-12 bg-[#E3F2FD] border border-[#BBDEFB]">
                  <TabsTrigger value="all" className="font-bold tracking-wider text-[#1565C0] data-[state=active]:bg-[#1565C0] data-[state=active]:text-white">ALL PROJECTS</TabsTrigger>
                  <TabsTrigger value="athletic" className="font-bold tracking-wider text-[#1565C0] data-[state=active]:bg-[#1565C0] data-[state=active]:text-white">ATHLETIC FIELDS</TabsTrigger>
                  <TabsTrigger value="adaptive" className="font-bold tracking-wider text-[#1565C0] data-[state=active]:bg-[#1565C0] data-[state=active]:text-white">ADAPTIVE FIELDS</TabsTrigger>
                </TabsList>

                <TabsContent value="all">
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featuredProjects.map((project, index) => (
                      <Card key={index} className="bg-[#E3F2FD] border-[#BBDEFB] hover:border-[#1976D2] transition-all hover:shadow-2xl hover:shadow-[#1565C0]/20 group overflow-hidden">
                        <div className="relative overflow-hidden h-64">
                          <img
                            src={project.image}
                            alt={project.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        </div>
                        <CardContent className="p-6 bg-[#E3F2FD]">
                          <Badge className="bg-[#1976D2]/20 text-[#1976D2] border border-[#BBDEFB] mb-3 font-bold">
                            {project.type}
                          </Badge>
                          <h3 className="text-xl font-black text-[#1A202C] mb-2 tracking-tight">
                            {project.name}
                          </h3>
                          <p className="text-[#2D3748] flex items-center gap-2 text-sm mb-4">
                            <MapPin className="w-4 h-4" />
                            {project.location}
                          </p>
                          <button
                            onClick={() => {
                              navigateTo('project-detail', project.slug);
                            }}
                            className="bg-[#1565C0] text-white hover:bg-[#1976D2] transition-colors duration-200 w-full"
                            style={{
                              borderRadius: '6px',
                              padding: '10px 16px',
                              fontSize: '14px',
                              fontWeight: '700',
                              letterSpacing: '0.05em'
                            }}
                          >
                            View Project
                          </button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="athletic">
                  <div className="grid md:grid-cols-2 gap-8">
                    {featuredProjects.filter(p => p.type === 'Baseball / Softball').map((project, index) => (
                      <Card key={index} className="bg-[#E3F2FD] border-[#BBDEFB] hover:border-[#1976D2] transition-all hover:shadow-2xl hover:shadow-[#1565C0]/20 group overflow-hidden">
                        <div className="relative overflow-hidden h-64">
                          <img
                            src={project.image}
                            alt={project.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        </div>
                        <CardContent className="p-6 bg-[#E3F2FD]">
                          <Badge className="bg-[#1976D2]/20 text-[#1976D2] border border-[#BBDEFB] mb-3 font-bold">
                            {project.type}
                          </Badge>
                          <h3 className="text-xl font-black text-[#1A202C] mb-2 tracking-tight">
                            {project.name}
                          </h3>
                          <p className="text-[#2D3748] flex items-center gap-2 text-sm mb-4">
                            <MapPin className="w-4 h-4" />
                            {project.location}
                          </p>
                          <button
                            onClick={() => {
                              navigateTo('project-detail', project.slug);
                            }}
                            className="bg-[#1565C0] text-white hover:bg-[#1976D2] transition-colors duration-200 w-full"
                            style={{
                              borderRadius: '6px',
                              padding: '10px 16px',
                              fontSize: '14px',
                              fontWeight: '700',
                              letterSpacing: '0.05em'
                            }}
                          >
                            View Project
                          </button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="adaptive">
                  <div className="grid md:grid-cols-3 gap-8">
                    {featuredProjects.filter(p => p.type === 'Adaptive Field').map((project, index) => (
                      <Card key={index} className="bg-[#E3F2FD] border-[#BBDEFB] hover:border-[#1976D2] transition-all hover:shadow-2xl hover:shadow-[#1565C0]/20 group overflow-hidden">
                        <div className="relative overflow-hidden h-64">
                          <img
                            src={project.image}
                            alt={project.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        </div>
                        <CardContent className="p-6 bg-[#E3F2FD]">
                          <Badge className="bg-[#1976D2]/20 text-[#1976D2] border border-[#BBDEFB] mb-3 font-bold">
                            {project.type}
                          </Badge>
                          <h3 className="text-xl font-black text-[#1A202C] mb-2 tracking-tight">
                            {project.name}
                          </h3>
                          <p className="text-[#2D3748] flex items-center gap-2 text-sm mb-4">
                            <MapPin className="w-4 h-4" />
                            {project.location}
                          </p>
                          <button
                            onClick={() => {
                              navigateTo('project-detail', project.slug);
                            }}
                            className="bg-[#1565C0] text-white hover:bg-[#1976D2] transition-colors duration-200 w-full"
                            style={{
                              borderRadius: '6px',
                              padding: '10px 16px',
                              fontSize: '14px',
                              fontWeight: '700',
                              letterSpacing: '0.05em'
                            }}
                          >
                            View Project
                          </button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    );
  }

  // PARTNERS PAGE
  if (currentPage === 'partners') {
    return (
      <div className="min-h-screen" style={{ background: '#FFFFFF' }}>
        <Navigation />

        <div className="pt-48 pb-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h1 className="text-6xl md:text-7xl font-black text-[#0D47A1] mb-4 tracking-tight">
                  PARTNER WITH US
                </h1>
                <p className="text-xl text-[#4A5568]">
                  Join our nationwide network of synthetic turf contractors, suppliers, and bidders. We partner with general contractors, site work specialists, and trades to deliver field installations for schools, municipalities, Miracle League organizations, and athletic programs across the country.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-16">
                {/* Partnership Inquiry Form */}
                <Card className="bg-[#E3F2FD] border-[#BBDEFB]">
                  <CardContent className="p-8">
                    <h2 className="text-3xl font-black text-[#1A202C] mb-8 tracking-tight">
                      PARTNERSHIP INQUIRY
                    </h2>
                    <form action="https://api.web3forms.com/submit" method="POST" className="space-y-4">
                      <input type="hidden" name="access_key" value="77400af3-9113-4b92-b903-07e1f50df9a4" />
                      <input type="hidden" name="subject" value="Partnership Inquiry - PES Field Systems Website" />
                      <div>
                        <label className="font-bold text-sm text-[#1A202C] mb-2 block tracking-wider">
                          Company Name
                        </label>
                        <Input name="company" placeholder="Your company" className="bg-[#E3F2FD] border-[#BBDEFB] text-[#1A202C] placeholder:text-[#2D3748]" />
                      </div>
                      <div>
                        <label className="font-bold text-sm text-[#1A202C] mb-2 block tracking-wider">
                          Contact Person
                        </label>
                        <Input name="name" placeholder="Full name" className="bg-[#E3F2FD] border-[#BBDEFB] text-[#1A202C] placeholder:text-[#2D3748]" />
                      </div>
                      <div>
                        <label className="font-bold text-sm text-[#1A202C] mb-2 block tracking-wider">
                          Email
                        </label>
                        <Input type="email" name="email" placeholder="email@company.com" className="bg-[#E3F2FD] border-[#BBDEFB] text-[#1A202C] placeholder:text-[#2D3748]" />
                      </div>
                      <div>
                        <label className="font-bold text-sm text-[#1A202C] mb-2 block tracking-wider">
                          Partnership Type
                        </label>
                          <select name="partnership-type" className="w-full px-4 py-2 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg text-[#1A202C]">
                          <option>Supplier</option>
                          <option>Contractor</option>
                          <option>Distributor</option>
                          <option>Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="font-bold text-sm text-[#1A202C] mb-2 block tracking-wider">
                          Message
                        </label>
                        <Textarea 
                          placeholder="Tell us about your company and partnership interest..."
                          rows={4}
                          className="bg-[#E3F2FD] border-[#BBDEFB] text-[#1A202C] placeholder:text-[#2D3748]"
                        />
                      </div>
                      <button type="submit" className="w-full bg-[#1565C0] text-white font-black hover:bg-[#1976D2] tracking-wider py-3 rounded-md transition-colors flex items-center justify-center gap-2">
                        <Send className="mr-2 w-4 h-4" />
                        SUBMIT INQUIRY
                      </button>
                    </form>
                  </CardContent>
                </Card>

                {/* Bidder List */}
                <Card className="bg-[#E3F2FD] border-[#BBDEFB]">
                  <CardContent className="p-8">
                    <h2 className="text-3xl font-black text-[#1A202C] mb-8 tracking-tight">
                      JOIN BIDDER LIST
                    </h2>
                    <p className="text-[#2D3748] mb-6 leading-relaxed">
                      Get notified of upcoming project opportunities and RFPs. Join our contractor network to receive exclusive bidding invitations.
                    </p>
                    <form action="https://api.web3forms.com/submit" method="POST" className="space-y-4">
                      <input type="hidden" name="access_key" value="77400af3-9113-4b92-b903-07e1f50df9a4" />
                      <input type="hidden" name="subject" value="Bidder List Request - PES Field Systems Website" />
                      <div>
                        <label className="font-bold text-sm text-[#1A202C] mb-2 block tracking-wider">Company Name</label>
                        <Input name="company" placeholder="Your company" className="bg-[#E3F2FD] border-[#BBDEFB] text-[#1A202C] placeholder:text-[#2D3748]" />
                      </div>
                      <div>
                        <label className="font-bold text-sm text-[#1A202C] mb-2 block tracking-wider">Primary Contact</label>
                        <Input name="name" placeholder="Full name" className="bg-[#E3F2FD] border-[#BBDEFB] text-[#1A202C] placeholder:text-[#2D3748]" />
                      </div>
                      <div>
                        <label className="font-bold text-sm text-[#1A202C] mb-2 block tracking-wider">Email</label>
                        <Input type="email" name="email" placeholder="email@company.com" className="bg-[#E3F2FD] border-[#BBDEFB] text-[#1A202C] placeholder:text-[#2D3748]" />
                      </div>
                      <div>
                        <label className="font-bold text-sm text-[#1A202C] mb-2 block tracking-wider">Service Area</label>
                        <Input name="service-area" placeholder="States/regions you serve" className="bg-[#E3F2FD] border-[#BBDEFB] text-[#1A202C] placeholder:text-[#2D3748]" />
                      </div>
                      <div>
                        <label className="font-bold text-sm text-[#1A202C] mb-2 block tracking-wider">Specialties</label>
                        <Textarea name="specialties" placeholder="List your construction specialties..." rows={3} className="bg-[#E3F2FD] border-[#BBDEFB] text-[#1A202C] placeholder:text-[#2D3748]" />
                      </div>
                      <button type="submit" className="w-full bg-[#1565C0] text-white font-black hover:bg-[#1976D2] tracking-wider py-3 rounded-md transition-colors">
                        JOIN BIDDER LIST
                      </button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    );
  }

  // PROJECT DETAIL PAGES
  if (currentPage === 'project-detail' && currentProjectSlug) {
    const project = featuredProjects.find(p => p.slug === currentProjectSlug);

    if (!project) {
      return null;
    }

    return (
      <div className="min-h-screen" style={{ background: '#FFFFFF' }}>
        <Navigation />

        <section className="pt-48 pb-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              {/* Back Button */}
              <button
                onClick={() => navigateTo('gallery')}
                className="text-[#1976D2] hover:text-[#1565C0] transition-colors mb-8 inline-flex items-center gap-2"
                style={{
                  fontSize: '14px',
                  fontWeight: '600'
                }}
              >
                <ChevronLeft className="w-4 h-4" />
                Back to Projects
              </button>

              {/* Hero Section */}
              <div className="mb-16">
                <Badge className="bg-[#1976D2]/20 text-[#1976D2] border border-[#BBDEFB] mb-4 font-bold tracking-wider">
                  {project.type}
                </Badge>
                <h1 className="text-5xl md:text-6xl font-black text-white mb-4 tracking-tight">
                  {project.slug === 'mid-america-ballyard'
                    ? 'Mid-America Ballyard Baseball & Softball Facility'
                    : project.slug === 'lasalle-high-school'
                    ? 'La Salle High School Baseball Field Upgrade'
                    : project.slug === 'miracle-league-plymouth'
                    ? 'The Miracle League Of Plymouth'
                    : project.slug === 'miracle-league-central-florida'
                    ? 'Miracle League of Central Florida'
                    : project.name}
                </h1>
                <p className="text-xl text-white flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  {project.location}
                </p>
              </div>

              {/* Featured Image */}
              <div className="mb-16 rounded-xl overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-[500px] object-cover"
                />
              </div>

              {/* Project Overview */}
              <div className="grid md:grid-cols-3 gap-8 mb-16">
                <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-6">
                  <h3 className="text-[#1976D2] text-sm font-bold tracking-wider mb-2">
                    PROJECT TYPE
                  </h3>
                  <p className="text-[#1A202C] text-lg font-bold">
                    {project.type}
                  </p>
                </div>
                <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-6">
                  <h3 className="text-[#1976D2] text-sm font-bold tracking-wider mb-2">
                    LOCATION
                  </h3>
                  <p className="text-[#1A202C] text-lg font-bold">
                    {project.location}
                  </p>
                </div>
                <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-6">
                  <h3 className="text-[#1976D2] text-sm font-bold tracking-wider mb-2">
                    STATUS
                  </h3>
                  <p className="text-[#1A202C] text-lg font-bold">
                    Completed
                  </p>
                </div>
              </div>

              {/* Project Description */}
              <div className="mb-16">
                <h2 className="text-3xl font-black text-[#1A202C] mb-6 tracking-tight">
                  About This Project
                </h2>
                <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-8">
                  {project.slug === 'mid-america-ballyard' ? (
                    <>
                      <p className="text-[#2D3748] text-lg leading-relaxed mb-4 font-semibold">
                        A start-to-finish field build focused on safety, performance, and long-term quality.
                      </p>
                      <p className="text-[#2D3748] text-lg leading-relaxed">
                        This project involved the complete transformation of an athletic field that required significant upgrades to improve safety, playability, and long-term performance. From initial planning through final installation, PES Field Systems delivered a professionally managed, start-to-finish field solution designed to serve athletes, programs, and the surrounding community.
                      </p>
                    </>
                  ) : project.slug === 'lasalle-high-school' ? (
                    <>
                      <p className="text-[#2D3748] text-lg leading-relaxed mb-4">
                        La Salle High School required a comprehensive baseball field upgrade to meet the expectations of elite student-athletes while improving safety, consistency, and long-term performance. PES Field Systems partnered closely with school leadership to refresh the existing field, addressing surface wear, drainage challenges, and playability issues that had developed over time.
                      </p>
                      <p className="text-[#2D3748] text-lg leading-relaxed">
                        The project focused on precision grading, improved drainage systems, and durable, environmentally responsible materials to create a high-performing baseball field capable of supporting competitive play, daily practices, and community use. The result is a refreshed athletic surface that reflects La Salle's commitment to excellence providing athletes with a safe, reliable field designed to perform at the highest level.
                      </p>
                    </>
                  ) : project.slug === 'miracle-league-nw-montana' ? (
                    <>
                      <p className="text-[#2D3748] text-lg leading-relaxed mb-4">
                        This project involved the design and construction of several baseball fields built to support safe play, long-term durability, and high performance for athletes of all ages. PES Field Systems engineered each field with precision grading, advanced drainage solutions, and environmentally responsible materials to ensure consistent playability and reduced maintenance over time.
                      </p>
                      <p className="text-[#2D3748] text-lg leading-relaxed">
                        From initial site preparation through final installation, our team delivered a complete, start-to-finish baseball field solution that meets the demands of competitive programs while serving the broader community with reliable, professionally built athletic surfaces.
                      </p>
                    </>
                  ) : project.slug === 'miracle-league-plymouth' ? (
                    <>
                      <p className="text-[#2D3748] text-lg leading-relaxed mb-4 font-semibold">
                        The Miracle League of Plymouth enriches the community by offering inclusive recreation especially baseball for individuals with special needs and their families. Through player and "buddy" partnerships, the league promotes friendship, social development, and lasting connections.
                      </p>
                      <div className="grid md:grid-cols-2 gap-8 mt-8">
                        <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-6">
                          <h3 className="text-[#1976D2] text-xl font-bold mb-3 tracking-wide">Before the Build</h3>
                          <p className="text-[#2D3748] leading-relaxed">
                            Before construction began, Plymouth lacked an adaptive baseball field that could safely support athletes with special needs. The community envisioned a space where every child regardless of ability could experience the game in a safe, inclusive environment. Working alongside the Miracle League of Plymouth, we prepared for a field that would remove physical barriers and create a welcoming space for connection, confidence, and fun.
                          </p>
                        </div>
                        <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-6">
                          <h3 className="text-[#1976D2] text-xl font-bold mb-3 tracking-wide">After the Build</h3>
                          <p className="text-[#2D3748] leading-relaxed">
                            The finished field features a custom turf surface designed for accessibility, safety, and all-weather play. Our team completed the surfacing and detail work to meet Miracle League standards, ensuring smooth mobility for wheelchairs and walkers while maintaining a professional look and feel. Today, the field is more than just a place to play its a space where inclusion thrives and every player gets their moment at bat.
                          </p>
                        </div>
                      </div>
                    </>
                  ) : project.slug === 'miracle-league-central-florida' ? (
                    <>
                      <p className="text-[#2D3748] text-lg leading-relaxed mb-4 font-semibold">
                        Restoring Playability and Safety.
                      </p>
                      <p className="text-[#2D3748] text-lg leading-relaxed">
                        The Miracle League of Central Florida baseball field project addressed significant surface deterioration, drainage issues, and inconsistent playability that impacted both safety and performance. PES Field Systems completed a comprehensive field renovation that included site preparation, regrading, improved drainage solutions, and the installation of durable, environmentally responsible materials designed for Florida's climate. The upgraded baseball field now delivers reliable play conditions, reduced maintenance demands, and a professional-quality surface that supports daily use, competitive play, and long-term community investment.
                      </p>
                    </>
                  ) : project.slug === 'madisonville' ? (
                    <>
                      <p className="text-[#2D3748] text-lg leading-relaxed mb-4 font-semibold">A full synthetic turf installation bringing professional-grade performance to a Cincinnati community athletic program.</p>
                      <p className="text-[#2D3748] text-lg leading-relaxed">PES Field Systems completed a baseball and softball field installation in Madisonville, Ohio, delivering a high-performance synthetic turf surface built for competitive play, athlete safety, and long-term durability. The project involved full site preparation, precision grading, engineered drainage, and installation of a professional-grade synthetic turf system utilizing our U.S. patented infill technology.</p>
                      <p className="text-[#2D3748] text-lg leading-relaxed mt-4">The completed field provides consistent playability across all weather conditions, significantly lower maintenance requirements than natural grass, and a fall impact safety surface that protects athletes of all ages.</p>
                    </>
                  ) : project.slug === 'union-county' ? (
                    <>
                      <p className="text-[#2D3748] text-lg leading-relaxed mb-4 font-semibold">A professional synthetic turf field installation built for competitive play and lasting community impact.</p>
                      <p className="text-[#2D3748] text-lg leading-relaxed">PES Field Systems completed a full synthetic turf installation for Union County, South Carolina, delivering a high-performance athletic surface engineered for safety, durability, and year-round play. Utilizing our U.S. patented infill technology, the field provides uncompromised fall impact protection, cooler surface temperatures, and zero infill migration.</p>
                      <p className="text-[#2D3748] text-lg leading-relaxed mt-4">From initial site work through final installation, PES managed every phase of the project in close collaboration with local stakeholders, delivering on time and to spec.</p>
                    </>
                  ) : (
                    <>
                      <p className="text-[#2D3748] text-lg leading-relaxed mb-4">Project details coming soon.</p>
                    </>
                  )}
                </div>
              </div>

              {/* Project Phases - Mid-America Ballyard Only */}
              {project.slug === 'mid-america-ballyard' && (
                <div className="mb-16">
                  <h2 className="text-3xl font-black text-[#1A202C] mb-8 tracking-tight">
                    Project Phases
                  </h2>
                  <div className="space-y-6">
                    {/* Phase 1 */}
                    <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-8">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-[#1565C0] rounded-lg flex items-center justify-center">
                            <span className="text-white font-black text-lg">1</span>
                          </div>
                        </div>
                        <div>
                          <h3 className="text-xl font-black text-[#1A202C] mb-3">
                            Planning & Site Preparation
                          </h3>
                          <p className="text-[#2D3748] leading-relaxed">
                            PES Field Systems began with a detailed evaluation of site conditions, field usage, and long-term goals. Careful planning and site preparation ensured proper grading, efficient drainage, and a strong foundation for a durable, high-performing athletic surface.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Phase 2 */}
                    <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-8">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-[#1565C0] rounded-lg flex items-center justify-center">
                            <span className="text-white font-black text-lg">2</span>
                          </div>
                        </div>
                        <div>
                          <h3 className="text-xl font-black text-[#1A202C] mb-3">
                            Field Construction & Materials
                          </h3>
                          <p className="text-[#2D3748] leading-relaxed">
                            Using high-quality, environmentally responsible materials, our team constructed the field to support consistent play and heavy use. Precision installation techniques were applied to create a safe, reliable surface that meets the demands of competitive athletic programs.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Phase 3 */}
                    <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-8">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-[#1565C0] rounded-lg flex items-center justify-center">
                            <span className="text-white font-black text-lg">3</span>
                          </div>
                        </div>
                        <div>
                          <h3 className="text-xl font-black text-[#1A202C] mb-3">
                            Safety & Performance Enhancements
                          </h3>
                          <p className="text-[#2D3748] leading-relaxed">
                            Safety was a primary focus throughout the project. PES Field Systems incorporated design features and construction methods that enhance athlete safety, improve surface stability, and promote consistent ball response and footing across the entire field.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Phase 4 */}
                    <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-8">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-[#1565C0] rounded-lg flex items-center justify-center">
                            <span className="text-white font-black text-lg">4</span>
                          </div>
                        </div>
                        <div>
                          <h3 className="text-xl font-black text-[#1A202C] mb-3">
                            Finished Field & Community Impact
                          </h3>
                          <p className="text-[#2D3748] leading-relaxed">
                            The completed field delivers a professional-quality playing environment built for long-term performance and reduced maintenance. The upgraded facility now supports regular practices, competitive events, and community use providing a reliable athletic space designed to last.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Project Gallery */}
              <div className="mb-16">
                <h2 className="text-3xl font-black text-[#1A202C] mb-6 tracking-tight">
                  Project Gallery
                </h2>
                <div className={project.slug === 'miracle-league-nw-montana' ? 'grid md:grid-cols-3 gap-6' : 'grid md:grid-cols-2 gap-6'}>
                  {project.slug === 'mid-america-ballyard' ? (
                    <>
                      <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-80">
                        <img src={midAmericaImg1} alt="Mid-America Ballyard synthetic baseball field Cincinnati - Image 1" className="w-full h-full object-cover" />
                      </div>
                      <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-80">
                        <img src={midAmericaImg2} alt="Mid-America Ballyard synthetic baseball field Cincinnati - Image 2" className="w-full h-full object-cover" />
                      </div>
                      <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-80">
                        <img src={midAmericaImg3} alt="Mid-America Ballyard aerial view Cincinnati - Image 3" className="w-full h-full object-cover" />
                      </div>
                      <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-80">
                        <img src={midAmericaImg4} alt="Mid-America Ballyard aerial view Cincinnati - Image 4" className="w-full h-full object-cover" />
                      </div>
                    </>
                  ) : project.slug === 'lasalle-high-school' ? (
                    <>
                      <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-80">
                        <img
                          src={lasalleImg1}
                          alt="LaSalle High School - Image 1"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-80">
                        <img
                          src={lasalleImg2}
                          alt="LaSalle High School - Image 2"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="md:col-span-2 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-96">
                        <img src="/LaSalle4.jpg" alt="LaSalle High School baseball field synthetic turf Cincinnati Ohio" className="w-full h-full object-cover" />
                      </div>
                    </>
                  ) : project.slug === 'miracle-league-nw-montana' ? (
                    <>
                      {/* Hero image spanning 2 columns */}
                      <div className="md:col-span-2 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-96">
                        <img
                          src={montanaImg1}
                          alt="Miracle League of NW Montana adaptive synthetic turf field Kalispell Montana"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Right side tall image */}
                      <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-96">
                        <img
                          src={montanaImg2}
                          alt="Miracle League NW Montana synthetic turf field construction Kalispell Montana"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Second row - 3 images */}
                      <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-72">
                        <img
                          src={montanaImg3}
                          alt="Miracle League NW Montana adaptive field PES Field Systems installation"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-72">
                        <img
                          src={montanaImg4}
                          alt="Miracle League NW Montana all-abilities sports field synthetic turf"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-72">
                        <img
                          src={montanaImg5}
                          alt="Miracle League NW Montana field opening day Kalispell Montana"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Third row - 2 images spanning width */}
                      <div className="md:col-span-2 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-80">
                        <img
                          src={montanaImg6}
                          alt="Miracle League NW Montana completed turf field aerial view"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-80">
                        <img
                          src={montanaImg7}
                          alt="Miracle League NW Montana PES Field Systems patented synthetic turf"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </>
                  ) : project.slug === 'miracle-league-plymouth' ? (
                    <>
                      <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-80">
                        <img
                          src={plymouthImg1}
                          alt="Miracle League of Plymouth Michigan adaptive synthetic turf field completed"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-80">
                        <img
                          src={plymouthImg2}
                          alt="Miracle League of Plymouth Michigan field before synthetic turf installation"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-80">
                        <img
                          src={plymouthImg3}
                          alt="Miracle League of Plymouth Michigan field dedication ceremony"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-80">
                        <img
                          src={plymouthImg4}
                          alt="Miracle League of Plymouth Michigan PES Field Systems installation team"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </>
                  ) : project.slug === 'miracle-league-central-florida' ? (
                    <>
                      {/* Hero image spanning full width */}
                      <div className="md:col-span-2 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-96">
                        <img
                          src={floridaImg1}
                          alt="Miracle League of Central Florida adaptive synthetic turf field Orlando Florida"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Second row - 2 medium images */}
                      <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-80">
                        <img
                          src={floridaImg2}
                          alt="Miracle League Central Florida synthetic turf field construction Orlando"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-80">
                        <img
                          src={floridaImg3}
                          alt="Miracle League Central Florida all-abilities sports field PES Field Systems"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      {/* Third row - 2 medium images */}
                      <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-80">
                        <img
                          src={floridaImg4}
                          alt="Miracle League Central Florida field before synthetic turf installation Orlando"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-80">
                        <img
                          src={floridaImg5}
                          alt="Miracle League Central Florida field before renovation PES Field Systems Florida"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </>
                  ) : project.slug === 'union-county' ? (
                    <>
                      {/* Before Section */}
                      <div className="md:col-span-2 flex items-center gap-4 mt-2 mb-1">
                        <div className="h-px flex-1 bg-[#1976D2]/30"></div>
                        <span className="text-xs font-bold tracking-widest text-[#6B8FA8] uppercase px-3 py-1 border border-[#BBDEFB] rounded-full">Before</span>
                        <div className="h-px flex-1 bg-[#1976D2]/30"></div>
                      </div>
                      <div className="relative bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-[420px]">
                        <img src={unionCountyImg1} alt="Union County field before synthetic turf installation" className="w-full h-full object-cover opacity-80" />
                        <div className="absolute top-3 left-3 bg-white/60 text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">Before</div>
                      </div>
                      <div className="relative bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-[420px]">
                        <img src={unionCountyImg2} alt="Union County field before synthetic turf installation" className="w-full h-full object-cover opacity-80" />
                        <div className="absolute top-3 left-3 bg-white/60 text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">Before</div>
                      </div>
                      {/* After Section */}
                      <div className="md:col-span-2 flex items-center gap-4 mt-4 mb-1">
                        <div className="h-px flex-1 bg-[#1565C0]/50"></div>
                        <span className="text-xs font-bold tracking-widest text-white uppercase px-3 py-1 bg-[#1565C0] rounded-full">After</span>
                        <div className="h-px flex-1 bg-[#1565C0]/50"></div>
                      </div>
                      <div className="relative bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-[420px]">
                        <img src={unionCountyImg3} alt="Union County completed synthetic turf field Ohio" className="w-full h-full object-cover" />
                        <div className="absolute top-3 left-3 bg-[#1565C0]/80 text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">After</div>
                      </div>
                      <div className="relative bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-[420px]">
                        <img src={unionCountyImg4} alt="Union County completed synthetic turf field Ohio" className="w-full h-full object-cover" />
                        <div className="absolute top-3 left-3 bg-[#1565C0]/80 text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">After</div>
                      </div>
                      <div className="relative bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-[420px]">
                        <img src={unionCountyImg5} alt="Union County completed synthetic turf field Ohio" className="w-full h-full object-cover" />
                        <div className="absolute top-3 left-3 bg-[#1565C0]/80 text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">After</div>
                      </div>
                      <div className="relative bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-[420px]">
                        <img src={unionCountyImg6} alt="Union County completed synthetic turf field Ohio" className="w-full h-full object-cover" />
                        <div className="absolute top-3 left-3 bg-[#1565C0]/80 text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">After</div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-80">
                        <img src={madisonvilleImg2} alt="Madisonville synthetic turf field aerial view" className="w-full h-full object-cover" />
                      </div>
                      <div className="bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg overflow-hidden h-80">
                        <img src={madisonvilleImg3} alt="Madisonville athletic field construction Cincinnati Ohio" className="w-full h-full object-cover" />
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Key Features */}
              <div className="mb-16">
                <h2 className="text-3xl font-black text-[#1A202C] mb-6 tracking-tight">
                  Key Features
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {project.slug === 'mid-america-ballyard' ? (
                    <>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Professional-grade baseball and softball field surface</p>
                      </div>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Enhanced athlete safety with optimized fall protection</p>
                      </div>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Engineered drainage system for all-weather performance</p>
                      </div>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Low-maintenance design for long-term durability</p>
                      </div>
                    </>
                  ) : project.slug === 'lasalle-high-school' ? (
                    <>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Elite-level baseball field for competitive play</p>
                      </div>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Improved drainage system for all-weather performance</p>
                      </div>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Precision grading for consistent playability</p>
                      </div>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Environmentally responsible materials and construction</p>
                      </div>
                    </>
                  ) : project.slug === 'miracle-league-nw-montana' ? (
                    <>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Multiple baseball fields for athletes of all ages</p>
                      </div>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Advanced drainage solutions for year-round use</p>
                      </div>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Precision-engineered grading for consistent performance</p>
                      </div>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Low-maintenance, environmentally responsible design</p>
                      </div>
                    </>
                  ) : project.slug === 'miracle-league-plymouth' ? (
                    <>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Custom turf surface for accessibility</p>
                      </div>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Wheelchair and walker-friendly surface design</p>
                      </div>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">All-weather play capability for year-round use</p>
                      </div>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Meets Miracle League safety and accessibility standards</p>
                      </div>
                    </>
                  ) : project.slug === 'miracle-league-central-florida' ? (
                    <>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Comprehensive field renovation and surface restoration</p>
                      </div>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Improved drainage solutions for Florida's climate</p>
                      </div>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Durable, environmentally responsible materials</p>
                      </div>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Reduced maintenance with professional-quality surface</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Professional-grade synthetic turf baseball and softball field</p>
                      </div>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">U.S. patented infill technology for superior fall impact safety</p>
                      </div>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Engineered drainage system for all-weather year-round play</p>
                      </div>
                      <div className="flex items-start gap-3 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg p-4">
                        <CheckCircle className="w-5 h-5 text-[#1976D2] flex-shrink-0 mt-0.5" />
                        <p className="text-[#2D3748]">Significantly lower maintenance costs than natural grass</p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* CTA Section */}
              <div className="bg-gradient-to-r from-[#1565C0] to-[#1976D2] rounded-xl p-12 text-center">
                <h2 className="text-3xl font-black text-white mb-4 tracking-tight">
                  Ready to Build Your Field?
                </h2>
                <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                  Let's discuss how we can bring the same quality and innovation to your project.
                </p>
                <button
                  onClick={() => navigateTo('contact')}
                  className="bg-white text-[#1565C0] hover:bg-[#E6E6E6] transition-colors duration-200"
                  style={{
                    borderRadius: '8px',
                    padding: '14px 32px',
                    fontSize: '16px',
                    fontWeight: '700',
                    letterSpacing: '0.05em'
                  }}
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    );
  }


  // CONTACT PAGE
  if (currentPage === 'contact') {
    return (
      <div className="min-h-screen" style={{ background: '#FFFFFF' }}>
        <Navigation />
        <section className="pt-48 pb-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h1 className="text-6xl md:text-7xl font-black text-[#0D47A1] mb-4 tracking-tight">
                  LET&apos;S BUILD TOGETHER
                </h1>
                <p className="text-xl text-[#4A5568]">
                  Ready to build your synthetic turf field? Contact PES Field Systems to discuss your project.
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-12">
                <Card className="bg-[#E3F2FD] border-[#BBDEFB]">
                  <CardContent className="p-8">
                    <h2 className="text-3xl font-black text-[#1A202C] mb-8 tracking-tight">REQUEST A CONSULTATION</h2>
                    <form action="https://api.web3forms.com/submit" method="POST" className="space-y-4">
                      <input type="hidden" name="access_key" value="77400af3-9113-4b92-b903-07e1f50df9a4" />
                      <input type="hidden" name="subject" value="Consultation Request - PES Field Systems Website" />
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="font-bold text-sm text-[#1A202C] mb-2 block tracking-wider">First Name</label>
                          <Input name="first-name" placeholder="John" className="bg-[#E3F2FD] border-[#BBDEFB] text-[#1A202C] placeholder:text-[#2D3748]" />
                        </div>
                        <div>
                          <label className="font-bold text-sm text-[#1A202C] mb-2 block tracking-wider">Last Name</label>
                          <Input name="last-name" placeholder="Doe" className="bg-[#E3F2FD] border-[#BBDEFB] text-[#1A202C] placeholder:text-[#2D3748]" />
                        </div>
                      </div>
                      <div>
                        <label className="font-bold text-sm text-[#1A202C] mb-2 block tracking-wider">Email</label>
                        <Input type="email" name="email" placeholder="john@example.com" className="bg-[#E3F2FD] border-[#BBDEFB] text-[#1A202C] placeholder:text-[#2D3748]" />
                      </div>
                      <div>
                        <label className="font-bold text-sm text-[#1A202C] mb-2 block tracking-wider">Phone <span className="text-[#2D3748] font-normal">(optional)</span></label>
                        <Input type="tel" name="phone" placeholder="Your phone number" className="bg-[#E3F2FD] border-[#BBDEFB] text-[#1A202C] placeholder:text-[#2D3748]" />
                      </div>
                      <div>
                        <label className="font-bold text-sm text-[#1A202C] mb-2 block tracking-wider">Project Type</label>
                        <select name="project-type" className="w-full px-4 py-2 bg-[#E3F2FD] border border-[#BBDEFB] rounded-lg text-[#1A202C]">
                          <option>Baseball / Softball</option>
                          <option>Soccer / Lacrosse</option>
                          <option>Football</option>
                          <option>Adaptive Field</option>
                          <option>Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="font-bold text-sm text-[#1A202C] mb-2 block tracking-wider">Message</label>
                        <Textarea name="message" placeholder="Tell us about your project..." rows={5} className="bg-[#E3F2FD] border-[#BBDEFB] text-[#1A202C] placeholder:text-[#2D3748]" />
                      </div>
                      <button type="submit" className="w-full bg-[#1565C0] text-white font-black text-lg hover:bg-[#1976D2] py-4 tracking-wider rounded-md transition-colors flex items-center justify-center gap-2">
                        <Send className="w-5 h-5" />
                        SEND MESSAGE
                      </button>
                    </form>
                  </CardContent>
                </Card>
                <div className="space-y-8">
                  <Card className="bg-[#E3F2FD] border-[#BBDEFB]">
                    <CardContent className="p-8">
                      <div className="flex items-start gap-4 mb-8">
                        <div className="w-12 h-12 bg-gradient-to-r from-[#1565C0] via-[#1976D2] to-[#BBDEFB] rounded-lg flex items-center justify-center flex-shrink-0">
                          <Mail className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-black text-lg mb-1 text-[#0D47A1] tracking-wider">EMAIL</h3>
                          <p className="text-[#1565C0]">triffon@pesfieldsystems.com</p>
                          <p className="text-sm text-[#4A5568]">We respond within 24 hours</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4 mb-8">
                        <div className="w-12 h-12 bg-gradient-to-r from-[#1565C0] via-[#1976D2] to-[#BBDEFB] rounded-lg flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-black text-lg mb-1 text-[#0D47A1] tracking-wider">ADDRESS</h3>
                          <p className="text-[#2D3748]">3460 Oakmeadow Lane<br/>Cincinnati, Ohio 45239</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-[#1565C0] via-[#1976D2] to-[#BBDEFB] rounded-lg flex items-center justify-center flex-shrink-0">
                          <Clock className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-black text-lg mb-1 text-[#0D47A1] tracking-wider">BUSINESS HOURS</h3>
                          <p className="text-[#2D3748]">Monday - Friday: 8:00 AM - 6:00 PM EST<br/>Saturday: 9:00 AM - 3:00 PM EST<br/>Sunday: Closed</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="h-96 bg-[#E3F2FD] border-t border-[#BBDEFB]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3090.9384706863935!2d-84.56486892346795!3d39.23856997167895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8841b2f8a8a8a8a9%3A0x1234567890abcdef!2s3460%20Oakmeadow%20Ln%2C%20Cincinnati%2C%20OH%2045239!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="PES Field Systems Location"
          />
        </section>
        <Footer />
      </div>
    );
  }
  return null;
}
