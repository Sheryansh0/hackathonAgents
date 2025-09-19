import React, { useState, useEffect } from "react";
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
  Mail,
  Brain,
  Search,
  FileText,
  CheckCircle,
  XCircle,
  Loader2,
  Star,
  TrendingUp,
  Users,
  Award,
  Zap,
  Globe,
  Clock,
  User,
} from "lucide-react";

const NewsletterGeneratorPage = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    interest: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("interest", formData.interest);

      const response = await fetch(
        "https://shikardhawan.app.n8n.cloud/webhook-test/204234f9-a83a-4885-bf6d-a5381f8ae690",
        {
          method: "POST",
          body: formDataToSend,
        }
      );

      if (response.ok) {
        // Since n8n workflow is working, treat successful response as success
        setResult({
          success: true,
          message: `Newsletter subscription created successfully! You'll receive your first personalized newsletter about "${formData.interest}" shortly at ${formData.email}`,
          details: {
            subscribedTo: formData.interest,
            email: formData.email,
            frequency: "Daily",
            nextDelivery: "Within 24 hours",
          },
        });
      } else {
        throw new Error("Failed to create newsletter subscription");
      }
    } catch (error) {
      console.error("Error:", error);
      setResult({
        success: false,
        error: "Error creating newsletter subscription. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const topicSuggestions = [
    "Artificial Intelligence",
    "Web Development",
    "Cryptocurrency",
    "Climate Change",
    "Space Technology",
    "Healthcare Innovation",
    "Startup News",
    "Digital Marketing",
    "Cybersecurity",
    "Renewable Energy",
  ];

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
              onClick={() => navigate("/agents")}
              className="text-slate-300 hover:text-white hover:bg-slate-800 transition-colors duration-300"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Agents
            </Button>

            <div className="h-8 w-px bg-slate-600"></div>

            <div>
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-3 rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 shadow-lg">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-400 via-red-400 to-orange-600 bg-clip-text text-transparent">
                    AI Newsletter Generator
                  </h1>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mt-2">
                    Active & Ready
                  </Badge>
                </div>
              </div>
              <p className="text-slate-400 text-lg">
                Get personalized daily newsletters on any topic delivered
                straight to your inbox
              </p>
            </div>
          </div>
        </header>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form Section */}
          <div
            className={`transform transition-all duration-1000 delay-300 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "-translate-x-20 opacity-0"
            }`}
          >
            <Card className="bg-slate-800/50 border-slate-700 shadow-2xl">
              <CardHeader className="pb-6">
                <CardTitle className="text-2xl text-white flex items-center">
                  <Brain className="w-6 h-6 mr-3 text-orange-400" />
                  Subscribe to Newsletter
                </CardTitle>
                <CardDescription className="text-slate-300">
                  Enter your details to receive personalized AI-generated
                  newsletters on your favorite topics
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Input */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        className="w-full pl-12 pr-4 py-4 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                        required
                      />
                    </div>
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your.email@example.com"
                        className="w-full pl-12 pr-4 py-4 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300"
                        required
                      />
                    </div>
                  </div>

                  {/* Interest/Topic Input */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">
                      Topic of Interest *
                    </label>
                    <div className="relative">
                      <Search className="absolute left-3 top-4 text-slate-400 w-5 h-5" />
                      <textarea
                        name="interest"
                        value={formData.interest}
                        onChange={handleInputChange}
                        placeholder="e.g., Artificial Intelligence, Climate Change, Space Technology, etc."
                        className="w-full pl-12 pr-4 py-4 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-300 min-h-[100px] resize-vertical"
                        required
                      />
                    </div>
                    <p className="text-xs text-slate-500 mt-2">
                      Be specific for better results. You can mention multiple
                      topics separated by commas.
                    </p>
                  </div>

                  {/* Topic Suggestions */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-3">
                      Popular Topics
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {topicSuggestions.map((topic, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({
                              ...prev,
                              interest: topic,
                            }))
                          }
                          className="px-3 py-1 bg-slate-700/50 border border-slate-600 rounded-full text-xs text-slate-300 hover:bg-orange-500/20 hover:border-orange-500/30 hover:text-orange-300 transition-all duration-300"
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={
                      isLoading ||
                      !formData.name.trim() ||
                      !formData.email.trim() ||
                      !formData.interest.trim()
                    }
                    className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Creating Newsletter...
                      </>
                    ) : (
                      <>
                        <Zap className="w-5 h-5 mr-2" />
                        Create My Newsletter
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Results/Info Section */}
          <div
            className={`transform transition-all duration-1000 delay-500 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "translate-x-20 opacity-0"
            }`}
          >
            {result ? (
              <Card className="bg-slate-800/50 border-slate-700 shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-2xl text-white flex items-center">
                    {result.success ? (
                      <>
                        <CheckCircle className="w-6 h-6 mr-3 text-green-400" />
                        Newsletter Created Successfully!
                      </>
                    ) : (
                      <>
                        <XCircle className="w-6 h-6 mr-3 text-red-400" />
                        Subscription Failed
                      </>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {result.success ? (
                    <div className="space-y-4">
                      <p className="text-slate-200">{result.message}</p>

                      {result.details && (
                        <div className="space-y-3">
                          <div className="bg-slate-700/50 p-4 rounded-lg border border-slate-600">
                            <h4 className="text-sm font-semibold text-slate-300 mb-3">
                              Subscription Details:
                            </h4>
                            <div className="grid grid-cols-2 gap-3 text-sm">
                              <div>
                                <span className="text-slate-400">Topic:</span>
                                <p className="text-white font-medium">
                                  {result.details.subscribedTo}
                                </p>
                              </div>
                              <div>
                                <span className="text-slate-400">Email:</span>
                                <p className="text-white font-medium">
                                  {result.details.email}
                                </p>
                              </div>
                              <div>
                                <span className="text-slate-400">
                                  Frequency:
                                </span>
                                <p className="text-white font-medium">
                                  {result.details.frequency}
                                </p>
                              </div>
                              <div>
                                <span className="text-slate-400">
                                  Next Delivery:
                                </span>
                                <p className="text-white font-medium">
                                  {result.details.nextDelivery}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-red-400">{result.error}</p>
                  )}
                </CardContent>
              </Card>
            ) : (
              <Card className="bg-slate-800/50 border-slate-700 shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-2xl text-white flex items-center">
                    <Award className="w-6 h-6 mr-3 text-orange-400" />
                    How It Works
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid gap-4">
                      {[
                        {
                          icon: Search,
                          title: "AI Research",
                          desc: "Tavily AI searches for the latest news and trends on your topic",
                        },
                        {
                          icon: Brain,
                          title: "Content Planning",
                          desc: "Google Gemini AI creates a structured newsletter outline",
                        },
                        {
                          icon: FileText,
                          title: "Section Writing",
                          desc: "AI generates engaging, well-sourced content sections",
                        },
                        {
                          icon: Mail,
                          title: "Email Delivery",
                          desc: "Professionally formatted newsletter delivered to your inbox",
                        },
                      ].map((step, index) => (
                        <div
                          key={index}
                          className="flex items-start space-x-3 p-3 bg-slate-700/30 rounded-lg border border-slate-600/50"
                        >
                          <div className="p-2 bg-orange-500/20 rounded-lg border border-orange-500/30">
                            <step.icon className="w-4 h-4 text-orange-400" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-white text-sm">
                              {step.title}
                            </h4>
                            <p className="text-slate-300 text-xs mt-1">
                              {step.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 p-4 bg-orange-500/10 rounded-lg border border-orange-500/30">
                      <div className="flex items-center space-x-2 mb-2">
                        <Star className="w-4 h-4 text-yellow-400" />
                        <span className="text-sm font-semibold text-yellow-400">
                          What You Get
                        </span>
                      </div>
                      <ul className="text-slate-300 text-sm space-y-1">
                        <li>• Personalized newsletter content</li>
                        <li>• Latest trends and insights</li>
                        <li>• Cited sources and references</li>
                        <li>• Professional HTML formatting</li>
                        <li>• Daily delivery to your inbox</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Features Grid */}
        <div
          className={`mt-16 transform transition-all duration-1000 delay-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
          }`}
        >
          <h2 className="text-3xl font-bold text-center text-white mb-8">
            Advanced Newsletter Automation Features
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Brain,
                title: "AI Research Engine",
                desc: "Tavily AI scours the web for the latest news and insights",
                color: "from-purple-500 to-purple-700",
              },
              {
                icon: Globe,
                title: "Multi-Source Analysis",
                desc: "Aggregates information from diverse, credible sources",
                color: "from-blue-500 to-blue-700",
              },
              {
                icon: Clock,
                title: "Daily Automation",
                desc: "Consistent delivery schedule with fresh content daily",
                color: "from-green-500 to-green-700",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="bg-slate-800/50 border-slate-700 hover:border-orange-500/50 transition-all duration-300 group cursor-pointer"
              >
                <CardHeader className="text-center">
                  <div
                    className={`mx-auto p-4 rounded-xl bg-gradient-to-br ${feature.color} w-16 h-16 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl text-white group-hover:text-orange-300 transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-slate-300">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsletterGeneratorPage;
