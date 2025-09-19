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
  Briefcase,
  Upload,
  Mail,
  FileText,
  Search,
  Brain,
  CheckCircle,
  XCircle,
  Loader2,
  Star,
  TrendingUp,
  Users,
  Award,
  Zap,
  Target,
  Globe,
} from "lucide-react";

const JobNotificationPage = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    file: null,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [dragActive, setDragActive] = useState(false);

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

  const handleFileChange = (file) => {
    setFormData((prev) => ({
      ...prev,
      file: file,
    }));
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type === "application/pdf") {
        handleFileChange(file);
      } else {
        alert("Please upload a PDF file only.");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("Name", formData.name);
      formDataToSend.append("Email", formData.email);
      formDataToSend.append("File", formData.file);

      const response = await fetch(
        "https://shikardhawan.app.n8n.cloud/webhook-test/dfbd615d-c2a5-4584-916d-ea1b18a83a4f",
        {
          method: "POST",
          body: formDataToSend,
        }
      );

      if (response.ok) {
        // Handle successful response
        setResult({
          success: true,
          message:
            "Your resume has been analyzed successfully! You'll receive personalized job notifications via email shortly.",
          details:
            "Our AI has analyzed your resume, identified suitable job roles, and is now searching for relevant opportunities. Check your email for job notifications.",
        });
      } else {
        throw new Error("Failed to process resume for job notifications");
      }
    } catch (error) {
      console.error("Error:", error);
      setResult({
        success: false,
        error:
          "Error processing resume for job notifications. Please try again.",
      });
    } finally {
      setIsLoading(false);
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
              onClick={() => navigate("/agents")}
              className="text-slate-300 hover:text-white hover:bg-slate-800 transition-colors duration-300"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Agents
            </Button>

            <div className="h-8 w-px bg-slate-600"></div>

            <div>
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-700 shadow-lg">
                  <Briefcase className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-600 bg-clip-text text-transparent">
                    Job Notification Agent
                  </h1>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mt-2">
                    Active & Ready
                  </Badge>
                </div>
              </div>
              <p className="text-slate-400 text-lg">
                Upload your resume to receive personalized job notifications via
                email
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
                  <Search className="w-6 h-6 mr-3 text-indigo-400" />
                  Job Notification Setup
                </CardTitle>
                <CardDescription className="text-slate-300">
                  Upload your resume and we'll send you personalized job
                  opportunities
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Input */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      className="w-full p-4 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300"
                      required
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email address"
                      className="w-full p-4 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-300"
                      required
                    />
                  </div>

                  {/* File Upload */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">
                      Resume Upload *
                    </label>
                    <div
                      className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300 ${
                        dragActive
                          ? "border-indigo-500 bg-indigo-500/10"
                          : "border-slate-600 hover:border-slate-500 bg-slate-700/30"
                      }`}
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={handleDrop}
                    >
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={(e) => {
                          if (e.target.files[0]) {
                            handleFileChange(e.target.files[0]);
                          }
                        }}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      />

                      <div className="space-y-4">
                        <div className="mx-auto w-16 h-16 bg-indigo-500/20 rounded-full flex items-center justify-center">
                          <Upload className="w-8 h-8 text-indigo-400" />
                        </div>

                        {formData.file ? (
                          <div>
                            <p className="text-green-400 font-medium">
                              {formData.file.name}
                            </p>
                            <p className="text-slate-400 text-sm">
                              PDF uploaded successfully
                            </p>
                          </div>
                        ) : (
                          <div>
                            <p className="text-slate-300 font-medium">
                              Drop your resume here or click to browse
                            </p>
                            <p className="text-slate-400 text-sm">
                              PDF format only, max 10MB
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={
                      isLoading ||
                      !formData.name ||
                      !formData.email ||
                      !formData.file
                    }
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Analyzing Resume & Searching Jobs...
                      </>
                    ) : (
                      <>
                        <Zap className="w-5 h-5 mr-2" />
                        Start Job Notifications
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
                        Job Search Initiated!
                      </>
                    ) : (
                      <>
                        <XCircle className="w-6 h-6 mr-3 text-red-400" />
                        Setup Failed
                      </>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {result.success ? (
                    <div className="space-y-4">
                      <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                        <p className="text-green-400 font-medium mb-2">
                          {result.message}
                        </p>
                        <p className="text-slate-300 text-sm">
                          {result.details}
                        </p>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center space-x-3 text-slate-300">
                          <Brain className="w-5 h-5 text-indigo-400" />
                          <span>
                            AI analyzing your resume for job role prediction
                          </span>
                        </div>
                        <div className="flex items-center space-x-3 text-slate-300">
                          <Search className="w-5 h-5 text-indigo-400" />
                          <span>Searching for relevant job opportunities</span>
                        </div>
                        <div className="flex items-center space-x-3 text-slate-300">
                          <Mail className="w-5 h-5 text-indigo-400" />
                          <span>Email notifications will be sent shortly</span>
                        </div>
                      </div>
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
                    <Award className="w-6 h-6 mr-3 text-indigo-400" />
                    How It Works
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid gap-4">
                      {[
                        {
                          icon: FileText,
                          title: "Resume Analysis",
                          desc: "AI extracts and analyzes your resume content to understand your background",
                        },
                        {
                          icon: Brain,
                          title: "Role Prediction",
                          desc: "Google Gemini AI predicts the most suitable job roles for your profile",
                        },
                        {
                          icon: Search,
                          title: "Job Search",
                          desc: "Searches for relevant remote job opportunities using Google Jobs API",
                        },
                        {
                          icon: Mail,
                          title: "Email Notifications",
                          desc: "Sends personalized job opportunities directly to your email",
                        },
                      ].map((step, index) => (
                        <div
                          key={index}
                          className="flex items-start space-x-3 p-3 bg-slate-700/30 rounded-lg border border-slate-600/50"
                        >
                          <div className="p-2 bg-indigo-500/20 rounded-lg border border-indigo-500/30">
                            <step.icon className="w-4 h-4 text-indigo-400" />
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

                    <div className="mt-6 p-4 bg-indigo-500/10 rounded-lg border border-indigo-500/30">
                      <div className="flex items-center space-x-2 mb-2">
                        <Star className="w-4 h-4 text-yellow-400" />
                        <span className="text-sm font-semibold text-yellow-400">
                          Pro Tip
                        </span>
                      </div>
                      <p className="text-slate-300 text-sm">
                        Upload an updated resume with your latest experience for
                        the best job matches. The AI focuses on remote
                        opportunities to give you maximum flexibility.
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
            Intelligent Job Matching Features
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Brain,
                title: "AI Resume Analysis",
                desc: "Advanced AI understands your skills, experience, and career trajectory",
                color: "from-purple-500 to-purple-700",
              },
              {
                icon: Target,
                title: "Smart Role Matching",
                desc: "Predicts the most suitable job roles based on your background",
                color: "from-indigo-500 to-indigo-700",
              },
              {
                icon: Globe,
                title: "Remote Job Focus",
                desc: "Prioritizes remote opportunities for maximum flexibility",
                color: "from-blue-500 to-blue-700",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="bg-slate-800/50 border-slate-700 hover:border-indigo-500/50 transition-all duration-300 group cursor-pointer"
              >
                <CardHeader className="text-center">
                  <div
                    className={`mx-auto p-4 rounded-xl bg-gradient-to-br ${feature.color} w-16 h-16 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl text-white group-hover:text-indigo-300 transition-colors duration-300">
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

export default JobNotificationPage;
