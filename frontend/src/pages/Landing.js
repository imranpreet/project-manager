import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { 
  FiCheckCircle, FiTrello, FiCpu, FiUsers, FiZap, FiTarget, FiArrowRight, 
  FiGithub, FiTwitter, FiLinkedin, FiSun, FiMoon, FiActivity, FiTrendingUp,
  FiLayers, FiBarChart, FiGlobe, FiShield, FiAward, FiClock, FiCode, FiHeart,
  FiStar, FiPlay, FiDownload, FiMail, FiPhone, FiMapPin, FiCheck
} from 'react-icons/fi';
import heroBg from '../assets/hero-bg.jpg';
import techStackBg from '../assets/tech-stack-bg.jpg';

const Landing = () => {
  const { theme, toggleTheme } = useTheme();
  const [scrollY, setScrollY] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: FiTrello,
      title: 'Kanban Board',
      description: 'Intuitive drag-and-drop interface with real-time synchronization. Organize tasks visually across customizable columns and track progress effortlessly.',
      color: 'from-red-600 to-red-800',
      gradient: 'bg-gradient-to-br from-red-600/10 to-red-800/10'
    },
    {
      icon: FiCpu,
      title: 'AI-Powered Assistant',
      description: 'Leverage Groq AI to auto-generate tasks, analyze sprints, detect blockers, and receive intelligent recommendations for maximum productivity.',
      color: 'from-red-500 to-red-700',
      gradient: 'bg-gradient-to-br from-red-500/10 to-red-700/10'
    },
    {
      icon: FiUsers,
      title: 'Team Collaboration',
      description: 'Work seamlessly with your team in real-time. Assign tasks, share updates, and communicate effectively all in one place.',
      color: 'from-red-600 to-rose-700',
      gradient: 'bg-gradient-to-br from-red-600/10 to-rose-700/10'
    },
    {
      icon: FiZap,
      title: 'Real-Time Updates',
      description: 'Socket.io powered live synchronization ensures everyone sees changes instantly. No refresh needed, stay connected always.',
      color: 'from-orange-600 to-red-600',
      gradient: 'bg-gradient-to-br from-orange-600/10 to-red-600/10'
    },
    {
      icon: FiTarget,
      title: 'Sprint Planning',
      description: 'Plan and execute sprints effectively with AI-driven insights. Set goals, track velocity, and optimize team performance.',
      color: 'from-rose-600 to-red-700',
      gradient: 'bg-gradient-to-br from-rose-600/10 to-red-700/10'
    },
    {
      icon: FiBarChart,
      title: 'Analytics Dashboard',
      description: 'Visualize project metrics with beautiful charts. Track progress, identify bottlenecks, and make data-driven decisions.',
      color: 'from-red-700 to-red-900',
      gradient: 'bg-gradient-to-br from-red-700/10 to-red-900/10'
    }
  ];

  const stats = [
    { number: '100%', label: 'Free & Open Source', icon: FiHeart },
    { number: 'AI', label: 'Powered Intelligence', icon: FiCpu },
    { number: '∞', label: 'Unlimited Projects', icon: FiLayers },
    { number: '24/7', label: 'Always Available', icon: FiClock }
  ];

  const technologies = [
    { name: 'React 18', category: 'Frontend', icon: '⚛️' },
    { name: 'Node.js', category: 'Backend', icon: '��' },
    { name: 'MongoDB', category: 'Database', icon: '🍃' },
    { name: 'Socket.io', category: 'Real-time', icon: '⚡' },
    { name: 'Groq AI', category: 'AI Engine', icon: '🤖' },
    { name: 'TailwindCSS', category: 'Styling', icon: '🎨' },
    { name: 'Express.js', category: 'API', icon: '🚀' },
    { name: 'JWT', category: 'Security', icon: '🔐' },
  ];

  const benefits = [
    { icon: FiActivity, title: 'Increase Productivity', desc: 'Boost team efficiency by 40%' },
    { icon: FiTrendingUp, title: 'Track Progress', desc: 'Real-time project insights' },
    { icon: FiShield, title: 'Secure & Private', desc: 'Enterprise-grade security' },
    { icon: FiGlobe, title: 'Access Anywhere', desc: 'Cloud-based platform' },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Product Manager at TechCorp',
      image: '👩‍💼',
      rating: 5,
      text: 'ProjectAI has transformed how our team manages projects. The AI features save us hours every week!'
    },
    {
      name: 'Michael Chen',
      role: 'CTO at StartupXYZ',
      image: '👨‍💻',
      rating: 5,
      text: 'The real-time collaboration and AI task generation are game-changers. Highly recommended!'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Team Lead at DevCo',
      image: '👩‍💻',
      rating: 5,
      text: 'Best project management tool we have used. The dark theme and smooth UX are amazing!'
    }
  ];

  const pricingPlans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: [
        'Unlimited Projects',
        'AI Task Generation',
        'Real-time Collaboration',
        'Basic Analytics',
        'Community Support'
      ],
      popular: false
    },
    {
      name: 'Pro',
      price: '$0',
      period: 'forever',
      features: [
        'Everything in Free',
        'Advanced AI Features',
        'Priority Support',
        'Custom Integrations',
        'Advanced Analytics',
        'Team Management'
      ],
      popular: true
    }
  ];

  const faqs = [
    {
      question: 'Is ProjectAI really free?',
      answer: 'Yes! ProjectAI is 100% free and open-source. No hidden costs, no credit card required.'
    },
    {
      question: 'How does the AI feature work?',
      answer: 'We use Groq AI to analyze your project descriptions and automatically generate relevant tasks, subtasks, and provide intelligent insights.'
    },
    {
      question: 'Can I use it for my team?',
      answer: 'Absolutely! ProjectAI supports unlimited team members with real-time collaboration features.'
    },
    {
      question: 'Is my data secure?',
      answer: 'Yes, we use industry-standard encryption and security practices to protect your data.'
    }
  ];

  return (
    <div className={`min-h-screen overflow-x-hidden transition-colors duration-300 ${
      theme === 'dark' ? 'bg-dark-bg' : 'bg-gray-50'
    }`}>
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5"
          style={{
            backgroundImage: `url('data:image/svg+xml,%3Csvg width="1920" height="1080" xmlns="http://www.w3.org/2000/svg"%3E%3Cdefs%3E%3ClinearGradient id="grad1" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:rgb(220,38,38);stop-opacity:1" /%3E%3Cstop offset="50%25" style="stop-color:rgb(185,28,28);stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:rgb(127,29,29);stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="1920" height="1080" fill="url(%23grad1)" /%3E%3Cg opacity="0.3"%3E%3Ccircle cx="200" cy="150" r="120" fill="white"/%3E%3Ccircle cx="1000" cy="600" r="100" fill="white"/%3E%3Ccircle cx="600" cy="400" r="80" fill="white"/%3E%3Cpath d="M0,400 Q300,300 600,400 T1200,400" stroke="white" stroke-width="4" fill="none"/%3E%3C/g%3E%3C/svg%3E')`
          }}
        ></div>

        {/* Gradient Orbs */}
        <div className={`absolute top-0 left-1/4 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float ${
          theme === 'dark' ? 'bg-red-600' : 'bg-red-400'
        }`}></div>
        <div className={`absolute top-1/4 right-1/4 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float ${
          theme === 'dark' ? 'bg-red-700' : 'bg-rose-400'
        }`} style={{animationDelay: '2s'}}></div>
        <div className={`absolute bottom-1/4 left-1/3 w-96 h-96 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float ${
          theme === 'dark' ? 'bg-red-800' : 'bg-red-500'
        }`} style={{animationDelay: '4s'}}></div>

        {/* Particle Grid */}
        <div className="absolute inset-0" style={{
          backgroundImage: theme === 'dark' 
            ? `linear-gradient(rgba(220, 38, 38, 0.05) 1px, transparent 1px),
               linear-gradient(90deg, rgba(220, 38, 38, 0.05) 1px, transparent 1px)`
            : `linear-gradient(rgba(239, 68, 68, 0.08) 1px, transparent 1px),
               linear-gradient(90deg, rgba(239, 68, 68, 0.08) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>

        {/* Animated Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 rounded-full animate-float ${
              theme === 'dark' ? 'bg-red-500' : 'bg-red-400'
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`,
              opacity: 0.1
            }}
          ></div>
        ))}
      </div>

      {/* Header/Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b transition-colors duration-300 ${
        theme === 'dark' 
          ? 'bg-dark-surface/80 border-dark-border' 
          : 'bg-white/80 border-gray-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-red-600 to-red-800 rounded-xl flex items-center justify-center shadow-neon-red transform hover:scale-110 transition-transform duration-300">
                <span className="text-white font-black text-xl">PM</span>
              </div>
              <div>
                <span className="text-2xl font-black bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
                  ProjectAI
                </span>
                <div className={`text-xs transition-colors ${
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                }`}>Powered by Groq AI</div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleTheme}
                className={`p-2.5 rounded-xl border transition-all duration-300 group ${
                  theme === 'dark'
                    ? 'bg-dark-card border-dark-border hover:border-red-600'
                    : 'bg-gray-100 border-gray-300 hover:border-red-500'
                }`}
              >
                {theme === 'dark' ? (
                  <FiSun className="text-xl text-yellow-400 group-hover:rotate-90 transition-transform duration-300" />
                ) : (
                  <FiMoon className="text-xl text-red-600 group-hover:rotate-12 transition-transform duration-300" />
                )}
              </button>
              <Link
                to="/login"
                className={`font-semibold transition-colors duration-300 px-4 ${
                  theme === 'dark'
                    ? 'text-gray-300 hover:text-red-400'
                    : 'text-gray-700 hover:text-red-600'
                }`}
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="bg-gradient-to-r from-red-600 to-red-800 text-white font-bold py-3 px-8 rounded-xl shadow-neon-red hover:shadow-neon-red-lg transform hover:-translate-y-0.5 transition-all duration-300"
              >
                Get Started Free
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Hero Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${heroBg})`,
            opacity: theme === 'dark' ? '0.5' : '0.6'
          }}
        >
          {/* Subtle overlay for text contrast */}
          <div className={`absolute inset-0 ${
            theme === 'dark' 
              ? 'bg-gradient-to-b from-black/40 via-black/30 to-black/50' 
              : 'bg-gradient-to-b from-white/20 via-white/30 to-white/40'
          }`}></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <div className={`inline-flex items-center space-x-2 border px-6 py-3 rounded-full shadow-neon-red mb-8 animate-pulse-slow transition-colors ${
              theme === 'dark'
                ? 'bg-dark-card border-dark-border'
                : 'bg-white border-gray-200'
            }`}>
              <FiCpu className="text-red-500 animate-glow" />
              <span className={`text-sm font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>AI-Powered Project Management Platform</span>
            </div>
            
            <h1 className={`text-6xl md:text-8xl font-black mb-6 leading-tight ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Manage Projects
              <br />
              <span className="bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                Smarter. Faster.
              </span>
            </h1>
            
            <p className={`text-xl md:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed ${theme === 'dark' ? 'text-gray-200' : 'text-gray-700'}`}>
              The next-generation project management tool that combines intuitive Kanban boards with powerful AI intelligence.
              <br className="hidden md:block" />
              Organize workflows, collaborate in real-time, and accelerate your team's productivity with intelligent automation.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                to="/register"
                className="group relative bg-gradient-to-r from-red-600 to-red-800 text-white font-bold py-5 px-10 rounded-xl shadow-neon-red-lg hover:shadow-neon-red transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-3 text-lg"
              >
                <span>Start Building Now</span>
                <FiArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />
              </Link>
              <button className={`border-2 border-red-600 font-bold py-5 px-10 rounded-xl transition-all duration-300 text-lg flex items-center space-x-2 ${
                theme === 'dark' ? 'bg-dark-card text-white hover:bg-dark-surface' : 'bg-white text-red-600 hover:bg-gray-50'
              }`}>
                <FiPlay />
                <span>Watch Demo</span>
              </button>
            </div>

            <div className={`mt-8 flex flex-wrap items-center justify-center gap-6 text-sm font-semibold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              <div className="flex items-center space-x-2">
                <FiCheckCircle className="text-red-500" />
                <span>No Credit Card Required</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiCheckCircle className="text-red-500" />
                <span>Free Forever</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiCheckCircle className="text-red-500" />
                <span>Setup in 2 Minutes</span>
              </div>
              <div className="flex items-center space-x-2">
                <FiCheckCircle className="text-red-500" />
                <span>Open Source</span>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div 
                  key={index} 
                  className={`border rounded-2xl p-8 text-center transform hover:scale-105 hover:border-red-600 transition-all duration-300 hover:shadow-neon-red group ${
                    theme === 'dark' ? 'bg-dark-card border-dark-border' : 'bg-white border-gray-200'
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Icon className="text-3xl text-red-500 mx-auto mb-4 group-hover:animate-float" />
                  <div className="text-5xl font-black bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className={`font-semibold ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className={`text-5xl md:text-6xl font-black mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Powerful Features
            </h2>
            <p className={`text-xl max-w-3xl mx-auto ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              Everything you need to manage projects effectively, powered by cutting-edge technology and AI
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className={`${feature.gradient} backdrop-blur-sm border rounded-2xl p-8 hover:border-red-600 transform hover:-translate-y-2 transition-all duration-500 group hover:shadow-neon-red ${
                    theme === 'dark' ? 'border-dark-border' : 'border-gray-200'
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-neon-red transition-all duration-300`}>
                    <Icon className="text-white text-3xl" />
                  </div>
                  <h3 className={`text-2xl font-bold mb-4 group-hover:text-red-500 transition-colors ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                    {feature.title}
                  </h3>
                  <p className={`leading-relaxed ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className={`border rounded-3xl p-12 relative overflow-hidden ${
            theme === 'dark' ? 'bg-dark-card border-dark-border' : 'bg-white border-gray-200'
          }`}>
            <div className="absolute inset-0 bg-gradient-to-r from-red-600/5 to-red-800/5"></div>
            <div className="relative z-10">
              <h2 className={`text-4xl md:text-5xl font-black mb-12 text-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Why Choose ProjectAI?
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <div key={index} className="text-center group">
                      <div className="w-20 h-20 bg-gradient-to-r from-red-600 to-red-800 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-neon-red">
                        <Icon className="text-white text-3xl" />
                      </div>
                      <h3 className={`text-xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{benefit.title}</h3>
                      <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>{benefit.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-black mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Loved by Teams Worldwide
            </h2>
            <p className={`text-xl ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              See what our users have to say
            </p>
          </div>

          <div className="relative">
            <div className={`border rounded-3xl p-12 text-center ${
              theme === 'dark' ? 'bg-dark-card border-dark-border' : 'bg-white border-gray-200'
            }`}>
              <div className="text-6xl mb-6">{testimonials[activeTestimonial].image}</div>
              <div className="flex justify-center mb-4">
                {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                  <FiStar key={i} className="text-yellow-400 fill-current text-xl" />
                ))}
              </div>
              <p className={`text-xl mb-6 italic max-w-2xl mx-auto ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                "{testimonials[activeTestimonial].text}"
              </p>
              <h4 className={`font-bold text-lg ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{testimonials[activeTestimonial].name}</h4>
              <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>{testimonials[activeTestimonial].role}</p>
            </div>

            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeTestimonial 
                      ? 'bg-red-600 w-8' 
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-black mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Simple, Transparent Pricing
            </h2>
            <p className={`text-xl ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              Choose the plan that fits your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`border-2 rounded-3xl p-8 relative ${
                  plan.popular 
                    ? 'border-red-600 shadow-neon-red transform scale-105' 
                    : theme === 'dark' ? 'border-dark-border' : 'border-gray-200'
                } ${theme === 'dark' ? 'bg-dark-card' : 'bg-white'}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-red-600 to-red-800 text-white px-6 py-2 rounded-full text-sm font-bold shadow-neon-red">
                    Most Popular
                  </div>
                )}
                <h3 className={`text-2xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-5xl font-black bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
                    {plan.price}
                  </span>
                  <span className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>/{plan.period}</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className={`flex items-center ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                      <FiCheck className="text-red-500 mr-3 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/register"
                  className={`block text-center font-bold py-4 px-6 rounded-xl transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-red-600 to-red-800 text-white shadow-neon-red hover:shadow-neon-red-lg'
                      : `border-2 border-red-600 ${theme === 'dark' ? 'bg-dark-surface text-white hover:bg-dark-bg' : 'bg-gray-50 text-red-600 hover:bg-gray-100'}`
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-black mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Frequently Asked Questions
            </h2>
            <p className={`text-xl ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              Everything you need to know
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className={`border rounded-2xl p-6 hover:border-red-600 transition-all duration-300 group ${
                  theme === 'dark' ? 'bg-dark-card border-dark-border' : 'bg-white border-gray-200'
                }`}
              >
                <summary className={`font-bold cursor-pointer flex justify-between items-center ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  {faq.question}
                  <FiArrowRight className="text-red-500 group-open:rotate-90 transition-transform" />
                </summary>
                <p className={`mt-4 leading-relaxed ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${techStackBg})`,
            opacity: theme === 'dark' ? '0.6' : '0.7'
          }}
        >
          {/* Light overlay for text contrast */}
          <div className={`absolute inset-0 ${
            theme === 'dark' 
              ? 'bg-gradient-to-b from-black/30 via-black/40 to-black/50' 
              : 'bg-gradient-to-b from-white/30 via-white/40 to-white/50'
          }`}></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className={`text-4xl md:text-5xl font-black mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              Built with Modern Technology
            </h2>
            <p className={`text-xl ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
              Leveraging the best tools and frameworks for maximum performance
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {technologies.map((tech, index) => (
              <div 
                key={index}
                className={`border rounded-xl p-6 text-center hover:border-red-600 hover:shadow-neon-red transform hover:-translate-y-1 transition-all duration-300 group backdrop-blur-md ${
                  theme === 'dark' ? 'bg-black/60 border-gray-800' : 'bg-white/90 border-gray-200'
                }`}
              >
                <div className="text-4xl mb-3">{tech.icon}</div>
                <h3 className={`font-bold mb-1 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{tech.name}</h3>
                <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>{tech.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-red-600 to-red-800 rounded-3xl p-12 md:p-16 shadow-neon-red-lg relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20"></div>
            <div className="relative z-10">
              <FiAward className="text-6xl text-white mx-auto mb-6 animate-float" />
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                Ready to Transform Your Workflow?
              </h2>
              <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
                Join thousands of teams already using ProjectAI to build better products faster
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center space-x-3 bg-black text-white font-bold py-5 px-12 rounded-xl shadow-2xl hover:shadow-neon-red transform hover:scale-105 transition-all duration-300 text-lg"
                >
                  <span>Get Started for Free</span>
                  <FiArrowRight className="text-xl" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center space-x-3 bg-white/10 backdrop-blur-sm border-2 border-white text-white font-bold py-5 px-12 rounded-xl hover:bg-white/20 transition-all duration-300 text-lg"
                >
                  <FiDownload />
                  <span>View Documentation</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`border-t py-16 px-4 ${
        theme === 'dark' ? 'bg-dark-surface border-dark-border' : 'bg-gray-50 border-gray-200'
      }`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-5 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-red-600 to-red-800 rounded-lg flex items-center justify-center">
                  <span className="text-white font-black">PM</span>
                </div>
                <span className="text-xl font-black bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">ProjectAI</span>
              </div>
              <p className={`text-sm mb-6 max-w-xs ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                AI-powered project management for modern teams. Build better products, faster.
              </p>
              <div className="flex space-x-4">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={`w-10 h-10 border rounded-lg flex items-center justify-center hover:border-red-600 hover:shadow-neon-red transition-all ${
                  theme === 'dark' ? 'bg-dark-card border-dark-border' : 'bg-white border-gray-200'
                }`}>
                  <FiGithub className={theme === 'dark' ? 'text-gray-400 hover:text-red-400' : 'text-gray-600 hover:text-red-600'} />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={`w-10 h-10 border rounded-lg flex items-center justify-center hover:border-red-600 hover:shadow-neon-red transition-all ${
                  theme === 'dark' ? 'bg-dark-card border-dark-border' : 'bg-white border-gray-200'
                }`}>
                  <FiTwitter className={theme === 'dark' ? 'text-gray-400 hover:text-red-400' : 'text-gray-600 hover:text-red-600'} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={`w-10 h-10 border rounded-lg flex items-center justify-center hover:border-red-600 hover:shadow-neon-red transition-all ${
                  theme === 'dark' ? 'bg-dark-card border-dark-border' : 'bg-white border-gray-200'
                }`}>
                  <FiLinkedin className={theme === 'dark' ? 'text-gray-400 hover:text-red-400' : 'text-gray-600 hover:text-red-600'} />
                </a>
              </div>
            </div>
            <div>
              <h3 className={`font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Product</h3>
              <ul className={`space-y-2 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                <li><Link to="/features" className="hover:text-red-500 transition-colors">Features</Link></li>
                <li><Link to="/pricing" className="hover:text-red-500 transition-colors">Pricing</Link></li>
                <li><Link to="/demo" className="hover:text-red-500 transition-colors">Demo</Link></li>
                <li><Link to="/roadmap" className="hover:text-red-500 transition-colors">Roadmap</Link></li>
              </ul>
            </div>
            <div>
              <h3 className={`font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Company</h3>
              <ul className={`space-y-2 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                <li><Link to="/about" className="hover:text-red-500 transition-colors">About</Link></li>
                <li><Link to="/blog" className="hover:text-red-500 transition-colors">Blog</Link></li>
                <li><Link to="/careers" className="hover:text-red-500 transition-colors">Careers</Link></li>
                <li><Link to="/contact" className="hover:text-red-500 transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className={`font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Resources</h3>
              <ul className={`space-y-2 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                <li><Link to="/docs" className="hover:text-red-500 transition-colors">Documentation</Link></li>
                <li><Link to="/api" className="hover:text-red-500 transition-colors">API</Link></li>
                <li><Link to="/support" className="hover:text-red-500 transition-colors">Support</Link></li>
                <li><Link to="/community" className="hover:text-red-500 transition-colors">Community</Link></li>
              </ul>
            </div>
          </div>
          
          {/* Newsletter */}
          <div className="border-t pt-8 mb-8 border-dark-border">
            <div className="max-w-md mx-auto text-center">
              <h3 className={`font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Stay Updated</h3>
              <p className={`text-sm mb-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Subscribe to our newsletter for updates and tips</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className={`flex-1 px-4 py-3 border rounded-xl placeholder-gray-500 focus:outline-none focus:border-red-600 ${
                    theme === 'dark' ? 'bg-dark-card border-dark-border text-white' : 'bg-white border-gray-200 text-gray-900'
                  }`}
                />
                <button className="bg-gradient-to-r from-red-600 to-red-800 text-white font-bold px-6 py-3 rounded-xl hover:shadow-neon-red transition-all">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-dark-border pt-8 text-center">
            <p className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              © 2026 ProjectAI. Made with <FiHeart className="inline text-red-500" /> using React, Node.js, MongoDB & Groq AI
            </p>
            <div className={`mt-4 flex justify-center space-x-6 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              <Link to="/privacy" className="hover:text-red-500 transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-red-500 transition-colors">Terms of Service</Link>
              <Link to="/cookies" className="hover:text-red-500 transition-colors">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
