import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { FiCheckCircle, FiTrello, FiCpu, FiUsers, FiZap, FiTarget, FiArrowRight, FiGithub, FiTwitter, FiLinkedin, FiSun, FiMoon } from 'react-icons/fi';

const Landing = () => {
  const { theme, toggleTheme } = useTheme();
  const features = [
    {
      icon: FiTrello,
      title: 'Kanban Board',
      description: 'Visualize your workflow with intuitive drag-and-drop kanban boards. Track tasks from start to finish.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: FiCpu,
      title: 'AI Assistant',
      description: 'Powered by Groq AI to generate tasks, analyze sprints, detect blockers, and provide smart suggestions.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: FiUsers,
      title: 'Team Collaboration',
      description: 'Real-time updates with Socket.io. Collaborate seamlessly with your team members.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: FiZap,
      title: 'Real-time Updates',
      description: 'See changes instantly as your team works. No refresh needed with live WebSocket connections.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: FiTarget,
      title: 'Project Management',
      description: 'Create unlimited projects, organize tasks by priority, status, and assignees.',
      color: 'from-red-500 to-rose-500'
    },
    {
      icon: FiCheckCircle,
      title: 'Task Tracking',
      description: 'Monitor progress with detailed task cards, comments, attachments, and due dates.',
      color: 'from-indigo-500 to-violet-500'
    }
  ];

  const stats = [
    { number: '100%', label: 'Free & Open Source' },
    { number: 'AI', label: 'Powered Intelligence' },
    { number: '∞', label: 'Unlimited Projects' },
    { number: '24/7', label: 'Available' }
  ];

  return (
    <div className="min-h-screen">
      {/* Header/Navigation */}
      <nav className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg sticky top-0 z-50 border-b border-gray-200 dark:border-slate-700 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-black text-lg">PM</span>
              </div>
              <span className="text-xl font-black bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                ProjectAI
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:bg-gray-200 dark:hover:bg-slate-700 transition-all"
              >
                {theme === 'dark' ? (
                  <FiSun className="text-xl text-yellow-400" />
                ) : (
                  <FiMoon className="text-xl text-indigo-600" />
                )}
              </button>
              <Link
                to="/login"
                className="text-gray-700 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white font-semibold transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-2 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500 dark:bg-blue-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-30 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500 dark:bg-purple-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500 dark:bg-indigo-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-30 animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 fade-in">
            <div className="inline-flex items-center space-x-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg mb-6 border border-gray-200 dark:border-slate-700">
              <span className="animate-pulse">🚀</span>
              <span className="text-sm font-semibold text-gray-700 dark:text-slate-200">AI-Powered Project Management</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 dark:text-white mb-6 leading-tight">
              Manage Projects
              <br />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                Smarter & Faster
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 dark:text-slate-300 mb-8 max-w-3xl mx-auto">
              The next-generation project management tool combining Kanban boards with AI intelligence. 
              Organize, collaborate, and accelerate your workflow.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/register"
                className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 px-8 rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 flex items-center space-x-2"
              >
                <span>Start Free Today</span>
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/login"
                className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm text-gray-900 dark:text-white font-bold py-4 px-8 rounded-xl border-2 border-gray-300 dark:border-slate-700 hover:bg-white/70 dark:hover:bg-slate-800 transition-all duration-300"
              >
                View Demo
              </Link>
            </div>

            <p className="text-gray-500 dark:text-slate-400 text-sm mt-6">
              ✨ No credit card required • 🚀 Get started in seconds • 💎 100% Free
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-gray-200 dark:border-slate-700 rounded-2xl p-6 text-center transform hover:scale-105 transition-transform duration-300">
                <div className="text-4xl font-black bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 dark:text-slate-300 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-gray-600 dark:text-slate-300 max-w-2xl mx-auto">
              Everything you need to manage projects effectively, all in one place
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-gray-200 dark:border-slate-700 rounded-2xl p-8 hover:shadow-2xl hover:border-gray-300 dark:hover:border-slate-600 transform hover:-translate-y-2 transition-all duration-300 group"
                >
                  <div className={`w-14 h-14 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="text-white text-2xl" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-slate-300 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-5xl mx-auto bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-gray-200 dark:border-slate-700 rounded-3xl p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white mb-4">
            Built with Modern Technology
          </h2>
          <p className="text-gray-600 dark:text-slate-300 mb-8 text-lg">
            Powered by industry-leading frameworks and AI
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {['React.js', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Groq AI', 'Tailwind CSS'].map((tech) => (
              <span
                key={tech}
                className="px-6 py-3 bg-gray-100 dark:bg-slate-700/50 text-gray-800 dark:text-slate-200 font-bold rounded-xl border-2 border-gray-300 dark:border-slate-600 hover:border-blue-500 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-gray-200 dark:border-slate-700 rounded-3xl p-12">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-6">
              Ready to boost your productivity?
            </h2>
            <p className="text-xl text-gray-600 dark:text-slate-300 mb-8">
              Join thousands of teams already using ProjectAI to manage their work smarter.
            </p>
            <Link
              to="/register"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 px-8 rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300"
            >
              <span>Get Started Free</span>
              <FiArrowRight className="text-xl" />
            </Link>
            <p className="text-gray-500 dark:text-slate-400 text-sm mt-4">
              No credit card required • Free forever
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-gray-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-black text-lg">PM</span>
              </div>
              <span className="text-xl font-black text-gray-900 dark:text-white">
                ProjectAI
              </span>
            </div>
            
            <div className="flex space-x-6 mb-4 md:mb-0">
              <a href="#" className="text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                <FiGithub className="text-2xl" />
              </a>
              <a href="#" className="text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                <FiTwitter className="text-2xl" />
              </a>
              <a href="#" className="text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                <FiLinkedin className="text-2xl" />
              </a>
            </div>
            
            <p className="text-gray-500 dark:text-slate-400 text-sm">
              © 2026 ProjectAI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(20px, -20px) scale(1.1);
          }
          50% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          75% {
            transform: translate(20px, 20px) scale(1.05);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
};

export default Landing;
