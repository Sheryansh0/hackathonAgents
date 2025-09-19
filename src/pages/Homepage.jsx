import React, { useEffect, useState } from "react";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router-dom";
import {
  Bot,
  Sparkles,
  Zap,
  Brain,
  Target,
  ArrowRight,
  ChevronDown,
  FileText,
  Users,
} from "lucide-react";

const Homepage = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const floatingElements = Array.from({ length: 6 }, (_, i) => ({
    id: i,
    delay: i * 0.5,
    duration: 3 + i * 0.5,
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden relative">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:50px_50px] animate-pulse"></div>
      </div>

      {/* Floating Elements */}
      {floatingElements.map((element) => (
        <div
          key={element.id}
          className="absolute opacity-30"
          style={{
            left: `${10 + element.id * 15}%`,
            top: `${20 + element.id * 10}%`,
            animationDelay: `${element.delay}s`,
            animationDuration: `${element.duration}s`,
          }}
        >
          <div className="animate-bounce">
            <Sparkles className="w-4 h-4 text-blue-400" />
          </div>
        </div>
      ))}

      <div className="relative z-10 container mx-auto px-6 lg:px-12">
        {/* Header */}
        <header className="pt-8 pb-4">
          <div className="flex justify-between items-center">
            <div
              className={`transform transition-all duration-1000 ${
                isVisible
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-10 opacity-0"
              }`}
            >
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-blue-600 bg-clip-text text-transparent">
                CareerSync
              </h1>
            </div>
            <div className="flex-1 flex justify-center">
              <div
                className={`transform transition-all duration-1000 delay-200 ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "-translate-y-10 opacity-0"
                }`}
              >
                <div className="relative">
                  <span className="text-2xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent tracking-wide">
                    Career & Job Automation
                  </span>
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 rounded-full opacity-60"></div>
                </div>
              </div>
            </div>
            <div className="w-48"></div> {/* Spacer for balance */}
          </div>
        </header>

        {/* Main Content */}
        <main className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh] pt-12">
          {/* Left Side - Content */}
          <div className="space-y-12">
            <div
              className={`transform transition-all duration-1000 delay-300 ${
                isVisible
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-20 opacity-0"
              }`}
            >
              <blockquote className="text-2xl lg:text-3xl font-light leading-relaxed text-slate-200 mb-8 italic">
                "The future belongs to organizations that can harness the power
                of AI agents to transform how we discover, apply, and succeed in
                our careers."
              </blockquote>
              <cite className="text-slate-400 text-lg">
                — The Age of Intelligent Automation
              </cite>
            </div>

            <div
              className={`transform transition-all duration-1000 delay-500 ${
                isVisible
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-20 opacity-0"
              }`}
            >
              <p className="text-xl text-slate-300 leading-relaxed mb-12">
                Experience the next generation of career automation with our
                intelligent AI agents. Streamline your job search, optimize
                applications, and accelerate your professional growth.
              </p>

              <Button
                onClick={() => navigate("/agents")}
                size="lg"
                className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                Explore Our Agents
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
            </div>
          </div>

          {/* Right Side - Advanced AI Animation */}
          <div
            className={`transform transition-all duration-1000 delay-700 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "translate-x-20 opacity-0"
            }`}
          >
            <div className="relative flex items-center justify-center h-96">
              {/* 3D AI Processing Core */}
              <div className="relative">
                {/* Central AI Core with 3D effect */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30">
                  <div className="relative">
                    {/* Core Sphere */}
                    <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-2xl relative overflow-hidden">
                      <div
                        className="absolute inset-0 bg-gradient-to-br from-transparent via-white/20 to-transparent rounded-full animate-spin"
                        style={{ animationDuration: "8s" }}
                      ></div>
                      <Brain className="w-12 h-12 text-white z-10 animate-pulse" />
                    </div>

                    {/* Rotating Ring */}
                    <div
                      className="absolute inset-0 border-2 border-cyan-400/50 rounded-full animate-spin"
                      style={{ animationDuration: "6s" }}
                    >
                      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-cyan-400 rounded-full"></div>
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-purple-400 rounded-full"></div>
                    </div>
                  </div>
                </div>

                {/* Data Processing Streams */}
                {Array.from({ length: 12 }).map((_, i) => {
                  const angle = (i * 30 * Math.PI) / 180;
                  const radius = 150;
                  const x = Math.cos(angle) * radius;
                  const y = Math.sin(angle) * radius;

                  return (
                    <div key={i}>
                      {/* Data Stream Line */}
                      <div
                        className="absolute bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent h-0.5 rounded-full"
                        style={{
                          left: "50%",
                          top: "50%",
                          width: `${radius}px`,
                          transformOrigin: "0 50%",
                          transform: `translate(0, -0.25px) rotate(${
                            i * 30
                          }deg)`,
                          animation: `pulse 3s ease-in-out infinite`,
                          animationDelay: `${i * 0.25}s`,
                        }}
                      />

                      {/* Data Node */}
                      <div
                        className="absolute w-8 h-8 bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center shadow-lg border border-cyan-400/30"
                        style={{
                          left: "50%",
                          top: "50%",
                          transform: `translate(${x - 16}px, ${y - 16}px)`,
                          animation: `float 4s ease-in-out infinite`,
                          animationDelay: `${i * 0.1}s`,
                        }}
                      >
                        <div
                          className="w-2 h-2 bg-cyan-400 rounded-full animate-ping"
                          style={{ animationDelay: `${i * 0.2}s` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}

                {/* AI Agent Satellites */}
                {[
                  {
                    Icon: Bot,
                    angle: 0,
                    distance: 200,
                    color: "from-emerald-500 to-teal-600",
                    name: "Process",
                  },
                  {
                    Icon: Target,
                    angle: 60,
                    distance: 180,
                    color: "from-rose-500 to-pink-600",
                    name: "Analyze",
                  },
                  {
                    Icon: Zap,
                    angle: 120,
                    distance: 220,
                    color: "from-amber-500 to-orange-600",
                    name: "Execute",
                  },
                  {
                    Icon: Sparkles,
                    angle: 180,
                    distance: 190,
                    color: "from-indigo-500 to-purple-600",
                    name: "Learn",
                  },
                  {
                    Icon: FileText,
                    angle: 240,
                    distance: 210,
                    color: "from-cyan-500 to-blue-600",
                    name: "Document",
                  },
                  {
                    Icon: Users,
                    angle: 300,
                    distance: 185,
                    color: "from-violet-500 to-purple-600",
                    name: "Connect",
                  },
                ].map(({ Icon, angle, distance, color, name }, index) => {
                  const radian = (angle * Math.PI) / 180;
                  const x = Math.cos(radian) * distance;
                  const y = Math.sin(radian) * distance;

                  return (
                    <div key={index}>
                      {/* Agent Container */}
                      <div
                        className="absolute group cursor-pointer"
                        style={{
                          left: "50%",
                          top: "50%",
                          transform: `translate(${x - 24}px, ${y - 24}px)`,
                          animation: `orbit 20s linear infinite`,
                          animationDelay: `${index * -3.33}s`,
                        }}
                      >
                        <div
                          className={`w-12 h-12 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center shadow-xl border border-white/20 group-hover:scale-125 transition-all duration-300 relative overflow-hidden`}
                        >
                          <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                          <Icon className="w-6 h-6 text-white z-10" />
                        </div>

                        {/* Agent Label */}
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="bg-slate-800/90 text-white text-xs px-2 py-1 rounded backdrop-blur-sm border border-slate-600/50">
                            {name}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Quantum Field Effect */}
                <div className="absolute inset-0 pointer-events-none">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1 h-1 bg-blue-400/60 rounded-full"
                      style={{
                        left: `${20 + Math.random() * 60}%`,
                        top: `${20 + Math.random() * 60}%`,
                        animation: `twinkle 3s ease-in-out infinite`,
                        animationDelay: `${Math.random() * 3}s`,
                      }}
                    />
                  ))}
                </div>

                {/* Energy Rings */}
                {Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute border border-cyan-400/20 rounded-full pointer-events-none"
                    style={{
                      left: "50%",
                      top: "50%",
                      width: `${300 + i * 60}px`,
                      height: `${300 + i * 60}px`,
                      transform: "translate(-50%, -50%)",
                      animation: `pulse-ring 4s ease-in-out infinite`,
                      animationDelay: `${i * 1.33}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </main>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-slate-400" />
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          from {
            transform: rotate(0deg) translateX(120px) rotate(0deg);
          }
          to {
            transform: rotate(360deg) translateX(120px) rotate(-360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default Homepage;
