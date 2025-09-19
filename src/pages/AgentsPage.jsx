import React, { useEffect, useState } from "react";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Bot,
  FileText,
  Users,
  TrendingUp,
  Search,
  Mail,
  Calendar,
  MessageSquare,
  Target,
  BarChart3,
  Briefcase,
  User,
  Globe,
  Zap,
  ArrowRight,
} from "lucide-react";
import { mockAgents } from "../data/mockData";

const AgentsPage = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const getIcon = (iconName) => {
    const icons = {
      Bot,
      FileText,
      Users,
      TrendingUp,
      Search,
      Mail,
      Calendar,
      MessageSquare,
      Target,
      BarChart3,
      Briefcase,
      User,
      Globe,
      Zap,
    };
    return icons[iconName] || Bot;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "Beta":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "Coming Soon":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(59,130,246,0.15)_1px,transparent_0)] bg-[size:50px_50px] animate-pulse"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 lg:px-12 py-8">
        {/* Header */}
        <header
          className={`flex items-center mb-16 transform transition-all duration-1000 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "-translate-y-10 opacity-0"
          }`}
        >
          <div className="flex items-center space-x-6">
            <Button
              variant="ghost"
              onClick={() => navigate("/")}
              className="text-slate-300 hover:text-white hover:bg-slate-800 transition-colors duration-300"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Home
            </Button>

            <div className="h-8 w-px bg-slate-600"></div>

            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-blue-600 bg-clip-text text-transparent">
                AI Agents
              </h1>
              <p className="text-slate-400 mt-2">
                Discover our intelligent automation workforce
              </p>
            </div>
          </div>
        </header>

        {/* Agents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {mockAgents.map((agent, index) => {
            const IconComponent = getIcon(agent.icon);

            return (
              <Card
                key={agent.id}
                className={`relative overflow-hidden ${
                  agent.id === 1
                    ? "bg-gradient-to-br from-emerald-900/30 to-green-900/30 border-emerald-500/50 shadow-emerald-500/20"
                    : "bg-slate-800/50 border-slate-700"
                } hover:border-blue-500/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 group cursor-pointer ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                }`}
                style={{
                  transitionDelay: `${index * 100}ms`,
                }}
                onMouseEnter={() => setHoveredCard(agent.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Animated Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-blue-800/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Glowing Border Effect */}
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>

                <CardHeader className="relative z-10 pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`p-3 rounded-xl bg-gradient-to-br ${agent.color} transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12`}
                    >
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>

                    <div className="flex flex-col items-end space-y-2">
                      {agent.id === 1 && (
                        <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 text-xs font-medium px-2 py-1">
                          🌟 Featured
                        </Badge>
                      )}
                      {agent.id === 2 && (
                        <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30 text-xs font-medium px-2 py-1">
                          🚀 New
                        </Badge>
                      )}
                      {agent.id === 3 && (
                        <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 text-xs font-medium px-2 py-1">
                          📧 Popular
                        </Badge>
                      )}
                      {agent.id === 4 && (
                        <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30 text-xs font-medium px-2 py-1">
                          💼 Smart
                        </Badge>
                      )}
                      {agent.id === 5 && (
                        <Badge className="bg-red-500/20 text-red-400 border-red-500/30 text-xs font-medium px-2 py-1">
                          📝 Professional
                        </Badge>
                      )}
                      <Badge
                        className={`${getStatusColor(
                          agent.status
                        )} border text-xs font-medium px-2 py-1`}
                      >
                        {agent.status}
                      </Badge>
                    </div>
                  </div>

                  <CardTitle className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors duration-300">
                    {agent.name}
                  </CardTitle>

                  <CardDescription className="text-slate-400 text-sm leading-relaxed">
                    {agent.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="relative z-10 pt-0">
                  <div className="space-y-4">
                    {/* Features */}
                    <div>
                      <h4 className="text-sm font-semibold text-slate-300 mb-2">
                        Key Features
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {agent.features.slice(0, 3).map((feature, idx) => (
                          <Badge
                            key={idx}
                            variant="outline"
                            className="text-xs text-slate-300 border-slate-600 bg-slate-700/50"
                          >
                            {feature}
                          </Badge>
                        ))}
                        {agent.features.length > 3 && (
                          <Badge
                            variant="outline"
                            className="text-xs text-slate-400 border-slate-600 bg-slate-700/30"
                          >
                            +{agent.features.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div className="text-center">
                        <div className="text-lg font-bold text-blue-400">
                          {agent.efficiency}
                        </div>
                        <div className="text-xs text-slate-500">Efficiency</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-purple-400">
                          {agent.usage}
                        </div>
                        <div className="text-xs text-slate-500">Usage</div>
                      </div>
                    </div>

                    {/* Explore Button */}
                    <div className="pt-4">
                      <Button
                        onClick={() => {
                          if (agent.id === 1) {
                            navigate("/agents/resume-screening");
                          } else if (agent.id === 2) {
                            navigate("/agents/linkedin-post-generator");
                          } else if (agent.id === 3) {
                            navigate("/agents/newsletter-generator");
                          } else if (agent.id === 4) {
                            navigate("/agents/job-notification");
                          } else if (agent.id === 5) {
                            navigate("/agents/cover-letter-generator");
                          } else {
                            // For other agents, show coming soon or demo
                            alert("This agent demo is coming soon!");
                          }
                        }}
                        className={`w-full ${
                          agent.id === 1
                            ? "bg-gradient-to-r from-emerald-600/80 to-green-600/80 hover:from-emerald-600 hover:to-green-600"
                            : agent.id === 2
                            ? "bg-gradient-to-r from-blue-600/80 to-cyan-600/80 hover:from-blue-600 hover:to-cyan-600"
                            : agent.id === 3
                            ? "bg-gradient-to-r from-orange-600/80 to-red-600/80 hover:from-orange-600 hover:to-red-600"
                            : agent.id === 4
                            ? "bg-gradient-to-r from-indigo-600/80 to-purple-600/80 hover:from-indigo-600 hover:to-purple-600"
                            : agent.id === 5
                            ? "bg-gradient-to-r from-orange-600/80 to-red-600/80 hover:from-orange-600 hover:to-red-700"
                            : "bg-gradient-to-r from-blue-600/80 to-purple-600/80 hover:from-blue-600 hover:to-purple-600"
                        } text-white border-0 transition-all duration-300 transform hover:scale-105 group`}
                        size="sm"
                      >
                        {agent.id === 1 ||
                        agent.id === 2 ||
                        agent.id === 3 ||
                        agent.id === 4 ||
                        agent.id === 5
                          ? "Try Live Demo"
                          : "Explore Agent"}
                        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                      </Button>
                    </div>
                  </div>
                </CardContent>

                {/* Hover Animation Elements */}
                {hoveredCard === agent.id && (
                  <div className="absolute inset-0 pointer-events-none">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div
                        key={i}
                        className="absolute w-1 h-1 bg-blue-400 rounded-full animate-ping"
                        style={{
                          left: `${20 + i * 30}%`,
                          top: `${30 + i * 20}%`,
                          animationDelay: `${i * 0.3}s`,
                        }}
                      />
                    ))}
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        {/* Footer */}
        <footer
          className={`mt-20 text-center transform transition-all duration-1000 delay-1000 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-flex items-center space-x-4 px-6 py-4 bg-slate-800/50 rounded-full border border-slate-700">
            <Zap className="w-5 h-5 text-yellow-400" />
            <span className="text-slate-300">
              Powered by Advanced AI Technology
            </span>
            <Zap className="w-5 h-5 text-yellow-400" />
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AgentsPage;
