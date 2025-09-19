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
  MessageSquare,
  Brain,
  Image,
  Share,
  CheckCircle,
  XCircle,
  Loader2,
  Star,
  TrendingUp,
  Award,
  Zap,
  Hash,
  FileText,
} from "lucide-react";

const LinkedInPostGeneratorPage = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    topic: "",
    tone: "professional",
    includeHashtags: true,
    includeImage: true,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("topic", formData.topic);
      formDataToSend.append("tone", formData.tone);
      formDataToSend.append("includeHashtags", formData.includeHashtags);
      formDataToSend.append("includeImage", formData.includeImage);

      const response = await fetch(
        "http://localhost:5678/webhook-test/12569fce-7638-4320-a498-5062d11247da",
        {
          method: "POST",
          body: formDataToSend,
        }
      );

      if (response.ok) {
        const data = await response.json();
        // n8n webhook successful - format the response for our UI
        setResult({
          success: true,
          content:
            data.content ||
            data.post ||
            data.text ||
            "LinkedIn post generated successfully!",
          imageUrl: data.imageUrl || data.image,
          postUrl: data.postUrl || data.linkedinUrl || data.url,
          message:
            "Your LinkedIn post has been generated and published successfully!",
          rawData: data, // Store the raw response for debugging
        });
      } else {
        throw new Error("Failed to generate LinkedIn post");
      }
    } catch (error) {
      console.error("Error:", error);
      setResult({
        success: false,
        error: "Error generating LinkedIn post. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const toneOptions = [
    { value: "professional", label: "Professional" },
    { value: "casual", label: "Casual" },
    { value: "inspirational", label: "Inspirational" },
    { value: "educational", label: "Educational" },
    { value: "humorous", label: "Humorous" },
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
                <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg">
                  <MessageSquare className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-600 bg-clip-text text-transparent">
                    LinkedIn Post Generator
                  </h1>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mt-2">
                    Active & Ready
                  </Badge>
                </div>
              </div>
              <p className="text-slate-400 text-lg">
                Create engaging LinkedIn posts with AI-generated content and
                custom images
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
                  <Brain className="w-6 h-6 mr-3 text-blue-400" />
                  Generate LinkedIn Post
                </CardTitle>
                <CardDescription className="text-slate-300">
                  Enter your topic and preferences to create an engaging
                  LinkedIn post
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Topic Input */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">
                      Post Topic *
                    </label>
                    <textarea
                      name="topic"
                      value={formData.topic}
                      onChange={handleInputChange}
                      placeholder="e.g., The importance of AI in modern business, Career tips for developers, etc."
                      className="w-full p-4 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 min-h-[120px] resize-vertical"
                      required
                    />
                  </div>

                  {/* Tone Selection */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">
                      Post Tone
                    </label>
                    <select
                      name="tone"
                      value={formData.tone}
                      onChange={handleInputChange}
                      className="w-full p-4 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                    >
                      {toneOptions.map((option) => (
                        <option
                          key={option.value}
                          value={option.value}
                          className="bg-slate-800"
                        >
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Options */}
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        id="includeHashtags"
                        name="includeHashtags"
                        checked={formData.includeHashtags}
                        onChange={handleInputChange}
                        className="w-5 h-5 rounded border-slate-600 bg-slate-700 text-blue-500 focus:ring-blue-500 focus:ring-2"
                      />
                      <label
                        htmlFor="includeHashtags"
                        className="text-slate-300 flex items-center"
                      >
                        <Hash className="w-4 h-4 mr-2 text-blue-400" />
                        Include relevant hashtags
                      </label>
                    </div>

                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        id="includeImage"
                        name="includeImage"
                        checked={formData.includeImage}
                        onChange={handleInputChange}
                        className="w-5 h-5 rounded border-slate-600 bg-slate-700 text-blue-500 focus:ring-blue-500 focus:ring-2"
                      />
                      <label
                        htmlFor="includeImage"
                        className="text-slate-300 flex items-center"
                      >
                        <Image className="w-4 h-4 mr-2 text-blue-400" />
                        Generate custom image
                      </label>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isLoading || !formData.topic.trim()}
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Generating Post...
                      </>
                    ) : (
                      <>
                        <Zap className="w-5 h-5 mr-2" />
                        Generate & Post to LinkedIn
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
                        Post Generated Successfully!
                      </>
                    ) : (
                      <>
                        <XCircle className="w-6 h-6 mr-3 text-red-400" />
                        Generation Failed
                      </>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {result.success ? (
                    <div className="space-y-4">
                      {result.message && (
                        <div className="bg-green-500/10 p-4 rounded-lg border border-green-500/30">
                          <p className="text-green-400 font-medium">
                            {result.message}
                          </p>
                        </div>
                      )}

                      {result.content && (
                        <div>
                          <h4 className="text-sm font-semibold text-slate-300 mb-2">
                            Generated Content:
                          </h4>
                          <div className="bg-slate-700/50 p-4 rounded-lg border border-slate-600">
                            <p className="text-slate-200 whitespace-pre-wrap">
                              {result.content}
                            </p>
                          </div>
                        </div>
                      )}

                      {result.imageUrl && (
                        <div>
                          <h4 className="text-sm font-semibold text-slate-300 mb-2">
                            Generated Image:
                          </h4>
                          <img
                            src={result.imageUrl}
                            alt="Generated"
                            className="w-full rounded-lg border border-slate-600"
                          />
                        </div>
                      )}

                      {result.postUrl && (
                        <div>
                          <h4 className="text-sm font-semibold text-slate-300 mb-2">
                            LinkedIn Post:
                          </h4>
                          <a
                            href={result.postUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:text-blue-300 underline"
                          >
                            View on LinkedIn
                          </a>
                        </div>
                      )}

                      {!result.content &&
                        !result.imageUrl &&
                        !result.postUrl &&
                        result.rawData && (
                          <div>
                            <h4 className="text-sm font-semibold text-slate-300 mb-2">
                              Workflow Response:
                            </h4>
                            <div className="bg-slate-700/50 p-4 rounded-lg border border-slate-600">
                              <pre className="text-slate-200 text-xs overflow-x-auto">
                                {JSON.stringify(result.rawData, null, 2)}
                              </pre>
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
                    <Award className="w-6 h-6 mr-3 text-blue-400" />
                    How It Works
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid gap-4">
                      {[
                        {
                          icon: FileText,
                          title: "Topic Analysis",
                          desc: "AI analyzes your topic and generates relevant content ideas",
                        },
                        {
                          icon: Brain,
                          title: "Content Generation",
                          desc: "Creates engaging, professional LinkedIn post content",
                        },
                        {
                          icon: Image,
                          title: "Image Creation",
                          desc: "Generates custom visuals to accompany your post",
                        },
                        {
                          icon: Share,
                          title: "Auto Publishing",
                          desc: "Automatically publishes to your LinkedIn profile",
                        },
                      ].map((step, index) => (
                        <div
                          key={index}
                          className="flex items-start space-x-3 p-3 bg-slate-700/30 rounded-lg border border-slate-600/50"
                        >
                          <div className="p-2 bg-blue-500/20 rounded-lg border border-blue-500/30">
                            <step.icon className="w-4 h-4 text-blue-400" />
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

                    <div className="mt-6 p-4 bg-blue-500/10 rounded-lg border border-blue-500/30">
                      <div className="flex items-center space-x-2 mb-2">
                        <Star className="w-4 h-4 text-yellow-400" />
                        <span className="text-sm font-semibold text-yellow-400">
                          Pro Tip
                        </span>
                      </div>
                      <p className="text-slate-300 text-sm">
                        Be specific with your topic for better results. Include
                        target audience, key points, or call-to-action for more
                        engaging content.
                      </p>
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
            Powerful LinkedIn Automation Features
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Brain,
                title: "AI Content Engine",
                desc: "Advanced AI creates engaging, platform-optimized content",
                color: "from-purple-500 to-purple-700",
              },
              {
                icon: Image,
                title: "Dynamic Visuals",
                desc: "Automatically generates relevant images for your posts",
                color: "from-blue-500 to-blue-700",
              },
              {
                icon: TrendingUp,
                title: "Engagement Optimization",
                desc: "Content optimized for maximum LinkedIn engagement",
                color: "from-green-500 to-green-700",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="bg-slate-800/50 border-slate-700 hover:border-blue-500/50 transition-all duration-300 group cursor-pointer"
              >
                <CardHeader className="text-center">
                  <div
                    className={`mx-auto p-4 rounded-xl bg-gradient-to-br ${feature.color} w-16 h-16 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl text-white group-hover:text-blue-300 transition-colors duration-300">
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

export default LinkedInPostGeneratorPage;
