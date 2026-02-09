import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Zap, Globe, Palette, Code, Camera, Award, Layers, Cpu, TrendingUp, Users, ArrowRight, Play } from 'lucide-react';

export default function InvenzPortfolio() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState({});
  const [activeSection, setActiveSection] = useState('hero');
  const projectRefs = useRef([]);
  const sectionRefs = useRef({});

  const projects = [
    {
      id: 1,
      category: 'branding',
      title: 'Zenith Tech',
      subtitle: 'Identidad Corporativa Futurista',
      description: 'Desarrollo completo de identidad visual para startup de IA, incluyendo sistema de diseño dinámico, paleta generativa y brand guidelines interactivas.',
      icon: Sparkles,
      color: '#FF3333',
      gradient: 'from-red-600 to-pink-600',
      stats: { duration: '4 meses', deliverables: '120+', impact: '+300%' }
    },
    {
      id: 2,
      category: 'web',
      title: 'Luxe Commerce',
      subtitle: 'E-commerce de Siguiente Generación',
      description: 'Plataforma de comercio electrónico con experiencia inmersiva 3D, AR try-on, y sistema de recomendación AI-powered que aumentó conversiones 250%.',
      icon: Globe,
      color: '#FF6B35',
      gradient: 'from-orange-600 to-red-600',
      stats: { duration: '6 meses', deliverables: '200+', impact: '+250%' }
    },
    {
      id: 3,
      category: 'graphic',
      title: 'Urban Pulse',
      subtitle: 'Campaña Editorial Dinámica',
      description: 'Serie completa de piezas gráficas generativas para festival de música electrónica, incluyendo motion graphics, visuales en tiempo real y experiencias interactivas.',
      icon: Palette,
      color: '#FF1744',
      gradient: 'from-pink-600 to-purple-600',
      stats: { duration: '3 meses', deliverables: '80+', impact: '50K alcance' }
    },
    {
      id: 4,
      category: 'branding',
      title: 'Nova Financial',
      subtitle: 'Rebranding Premium Completo',
      description: 'Transformación radical de marca financiera tradicional a fintech moderna, manteniendo confianza mientras proyecta innovación y accesibilidad.',
      icon: Zap,
      color: '#FF5252',
      gradient: 'from-red-500 to-orange-500',
      stats: { duration: '5 meses', deliverables: '150+', impact: '+180%' }
    },
    {
      id: 5,
      category: 'web',
      title: 'Data Nexus',
      subtitle: 'Dashboard Analytics Avanzado',
      description: 'Interfaz de visualización de datos enterprise con gráficos interactivos 3D, predicciones en tiempo real y sistema de alertas inteligente.',
      icon: Code,
      color: '#FF6F00',
      gradient: 'from-amber-600 to-orange-600',
      stats: { duration: '7 meses', deliverables: '300+', impact: '-60% tiempo' }
    },
    {
      id: 6,
      category: 'graphic',
      title: 'Social Spark',
      subtitle: 'Ecosistema de Contenido Digital',
      description: 'Suite completa de templates motion, AR filters, y assets generativos para marca lifestyle, optimizado para 12 plataformas diferentes.',
      icon: Camera,
      color: '#FF3D00',
      gradient: 'from-red-600 to-pink-500',
      stats: { duration: '4 meses', deliverables: '500+', impact: '2M views' }
    },
    {
      id: 7,
      category: 'web',
      title: 'EduVerse',
      subtitle: 'Plataforma Educativa Inmersiva',
      description: 'Experiencia de aprendizaje gamificada con mundos 3D, colaboración en tiempo real y sistema de progresión adaptativo basado en ML.',
      icon: Cpu,
      color: '#E65100',
      gradient: 'from-orange-700 to-red-600',
      stats: { duration: '8 meses', deliverables: '400+', impact: '+95% retención' }
    },
    {
      id: 8,
      category: 'branding',
      title: 'Eco Harmony',
      subtitle: 'Marca Sostenible 360°',
      description: 'Identidad completa para marca eco-friendly con packaging biodegradable, certificaciones carbono-neutral y storytelling de impacto social.',
      icon: Layers,
      color: '#D84315',
      gradient: 'from-green-600 to-teal-600',
      stats: { duration: '5 meses', deliverables: '180+', impact: 'B-Corp cert' }
    },
    {
      id: 9,
      category: 'graphic',
      title: 'Crypto Wave',
      subtitle: 'Identidad Visual Web3',
      description: 'Sistema de diseño completo para proyecto NFT incluyendo arte generativo, roadmap interactivo, y experiencia de comunidad inmersiva.',
      icon: TrendingUp,
      color: '#BF360C',
      gradient: 'from-purple-600 to-indigo-600',
      stats: { duration: '6 meses', deliverables: '10K+', impact: 'Sold out' }
    }
  ];

  const services = [
    {
      icon: Sparkles,
      title: 'Branding Estratégico',
      description: 'Identidades que trascienden lo visual',
      features: ['Estrategia de marca', 'Sistema de diseño', 'Naming & Posicionamiento', 'Brand Guidelines']
    },
    {
      icon: Code,
      title: 'Web & Digital',
      description: 'Experiencias digitales memorables',
      features: ['UI/UX Design', 'Desarrollo Web', 'Apps Móviles', 'E-commerce']
    },
    {
      icon: Palette,
      title: 'Diseño Gráfico',
      description: 'Comunicación visual impactante',
      features: ['Editorial', 'Packaging', 'Motion Graphics', 'Social Media']
    },
    {
      icon: Cpu,
      title: 'Innovación Digital',
      description: 'Tecnología al servicio del diseño',
      features: ['AR/VR Experiences', 'Generative Design', 'AI Integration', '3D & Animation']
    }
  ];

  const stats = [
    { value: '250+', label: 'Proyectos Entregados', icon: Award },
    { value: '98%', label: 'Satisfacción Cliente', icon: Users },
    { value: '50+', label: 'Premios Ganados', icon: TrendingUp },
    { value: '15+', label: 'Países Alcanzados', icon: Globe }
  ];

  const testimonials = [
    {
      text: 'INVENZ transformó completamente nuestra visión de marca. Su capacidad para entender nuestra esencia y traducirla en diseño es incomparable.',
      author: 'María González',
      role: 'CEO, TechVision',
      avatar: '🚀'
    },
    {
      text: 'El nivel de detalle y creatividad en cada entregable superó todas nuestras expectativas. Son verdaderos maestros de su oficio.',
      author: 'Carlos Ruiz',
      role: 'Director Marketing, Luxe Brands',
      avatar: '💎'
    },
    {
      text: 'Trabajar con INVENZ fue una experiencia increíble. No solo diseñan, crean experiencias que conectan emocionalmente con las personas.',
      author: 'Ana Martínez',
      role: 'Founder, EcoLife',
      avatar: '🌱'
    }
  ];

  // Scroll progress tracking
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress = (window.scrollY / totalScroll) * 100;
      setScrollProgress(currentProgress);

      // Track active section
      const sections = ['hero', 'stats', 'projects', 'services', 'testimonials', 'contact'];
      sections.forEach(section => {
        const element = sectionRefs.current[section];
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.dataset.index]: entry.isIntersecting
          }));
        });
      },
      { threshold: 0.15, rootMargin: '-50px' }
    );

    projectRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="portfolio">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;700;800&family=Syne:wght@400;600;700;800;900&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .portfolio {
          font-family: 'JetBrains Mono', monospace;
          background: #000000;
          color: #ffffff;
          overflow-x: hidden;
          position: relative;
        }

        /* Animated background particles */
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.5); }
        }

        /* Progress bar */
        .scroll-progress {
          position: fixed;
          top: 0;
          left: 0;
          height: 4px;
          background: linear-gradient(90deg, #FF3333, #FF6B35, #FF1744);
          z-index: 9999;
          transition: width 0.1s ease-out;
          box-shadow: 0 0 20px rgba(255, 51, 51, 0.8);
        }

        /* Header */
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          padding: 1.5rem 4rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 1000;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(20px) saturate(180%);
          border-bottom: 1px solid rgba(255, 51, 51, 0.2);
          transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .header.scrolled {
          padding: 1rem 4rem;
          background: rgba(0, 0, 0, 0.95);
          box-shadow: 0 10px 50px rgba(255, 51, 51, 0.2);
        }

        .logo-container {
          position: relative;
          overflow: hidden;
        }

        .logo {
          height: 50px;
          width: auto;
          transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
          filter: drop-shadow(0 0 30px rgba(255, 51, 51, 0.5));
          animation: logoGlow 3s ease-in-out infinite;
        }

        @keyframes logoGlow {
          0%, 100% { filter: drop-shadow(0 0 20px rgba(255, 51, 51, 0.4)); }
          50% { filter: drop-shadow(0 0 40px rgba(255, 51, 51, 0.8)); }
        }

        .logo:hover {
          transform: scale(1.1) translateY(-5px);
          filter: drop-shadow(0 0 50px rgba(255, 51, 51, 1));
        }

        .nav {
          display: flex;
          gap: 3rem;
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.2em;
        }

        .nav-link {
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          position: relative;
          padding: 0.5rem 0;
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .nav-link::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, #FF3333, transparent);
          transform: translateX(-50%);
          transition: width 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .nav-link::after {
          content: attr(data-text);
          position: absolute;
          left: 0;
          top: 0;
          color: #FF3333;
          overflow: hidden;
          width: 0;
          transition: width 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .nav-link:hover,
        .nav-link.active {
          color: #ffffff;
        }

        .nav-link:hover::before,
        .nav-link.active::before {
          width: 100%;
        }

        .nav-link:hover::after,
        .nav-link.active::after {
          width: 100%;
        }

        /* Hero Section */
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          background: radial-gradient(ellipse at center, rgba(255, 51, 51, 0.15) 0%, transparent 70%);
        }

        .hero-bg-pattern {
          position: absolute;
          inset: 0;
          opacity: 0.05;
          background-image: 
            repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255, 51, 51, 0.3) 2px, rgba(255, 51, 51, 0.3) 4px),
            repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255, 51, 51, 0.3) 2px, rgba(255, 51, 51, 0.3) 4px);
          background-size: 100px 100px;
          animation: patternMove 20s linear infinite;
        }

        @keyframes patternMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(100px, 100px); }
        }

        .hero-particles {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }

        .particle {
          position: absolute;
          width: 4px;
          height: 4px;
          background: #FF3333;
          border-radius: 50%;
          animation: float 6s ease-in-out infinite;
          opacity: 0.3;
          box-shadow: 0 0 10px rgba(255, 51, 51, 0.8);
        }

        .particle:nth-child(1) { left: 10%; top: 20%; animation-delay: 0s; animation-duration: 8s; }
        .particle:nth-child(2) { left: 80%; top: 30%; animation-delay: 1s; animation-duration: 7s; }
        .particle:nth-child(3) { left: 20%; top: 70%; animation-delay: 2s; animation-duration: 9s; }
        .particle:nth-child(4) { left: 90%; top: 60%; animation-delay: 1.5s; animation-duration: 6s; }
        .particle:nth-child(5) { left: 50%; top: 40%; animation-delay: 3s; animation-duration: 10s; }
        .particle:nth-child(6) { left: 30%; top: 80%; animation-delay: 2.5s; animation-duration: 8s; }
        .particle:nth-child(7) { left: 70%; top: 10%; animation-delay: 1.2s; animation-duration: 7s; }
        .particle:nth-child(8) { left: 15%; top: 50%; animation-delay: 3.5s; animation-duration: 9s; }

        .hero-content {
          position: relative;
          z-index: 10;
          text-align: center;
          max-width: 1400px;
          padding: 0 2rem;
        }

        .hero-badge {
          display: inline-block;
          padding: 0.8rem 2rem;
          background: rgba(255, 51, 51, 0.1);
          border: 1px solid rgba(255, 51, 51, 0.3);
          border-radius: 50px;
          font-size: 0.85rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          margin-bottom: 3rem;
          animation: fadeInDown 1s ease-out;
          backdrop-filter: blur(10px);
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hero-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(3.5rem, 15vw, 12rem);
          font-weight: 900;
          line-height: 0.85;
          margin-bottom: 2rem;
          text-transform: uppercase;
          letter-spacing: -0.04em;
          position: relative;
        }

        .hero-title-line {
          display: block;
          overflow: hidden;
          padding: 0.2em 0;
        }

        .hero-title-word {
          display: inline-block;
          animation: slideUpReveal 1.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          opacity: 0;
          transform: translateY(100%);
        }

        .hero-title-word:nth-child(1) { 
          animation-delay: 0.2s; 
        }

        .hero-title-word:nth-child(2) { 
          animation-delay: 0.5s;
          background: linear-gradient(135deg, #FF3333 0%, #FF6B35 50%, #FF1744 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-style: italic;
          position: relative;
        }

        .hero-title-word:nth-child(2)::after {
          content: '*';
          position: absolute;
          right: -0.3em;
          top: 0;
          animation: blink 2s ease-in-out infinite;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        @keyframes slideUpReveal {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hero-subtitle {
          font-size: clamp(1.1rem, 2.5vw, 1.8rem);
          font-weight: 300;
          opacity: 0;
          max-width: 900px;
          margin: 0 auto 4rem;
          line-height: 1.8;
          animation: fadeIn 1.2s ease-out 1s forwards;
          color: rgba(255, 255, 255, 0.7);
        }

        @keyframes fadeIn {
          to { opacity: 1; }
        }

        .hero-cta-group {
          display: flex;
          gap: 2rem;
          justify-content: center;
          flex-wrap: wrap;
          opacity: 0;
          animation: fadeIn 1.2s ease-out 1.3s forwards;
        }

        .btn {
          padding: 1.2rem 3rem;
          font-family: 'Syne', sans-serif;
          font-size: 1rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          border: none;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
          display: inline-flex;
          align-items: center;
          gap: 0.8rem;
          text-decoration: none;
        }

        .btn-primary {
          background: linear-gradient(135deg, #FF3333, #FF1744);
          color: #000;
          box-shadow: 0 10px 40px rgba(255, 51, 51, 0.4);
        }

        .btn-primary::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, #FF1744, #FF3333);
          opacity: 0;
          transition: opacity 0.5s ease;
        }

        .btn-primary:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 60px rgba(255, 51, 51, 0.6);
        }

        .btn-primary:hover::before {
          opacity: 1;
        }

        .btn-primary span {
          position: relative;
          z-index: 1;
        }

        .btn-secondary {
          background: transparent;
          color: #fff;
          border: 2px solid rgba(255, 51, 51, 0.5);
        }

        .btn-secondary::before {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(255, 51, 51, 0.1);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .btn-secondary:hover {
          border-color: #FF3333;
          transform: translateY(-5px);
        }

        .btn-secondary:hover::before {
          transform: scaleX(1);
        }

        .btn-secondary span {
          position: relative;
          z-index: 1;
        }

        .scroll-indicator {
          position: absolute;
          bottom: 4rem;
          left: 50%;
          transform: translateX(-50%);
          text-align: center;
          opacity: 0;
          animation: fadeIn 1.5s ease-out 2s forwards, floatUpDown 3s ease-in-out 2s infinite;
        }

        @keyframes floatUpDown {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(-15px); }
        }

        .scroll-text {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          margin-bottom: 1rem;
          opacity: 0.6;
        }

        .scroll-line {
          width: 2px;
          height: 60px;
          background: linear-gradient(to bottom, #FF3333, transparent);
          margin: 0 auto;
          position: relative;
        }

        .scroll-line::after {
          content: '';
          position: absolute;
          top: 0;
          left: -1px;
          width: 4px;
          height: 20px;
          background: #FF3333;
          animation: scrollDot 2s ease-in-out infinite;
          border-radius: 2px;
        }

        @keyframes scrollDot {
          0% { top: 0; opacity: 1; }
          100% { top: 40px; opacity: 0; }
        }

        /* Stats Section */
        .stats-section {
          padding: 8rem 4rem;
          background: linear-gradient(180deg, rgba(255, 51, 51, 0.05) 0%, transparent 100%);
          position: relative;
        }

        .stats-grid {
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 4rem;
        }

        .stat-card {
          text-align: center;
          transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
          opacity: 0;
          transform: translateY(50px);
        }

        .stat-card.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .stat-icon-wrapper {
          width: 80px;
          height: 80px;
          margin: 0 auto 2rem;
          background: rgba(255, 51, 51, 0.1);
          border: 2px solid rgba(255, 51, 51, 0.3);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
          position: relative;
        }

        .stat-card:hover .stat-icon-wrapper {
          background: rgba(255, 51, 51, 0.2);
          border-color: #FF3333;
          transform: scale(1.15) rotate(10deg);
          box-shadow: 0 20px 40px rgba(255, 51, 51, 0.3);
        }

        .stat-icon-wrapper::before {
          content: '';
          position: absolute;
          inset: -10px;
          border: 1px solid rgba(255, 51, 51, 0.2);
          border-radius: 50%;
          animation: pulse 3s ease-in-out infinite;
        }

        .stat-value {
          font-family: 'Syne', sans-serif;
          font-size: 4rem;
          font-weight: 900;
          background: linear-gradient(135deg, #FF3333, #FF6B35);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1;
          margin-bottom: 1rem;
        }

        .stat-label {
          font-size: 1rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          opacity: 0.7;
          font-weight: 600;
        }

        /* Projects Section */
        .projects {
          padding: 10rem 4rem;
          position: relative;
        }

        .section-header {
          max-width: 1600px;
          margin: 0 auto 6rem;
          text-align: center;
        }

        .section-badge {
          display: inline-block;
          padding: 0.6rem 1.5rem;
          background: rgba(255, 51, 51, 0.1);
          border: 1px solid rgba(255, 51, 51, 0.3);
          border-radius: 50px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          margin-bottom: 2rem;
        }

        .section-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(3rem, 8vw, 7rem);
          font-weight: 900;
          margin-bottom: 2rem;
          text-transform: uppercase;
          letter-spacing: -0.02em;
          position: relative;
          display: inline-block;
        }

        .section-title::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 0;
          width: 100%;
          height: 6px;
          background: linear-gradient(90deg, transparent, #FF3333, transparent);
          animation: titleGlow 3s ease-in-out infinite;
        }

        @keyframes titleGlow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }

        .section-subtitle {
          font-size: 1.3rem;
          opacity: 0.6;
          max-width: 700px;
          margin: 0 auto;
          line-height: 1.7;
        }

        .filter-tabs {
          display: flex;
          gap: 1.5rem;
          margin: 0 auto 6rem;
          flex-wrap: wrap;
          justify-content: center;
          max-width: 1000px;
        }

        .filter-btn {
          padding: 1rem 2.5rem;
          background: rgba(255, 51, 51, 0.05);
          border: 2px solid rgba(255, 51, 51, 0.2);
          color: rgba(255, 255, 255, 0.7);
          font-family: 'Syne', sans-serif;
          font-size: 0.9rem;
          cursor: pointer;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          font-weight: 700;
          position: relative;
          overflow: hidden;
          transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .filter-btn::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          background: radial-gradient(circle, rgba(255, 51, 51, 0.3), transparent);
          transform: translate(-50%, -50%);
          transition: width 0.6s ease, height 0.6s ease;
          border-radius: 50%;
        }

        .filter-btn:hover::before {
          width: 400px;
          height: 400px;
        }

        .filter-btn:hover,
        .filter-btn.active {
          background: rgba(255, 51, 51, 0.15);
          border-color: #FF3333;
          color: #ffffff;
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(255, 51, 51, 0.3);
        }

        .filter-btn.active {
          background: linear-gradient(135deg, rgba(255, 51, 51, 0.2), rgba(255, 107, 53, 0.2));
        }

        .filter-btn span {
          position: relative;
          z-index: 1;
        }

        /* Projects Grid */
        .projects-grid {
          max-width: 1600px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
          gap: 4rem;
        }

        .project-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          overflow: hidden;
          cursor: pointer;
          position: relative;
          transition: all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
          opacity: 0;
          transform: translateY(80px) scale(0.95);
          backdrop-filter: blur(10px);
        }

        .project-card.visible {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        .project-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, transparent, var(--card-color), transparent);
          transform: scaleX(0);
          transition: transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .project-card:hover {
          transform: translateY(-20px) scale(1.02);
          box-shadow: 0 40px 80px rgba(0, 0, 0, 0.5);
          border-color: rgba(255, 51, 51, 0.3);
        }

        .project-card:hover::before {
          transform: scaleX(1);
        }

        .project-image {
          width: 100%;
          height: 400px;
          background: linear-gradient(135deg, rgba(255, 51, 51, 0.1) 0%, rgba(0, 0, 0, 0.5) 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .project-image::before {
          content: '';
          position: absolute;
          inset: 0;
          background: 
            repeating-linear-gradient(
              45deg,
              transparent,
              transparent 15px,
              rgba(255, 51, 51, 0.02) 15px,
              rgba(255, 51, 51, 0.02) 30px
            );
        }

        .project-icon-container {
          position: relative;
          z-index: 2;
          transition: all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .project-card:hover .project-icon-container {
          transform: scale(1.4) rotate(15deg);
        }

        .project-icon-bg {
          width: 120px;
          height: 120px;
          background: radial-gradient(circle, rgba(255, 51, 51, 0.2), transparent);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .project-icon-bg::before {
          content: '';
          position: absolute;
          inset: -20px;
          border: 2px solid rgba(255, 51, 51, 0.2);
          border-radius: 50%;
          animation: pulse 3s ease-in-out infinite;
        }

        .project-info {
          padding: 2.5rem;
          position: relative;
        }

        .project-category {
          display: inline-block;
          padding: 0.5rem 1.2rem;
          background: linear-gradient(135deg, rgba(255, 51, 51, 0.2), rgba(255, 107, 53, 0.2));
          color: #FF3333;
          font-size: 0.7rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          margin-bottom: 1.5rem;
          border: 1px solid rgba(255, 51, 51, 0.3);
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .project-card:hover .project-category {
          transform: translateX(10px);
          background: linear-gradient(135deg, rgba(255, 51, 51, 0.3), rgba(255, 107, 53, 0.3));
        }

        .project-title {
          font-family: 'Syne', sans-serif;
          font-size: 2rem;
          font-weight: 900;
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          letter-spacing: -0.02em;
          transition: all 0.4s ease;
        }

        .project-card:hover .project-title {
          color: #FF3333;
          transform: translateX(5px);
        }

        .project-subtitle {
          font-size: 0.9rem;
          opacity: 0.6;
          margin-bottom: 1rem;
          font-weight: 600;
        }

        .project-description {
          font-size: 0.95rem;
          opacity: 0.7;
          line-height: 1.8;
          margin-bottom: 2rem;
        }

        .project-stats {
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .project-stat {
          flex: 1;
          min-width: 100px;
        }

        .project-stat-value {
          font-family: 'Syne', sans-serif;
          font-size: 1.2rem;
          font-weight: 800;
          color: #FF3333;
          margin-bottom: 0.3rem;
        }

        .project-stat-label {
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          opacity: 0.5;
        }

        /* Services Section */
        .services {
          padding: 10rem 4rem;
          background: radial-gradient(ellipse at center, rgba(255, 51, 51, 0.05) 0%, transparent 70%);
        }

        .services-grid {
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 3rem;
        }

        .service-card {
          padding: 3rem;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          position: relative;
          transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
          backdrop-filter: blur(10px);
        }

        .service-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(255, 51, 51, 0.1), transparent);
          opacity: 0;
          transition: opacity 0.6s ease;
        }

        .service-card:hover {
          transform: translateY(-15px);
          border-color: rgba(255, 51, 51, 0.3);
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.3);
        }

        .service-card:hover::before {
          opacity: 1;
        }

        .service-icon-wrapper {
          width: 70px;
          height: 70px;
          background: rgba(255, 51, 51, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 2rem;
          transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
          position: relative;
          z-index: 1;
        }

        .service-card:hover .service-icon-wrapper {
          transform: scale(1.2) rotate(10deg);
          background: rgba(255, 51, 51, 0.2);
        }

        .service-title {
          font-family: 'Syne', sans-serif;
          font-size: 1.8rem;
          font-weight: 800;
          margin-bottom: 1rem;
          text-transform: uppercase;
          position: relative;
          z-index: 1;
        }

        .service-description {
          font-size: 1rem;
          opacity: 0.6;
          margin-bottom: 2rem;
          position: relative;
          z-index: 1;
        }

        .service-features {
          list-style: none;
          position: relative;
          z-index: 1;
        }

        .service-features li {
          padding: 0.8rem 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          font-size: 0.9rem;
          opacity: 0.8;
          position: relative;
          padding-left: 1.5rem;
          transition: all 0.3s ease;
        }

        .service-features li::before {
          content: '→';
          position: absolute;
          left: 0;
          color: #FF3333;
          font-weight: 700;
          transition: all 0.3s ease;
        }

        .service-features li:hover {
          opacity: 1;
          padding-left: 2rem;
        }

        .service-features li:hover::before {
          left: 0.5rem;
        }

        /* Testimonials */
        .testimonials {
          padding: 10rem 4rem;
          position: relative;
        }

        .testimonials-grid {
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 3rem;
        }

        .testimonial-card {
          padding: 3rem;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          position: relative;
          transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
          backdrop-filter: blur(10px);
        }

        .testimonial-card::before {
          content: '"';
          position: absolute;
          top: 2rem;
          left: 2rem;
          font-family: 'Syne', sans-serif;
          font-size: 6rem;
          font-weight: 900;
          color: rgba(255, 51, 51, 0.1);
          line-height: 1;
        }

        .testimonial-card:hover {
          transform: translateY(-10px);
          border-color: rgba(255, 51, 51, 0.3);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }

        .testimonial-text {
          font-size: 1.1rem;
          line-height: 1.8;
          margin-bottom: 2rem;
          position: relative;
          z-index: 1;
          opacity: 0.9;
        }

        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          position: relative;
          z-index: 1;
        }

        .testimonial-avatar {
          width: 60px;
          height: 60px;
          background: rgba(255, 51, 51, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          border: 2px solid rgba(255, 51, 51, 0.3);
        }

        .testimonial-info {
          flex: 1;
        }

        .testimonial-name {
          font-family: 'Syne', sans-serif;
          font-size: 1.1rem;
          font-weight: 800;
          margin-bottom: 0.3rem;
        }

        .testimonial-role {
          font-size: 0.85rem;
          opacity: 0.6;
        }

        /* Contact Section */
        .contact {
          padding: 12rem 4rem;
          background: linear-gradient(180deg, transparent 0%, rgba(255, 51, 51, 0.05) 100%);
          position: relative;
          overflow: hidden;
        }

        .contact::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, #FF3333 50%, transparent);
        }

        .contact-content {
          max-width: 1000px;
          margin: 0 auto;
          text-align: center;
          position: relative;
          z-index: 1;
        }

        .contact-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(3rem, 8vw, 7rem);
          font-weight: 900;
          margin-bottom: 3rem;
          text-transform: uppercase;
          background: linear-gradient(135deg, #ffffff, #FF3333);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .contact-email {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.8rem, 5vw, 4rem);
          color: #FF3333;
          text-decoration: none;
          font-weight: 900;
          display: inline-block;
          position: relative;
          transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
          letter-spacing: -0.02em;
        }

        .contact-email::after {
          content: '';
          position: absolute;
          bottom: -15px;
          left: 0;
          width: 100%;
          height: 5px;
          background: linear-gradient(90deg, #FF3333, #FF6B35);
          transform: scaleX(0);
          transform-origin: right;
          transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .contact-email:hover {
          transform: scale(1.05) translateY(-5px);
          text-shadow: 0 0 40px rgba(255, 51, 51, 0.8);
        }

        .contact-email:hover::after {
          transform: scaleX(1);
          transform-origin: left;
        }

        .social-links {
          margin-top: 5rem;
          display: flex;
          gap: 3rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .social-link {
          color: rgba(255, 255, 255, 0.7);
          font-family: 'Syne', sans-serif;
          font-size: 1.2rem;
          text-decoration: none;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          font-weight: 700;
          position: relative;
          padding: 1rem 0;
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .social-link::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 3px;
          background: linear-gradient(90deg, #FF3333, #FF6B35);
          transition: width 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .social-link:hover {
          color: #FF3333;
          transform: translateY(-5px);
        }

        .social-link:hover::before {
          width: 100%;
        }

        /* Footer */
        .footer {
          padding: 4rem;
          text-align: center;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          position: relative;
        }

        .footer-content {
          max-width: 1400px;
          margin: 0 auto;
          opacity: 0.5;
          font-size: 0.9rem;
          transition: opacity 0.3s ease;
        }

        .footer:hover .footer-content {
          opacity: 0.8;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .projects-grid {
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 3rem;
          }
        }

        @media (max-width: 768px) {
          .header {
            padding: 1.5rem 2rem;
            flex-direction: column;
            gap: 1.5rem;
          }

          .nav {
            gap: 1.5rem;
            font-size: 0.7rem;
          }

          .hero-badge {
            font-size: 0.7rem;
            padding: 0.6rem 1.5rem;
          }

          .hero-cta-group {
            flex-direction: column;
          }

          .btn {
            width: 100%;
            justify-content: center;
          }

          .projects,
          .services,
          .testimonials,
          .contact {
            padding: 6rem 2rem;
          }

          .stats-section {
            padding: 6rem 2rem;
          }

          .stats-grid {
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 3rem;
          }

          .projects-grid,
          .services-grid,
          .testimonials-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .logo {
            height: 40px;
          }

          .filter-tabs {
            gap: 1rem;
          }

          .filter-btn {
            padding: 0.8rem 1.5rem;
            font-size: 0.75rem;
          }
        }

        @media (max-width: 480px) {
          .hero-subtitle {
            font-size: 1rem;
          }

          .stat-value {
            font-size: 3rem;
          }

          .project-image {
            height: 300px;
          }

          .service-card,
          .testimonial-card {
            padding: 2rem;
          }
        }
      `}</style>

      {/* Scroll Progress Bar */}
      <div 
        className="scroll-progress" 
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Header */}
      <header className={`header ${scrollProgress > 5 ? 'scrolled' : ''}`}>
        <div className="logo-container">
          <img 
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAA+gAAAD6CAYAAAAWLiFuAAAACXBIWXMAAAsTAAALEwEAmpwYAAAKT2lDQ1BQaG90b3Nob3AgSUNDIHByb2ZpbGUAAHjanVNnVFPpFj333vRCS4iAlEtvUhUIIFJCi4AUkSYqIQkQSogMABBAAQBAAQQgECAIgAAAQgBADQMCAgICBAQEBCBAAQEBDAQEBAQEBCQEBEAAAQIDIAMAAAICAgICAgICAwMDAgICAgICAgICAgIAAAACAgICAgICAgICAgICAgICAgICAgICAwMDAwMDAwQEBAwNDQ8PDw8PDw4ODg4ODg4ODg0NDQ0PDw8PDxAQEBAQDw8PDw4ODg4NDQ0NDREBAQEBAQICAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/2wBDAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQH/wAARCAD6A+gDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlbaWmJmaoqOkpaaGqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nja2tvc3Nzd3t7e3t/f39/g4ODg4OHh4eHi4uLj4+Pj4+Tk5OTl5eXm5ubn5+fo6Ojo6enp6urq6uvr6+zs7Ozt7e3u7u7v7+/w8PDw8fHx8vLy8/Pz9PT09fX19vb29/f3+Pj4+fn5+vr6+/v7/Pz8/f39/v7+////wAALCAD6A+gBAREA/8QAHAABAAIDAQEBAQEBAAAAAAAAAAABBQUHBAMICQILAQAA" 
            alt="INVENZ*" 
            className="logo"
          />
        </div>
        <nav className="nav">
          <a href="#proyectos" className="nav-link" data-text="Proyectos">Proyectos</a>
          <a href="#servicios" className="nav-link" data-text="Servicios">Servicios</a>
          <a href="#contacto" className="nav-link" data-text="Contacto">Contacto</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero" ref={el => sectionRefs.current.hero = el}>
        <div className="hero-bg-pattern" />
        <div className="hero-particles">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="particle" />
          ))}
        </div>
        <div className="hero-content">
          <div className="hero-badge">★ Creative Studio — Est. 2018</div>
          <h1 className="hero-title">
            <span className="hero-title-line">
              <span className="hero-title-word">Creatividad</span>
            </span>
            <span className="hero-title-line">
              <span className="hero-title-word">sin límites</span>
            </span>
          </h1>
          <p className="hero-subtitle">
            Transformamos ideas en experiencias visuales extraordinarias a través de diseño estratégico, 
            tecnología cutting-edge y creatividad sin fronteras.
          </p>
          <div className="hero-cta-group">
            <a href="#proyectos" className="btn btn-primary">
              <span>Ver Proyectos</span>
              <ArrowRight size={20} />
            </a>
            <a href="#contacto" className="btn btn-secondary">
              <span>Hablemos</span>
              <Play size={18} />
            </a>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="scroll-text">Scroll</div>
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section" ref={el => sectionRefs.current.stats = el}>
        <div className="stats-grid">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={index} 
                className={`stat-card ${isVisible[`stat-${index}`] ? 'visible' : ''}`}
                ref={el => projectRefs.current[`stat-${index}`] = el}
                data-index={`stat-${index}`}
                style={{ transitionDelay: `${index * 0.15}s` }}
              >
                <div className="stat-icon-wrapper">
                  <Icon size={36} color="#FF3333" strokeWidth={2} />
                </div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Projects Section */}
      <section id="proyectos" className="projects" ref={el => sectionRefs.current.projects = el}>
        <div className="section-header">
          <div className="section-badge">Nuestro Trabajo</div>
          <h2 className="section-title">Proyectos</h2>
          <p className="section-subtitle">
            Cada proyecto es una oportunidad para redefinir límites, explorar nuevas posibilidades 
            y crear experiencias que trascienden lo ordinario.
          </p>
        </div>
        
        <div className="filter-tabs">
          {['all', 'branding', 'web', 'graphic'].map((filter) => (
            <button
              key={filter}
              className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              <span>
                {filter === 'all' ? '✦ Todos' : 
                 filter === 'branding' ? '◆ Branding' :
                 filter === 'web' ? '◉ Web Design' : '◈ Diseño Gráfico'}
              </span>
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={project.id}
                ref={el => projectRefs.current[index] = el}
                data-index={index}
                className={`project-card ${isVisible[index] ? 'visible' : ''}`}
                style={{ 
                  transitionDelay: `${index * 0.1}s`,
                  '--card-color': project.color
                }}
              >
                <div className="project-image">
                  <div className="project-icon-container">
                    <div className="project-icon-bg">
                      <Icon size={56} color={project.color} strokeWidth={1.5} />
                    </div>
                  </div>
                </div>
                <div className="project-info">
                  <span className="project-category">
                    {project.category === 'branding' ? 'Branding' :
                     project.category === 'graphic' ? 'Diseño Gráfico' : 'Web Design'}
                  </span>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-description">{project.description}</p>
                  <div className="project-stats">
                    <div className="project-stat">
                      <div className="project-stat-value">{project.stats.duration}</div>
                      <div className="project-stat-label">Duración</div>
                    </div>
                    <div className="project-stat">
                      <div className="project-stat-value">{project.stats.deliverables}</div>
                      <div className="project-stat-label">Entregables</div>
                    </div>
                    <div className="project-stat">
                      <div className="project-stat-value">{project.stats.impact}</div>
                      <div className="project-stat-label">Impacto</div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="services" ref={el => sectionRefs.current.services = el}>
        <div className="section-header">
          <div className="section-badge">Lo Que Hacemos</div>
          <h2 className="section-title">Servicios</h2>
          <p className="section-subtitle">
            Soluciones integrales de diseño y desarrollo que elevan marcas y crean conexiones auténticas con las audiencias.
          </p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="service-card">
                <div className="service-icon-wrapper">
                  <Icon size={36} color="#FF3333" strokeWidth={2} />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials" ref={el => sectionRefs.current.testimonials = el}>
        <div className="section-header">
          <div className="section-badge">Qué Dicen de Nosotros</div>
          <h2 className="section-title">Testimonios</h2>
          <p className="section-subtitle">
            La confianza de nuestros clientes es nuestro mayor logro. Estas son algunas de sus experiencias trabajando con nosotros.
          </p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <p className="testimonial-text">{testimonial.text}</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{testimonial.avatar}</div>
                <div className="testimonial-info">
                  <div className="testimonial-name">{testimonial.author}</div>
                  <div className="testimonial-role">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="contact" ref={el => sectionRefs.current.contact = el}>
        <div className="contact-content">
          <h2 className="contact-title">¿Listo para crear algo increíble?</h2>
          <a href="mailto:hola@invenz.studio" className="contact-email">
            hola@invenz.studio
          </a>
          <div className="social-links">
            <a href="#" className="social-link">Instagram</a>
            <a href="#" className="social-link">Behance</a>
            <a href="#" className="social-link">LinkedIn</a>
            <a href="#" className="social-link">Dribbble</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>© 2026 INVENZ* — Creative Studio. Todos los derechos reservados.</p>
          <p style={{ marginTop: '0.5rem', opacity: 0.5 }}>
            Madrid, España • Creando experiencias extraordinarias desde 2018
          </p>
        </div>
      </footer>
    </div>
  );
}