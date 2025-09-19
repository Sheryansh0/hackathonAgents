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
  Upload,
  FileText,
  Brain,
  Mail,
  Database,
  CheckCircle,
  XCircle,
  Loader2,
  Star,
  TrendingUp,
  Users,
  Award,
  Zap,
} from "lucide-react";

const ResumeScreeningPage = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    jobName: "",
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
        alert("Please upload only PDF files");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !formData.name ||
      !formData.email ||
      !formData.jobName ||
      !formData.file
    ) {
      alert("Please fill all fields and upload a resume");
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("Name", formData.name);
      formDataToSend.append("Email", formData.email);
      formDataToSend.append("JobName", formData.jobName);
      formDataToSend.append("File", formData.file);

      const response = await fetch(
        "https://shikardhawan.app.n8n.cloud/webhook-test/204234f9-a83a-4885-bf6d-a5381f8ae690",
        {
          method: "POST",
          body: formDataToSend,
        }
      );

      if (response.ok) {
        const data = await response.json();
        setResult(data);
      } else {
        throw new Error("Failed to process resume");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error processing resume. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const workflowSteps = [
    {
      icon: Upload,
      title: "Resume Upload",
      description: "Upload PDF resume with job details",
      status: "completed",
    },
    {
      icon: FileText,
      title: "PDF Extraction",
      description: "Extract text content from resume",
      status: formData.file ? "completed" : "pending",
    },
    {
      icon: Brain,
      title: "AI Analysis",
      description: "Evaluate against job requirements",
      status: isLoading ? "processing" : "pending",
    },
    {
      icon: Star,
      title: "Scoring",
      description: "Generate score (0-10) and status",
      status: result ? "completed" : "pending",
    },
    {
      icon: Mail,
      title: "Email Notification",
      description: "Send feedback to candidate",
      status: result ? "completed" : "pending",
    },
    {
      icon: Database,
      title: "Data Storage",
      description: "Store results in Google Sheets",
      status: result ? "completed" : "pending",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(16,185,129,0.15)_1px,transparent_0)] bg-[size:50px_50px] animate-pulse"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 lg:px-12 py-8">
        {/* Header */}
        <header
          className={`flex items-center mb-12 transform transition-all duration-1000 ${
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
              <div className="flex items-center space-x-4 mb-2">
                <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 via-green-400 to-emerald-600 bg-clip-text text-transparent">
                    Resume Screening Agent
                  </h1>
                  <p className="text-slate-400 mt-1">
                    AI-powered resume evaluation and candidate assessment
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                  Active
                </Badge>
                <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                  96% Efficiency
                </Badge>
                <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
                  Very High Usage
                </Badge>
              </div>
            </div>
          </div>
        </header>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Side - Form */}
          <div
            className={`space-y-8 transform transition-all duration-1000 delay-300 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "-translate-x-20 opacity-0"
            }`}
          >
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-2xl text-white">
                  Submit Resume for Screening
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Upload your resume and job details for AI-powered evaluation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Input */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300"
                      placeholder="Enter your email address"
                      required
                    />
                  </div>

                  {/* Job Name Input */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Job Title/Position
                    </label>
                    <input
                      type="text"
                      name="jobName"
                      value={formData.jobName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300"
                      placeholder="e.g., Software Engineer, Data Scientist"
                      required
                    />
                  </div>

                  {/* File Upload */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Resume (PDF only)
                    </label>
                    <div
                      className={`border-2 border-dashed ${
                        dragActive
                          ? "border-emerald-400 bg-emerald-400/10"
                          : "border-slate-600"
                      } rounded-lg p-8 text-center transition-all duration-300 hover:border-emerald-500 hover:bg-emerald-500/5`}
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={handleDrop}
                    >
                      <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                      {formData.file ? (
                        <div className="space-y-2">
                          <p className="text-emerald-400 font-medium">
                            {formData.file.name}
                          </p>
                          <p className="text-sm text-slate-400">
                            {(formData.file.size / (1024 * 1024)).toFixed(2)} MB
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <p className="text-slate-300">
                            Drag and drop your resume here, or click to browse
                          </p>
                          <p className="text-sm text-slate-400">
                            PDF files only, max 10MB
                          </p>
                        </div>
                      )}
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={(e) => {
                          if (e.target.files[0]) {
                            handleFileChange(e.target.files[0]);
                          }
                        }}
                        className="hidden"
                        id="resume-upload"
                      />
                      <label
                        htmlFor="resume-upload"
                        className="inline-block mt-4 px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg cursor-pointer transition-colors duration-300"
                      >
                        Choose File
                      </label>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Processing Resume...
                      </>
                    ) : (
                      <>
                        <Brain className="w-5 h-5 mr-2" />
                        Analyze Resume
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Results Section */}
            {result && (
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-2xl text-white flex items-center">
                    {result.status === "Accepted" ? (
                      <CheckCircle className="w-6 h-6 text-green-400 mr-3" />
                    ) : (
                      <XCircle className="w-6 h-6 text-red-400 mr-3" />
                    )}
                    Screening Results
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center p-6 bg-slate-700/50 rounded-lg">
                      <div className="text-3xl font-bold text-emerald-400 mb-2">
                        {result.score}/10
                      </div>
                      <div className="text-slate-300">AI Score</div>
                    </div>
                    <div className="text-center p-6 bg-slate-700/50 rounded-lg">
                      <div
                        className={`text-3xl font-bold mb-2 ${
                          result.status === "Accepted"
                            ? "text-green-400"
                            : "text-red-400"
                        }`}
                      >
                        {result.status}
                      </div>
                      <div className="text-slate-300">Status</div>
                    </div>
                  </div>
                  <div className="p-4 bg-slate-700/30 rounded-lg">
                    <p className="text-slate-300 text-center">
                      ✅ Email feedback sent successfully
                    </p>
                    <p className="text-slate-400 text-sm text-center mt-2">
                      Check your email for detailed evaluation and improvement
                      suggestions
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Side - Workflow & Features */}
          <div
            className={`space-y-8 transform transition-all duration-1000 delay-500 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "translate-x-20 opacity-0"
            }`}
          >
            {/* Workflow Steps */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-xl text-white flex items-center">
                  <Zap className="w-5 h-5 mr-2 text-yellow-400" />
                  AI Workflow Process
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {workflowSteps.map((step, index) => {
                    const IconComponent = step.icon;
                    return (
                      <div
                        key={index}
                        className="flex items-center space-x-4 p-4 bg-slate-700/30 rounded-lg"
                      >
                        <div
                          className={`p-3 rounded-lg ${
                            step.status === "completed"
                              ? "bg-green-500/20 text-green-400"
                              : step.status === "processing"
                              ? "bg-yellow-500/20 text-yellow-400"
                              : "bg-slate-600/50 text-slate-400"
                          }`}
                        >
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-white">
                            {step.title}
                          </h4>
                          <p className="text-sm text-slate-400">
                            {step.description}
                          </p>
                        </div>
                        <div>
                          {step.status === "completed" && (
                            <CheckCircle className="w-5 h-5 text-green-400" />
                          )}
                          {step.status === "processing" && (
                            <Loader2 className="w-5 h-5 text-yellow-400 animate-spin" />
                          )}
                          {step.status === "pending" && (
                            <div className="w-5 h-5 border-2 border-slate-600 rounded-full" />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Features */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-xl text-white">
                  Key Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-4">
                  {[
                    {
                      icon: FileText,
                      title: "PDF Resume Parsing",
                      desc: "Extract and analyze text from PDF resumes",
                    },
                    {
                      icon: Brain,
                      title: "AI-Powered Scoring",
                      desc: "Intelligent evaluation with 0-10 scoring system",
                    },
                    {
                      icon: Mail,
                      title: "Automated Feedback",
                      desc: "Personalized email notifications with detailed feedback",
                    },
                    {
                      icon: Database,
                      title: "Google Sheets Integration",
                      desc: "Automatic data storage and tracking",
                    },
                    {
                      icon: TrendingUp,
                      title: "Job-Specific Analysis",
                      desc: "Tailored evaluation based on job requirements",
                    },
                    {
                      icon: Award,
                      title: "Professional Assessment",
                      desc: "Comprehensive evaluation of skills and experience",
                    },
                  ].map((feature, index) => {
                    const IconComponent = feature.icon;
                    return (
                      <div
                        key={index}
                        className="flex items-center space-x-3 p-3 bg-slate-700/20 rounded-lg hover:bg-slate-700/40 transition-colors duration-300"
                      >
                        <IconComponent className="w-5 h-5 text-emerald-400" />
                        <div>
                          <h4 className="font-medium text-white">
                            {feature.title}
                          </h4>
                          <p className="text-sm text-slate-400">
                            {feature.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Evaluation Criteria */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-xl text-white">
                  Evaluation Criteria
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    "Relevant work experience for the role",
                    "Required technical skills and competencies",
                    "Educational background and certifications",
                    "Career progression and achievements",
                    "Overall alignment with job requirements",
                  ].map((criteria, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                      <p className="text-slate-300">{criteria}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeScreeningPage;
