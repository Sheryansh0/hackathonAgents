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
import jsPDF from "jspdf";
import {
  ArrowLeft,
  Upload,
  FileText,
  Brain,
  Search,
  Download,
  CheckCircle,
  XCircle,
  Loader2,
  Star,
  Award,
  Zap,
  User,
  Mail,
} from "lucide-react";

const CoverLetterGeneratorPage = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    resumeFile: null,
    jobSearchTerm: "",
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
      resumeFile: file,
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
      formDataToSend.append("name", formData.name);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("resume", formData.resumeFile);
      formDataToSend.append("jobSearchTerm", formData.jobSearchTerm);

      const response = await fetch(
        "https://shikardhawan.app.n8n.cloud/webhook-test/204234f9-a83a-4885-bf6d-a5381f8ae690",
        {
          method: "POST",
          body: formDataToSend,
        }
      );

      if (response.ok) {
        const data = await response.text();
        let coverLetterContent = "";
        
        try {
          const jsonData = JSON.parse(data);
          
          // Handle the specific n8n output format
          if (jsonData.output) {
            // Extract from the nested output structure
            let outputContent = jsonData.output;
            
            // If output contains JSON string, parse it
            if (typeof outputContent === 'string' && outputContent.includes('```json')) {
              // Extract JSON from markdown code block
              const jsonMatch = outputContent.match(/```json\n([\s\S]*?)\n```/);
              if (jsonMatch) {
                try {
                  const parsedJson = JSON.parse(jsonMatch[1]);
                  coverLetterContent = parsedJson["cover letter"] || parsedJson.coverLetter || "";
                } catch (e) {
                  console.log("Failed to parse nested JSON:", e);
                  coverLetterContent = outputContent;
                }
              } else {
                coverLetterContent = outputContent;
              }
            } else if (typeof outputContent === 'object' && outputContent["cover letter"]) {
              coverLetterContent = outputContent["cover letter"];
            } else {
              coverLetterContent = outputContent;
            }
          } else if (jsonData["cover letter"]) {
            coverLetterContent = jsonData["cover letter"];
          } else if (jsonData.coverLetter) {
            coverLetterContent = jsonData.coverLetter;
          } else {
            coverLetterContent = data;
          }
          
          // Clean up escape characters and formatting
          if (typeof coverLetterContent === 'string') {
            coverLetterContent = coverLetterContent
              .replace(/\\n/g, '\n')
              .replace(/\\"/g, '"')
              .replace(/••/g, '•')
              .trim();
          }
          
          setResult({
            success: true,
            coverLetter: coverLetterContent,
            ...jsonData,
          });
        } catch (parseError) {
          console.error("Parse error:", parseError);
          setResult({
            success: true,
            coverLetter: data,
          });
        }
      } else {
        throw new Error("Failed to generate cover letter");
      }
    } catch (error) {
      console.error("Error:", error);
      setResult({
        success: false,
        error: "Error generating cover letter. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const downloadCoverLetterPDF = () => {
    if (result && result.coverLetter) {
      const pdf = new jsPDF("p", "mm", "a4");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 20;
      const maxLineWidth = pageWidth - margin * 2;

      let yPosition = margin + 10;

      // User Name at the top
      pdf.setFontSize(16);
      pdf.setFont("helvetica", "bold");
      pdf.text(formData.name || "Your Name", margin, yPosition);
      yPosition += 8;

      // User Email
      pdf.setFontSize(11);
      pdf.setFont("helvetica", "normal");
      pdf.text(formData.email || "your.email@example.com", margin, yPosition);
      yPosition += 15;

      // Date
      pdf.setFontSize(11);
      const today = new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      pdf.text(today, margin, yPosition);
      yPosition += 15;

      // Format the cover letter content
      pdf.setFontSize(11);
      pdf.setFont("helvetica", "normal");

      // Process the cover letter text and format it properly
      let coverLetterText = result.coverLetter;

      // Clean up the text format - handle escape sequences and special characters
      coverLetterText = coverLetterText
        .replace(/\\n/g, '\n')  // Convert escaped newlines to actual newlines
        .replace(/\\"/g, '"')   // Convert escaped quotes
        .replace(/••/g, '•')    // Fix double bullet points
        .replace(/\*\*/g, '')   // Remove bold markdown
        .replace(/\*/g, '•')    // Convert asterisks to bullet points
        .trim();

      // Split into paragraphs and bullet point sections
      const sections = coverLetterText.split('\n\n');

      sections.forEach((section, sectionIndex) => {
        if (section.trim()) {
          // Add spacing between sections
          if (sectionIndex > 0) {
            yPosition += 8;
          }

          // Check if this section contains bullet points
          if (section.includes('•')) {
            // Split by lines and process each
            const lines = section.split('\n');
            
            lines.forEach((line, lineIndex) => {
              const trimmedLine = line.trim();
              if (trimmedLine) {
                // Check for page break
                if (yPosition > pageHeight - margin - 30) {
                  pdf.addPage();
                  yPosition = margin + 10;
                }

                let formattedLine = trimmedLine;
                let leftMargin = margin;

                // Handle bullet points with proper indentation
                if (trimmedLine.startsWith('•')) {
                  leftMargin = margin + 8; // Indent bullet points
                  formattedLine = trimmedLine;
                } else if (lineIndex === 0 && !trimmedLine.startsWith('•')) {
                  // This is the introductory paragraph before bullets
                  formattedLine = trimmedLine;
                } else if (!trimmedLine.startsWith('•') && lines.some(l => l.trim().startsWith('•'))) {
                  // This is a continuation line, treat as regular text
                  formattedLine = trimmedLine;
                }

                // Split long lines to fit page width
                const splitLines = pdf.splitTextToSize(formattedLine, maxLineWidth - (leftMargin - margin));

                splitLines.forEach((splitLine) => {
                  pdf.text(splitLine, leftMargin, yPosition);
                  yPosition += 6;
                });
              }
            });
          } else {
            // Regular paragraph without bullet points
            const lines = pdf.splitTextToSize(section.trim(), maxLineWidth);

            // Check for page break
            if (yPosition + lines.length * 6 > pageHeight - margin - 30) {
              pdf.addPage();
              yPosition = margin + 10;
            }

            lines.forEach((line) => {
              pdf.text(line, margin, yPosition);
              yPosition += 6;
            });
          }
        }
      });

      // Add closing
      yPosition += 10;
      if (yPosition > pageHeight - margin - 30) {
        pdf.addPage();
        yPosition = margin + 10;
      }

      pdf.text("Sincerely,", margin, yPosition);
      yPosition += 15;
      pdf.text(formData.name || "Your Name", margin, yPosition);

      // Save the PDF
      pdf.save(`${formData.name || "cover"}_letter.pdf`);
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
                <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-purple-700 shadow-lg">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 bg-clip-text text-transparent">
                    Cover Letter Generator
                  </h1>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30 mt-2">
                    Active & Ready
                  </Badge>
                </div>
              </div>
              <p className="text-slate-400 text-lg">
                Generate tailored cover letters from your resume using AI job
                matching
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
                  <Brain className="w-6 h-6 mr-3 text-purple-400" />
                  Generate Cover Letter
                </CardTitle>
                <CardDescription className="text-slate-300">
                  Upload your resume and specify job preferences to generate a
                  tailored cover letter
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Enter your full name"
                          className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="Enter your email"
                          className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Resume Upload */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-2">
                      Resume (PDF) *
                    </label>
                    <div
                      className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300 ${
                        dragActive
                          ? "border-purple-500 bg-purple-500/10"
                          : "border-slate-600 bg-slate-700/30 hover:border-purple-500/50 hover:bg-slate-700/50"
                      }`}
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={handleDrop}
                    >
                      <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                      {formData.resumeFile ? (
                        <div>
                          <p className="text-green-400 font-medium mb-2">
                            ✓ {formData.resumeFile.name}
                          </p>
                          <p className="text-slate-400 text-sm">
                            File uploaded successfully
                          </p>
                        </div>
                      ) : (
                        <div>
                          <p className="text-slate-300 mb-2">
                            Drag and drop your resume here, or{" "}
                            <label className="text-purple-400 hover:text-purple-300 cursor-pointer underline">
                              browse files
                              <input
                                type="file"
                                className="hidden"
                                accept=".pdf"
                                onChange={(e) => {
                                  if (e.target.files[0]) {
                                    handleFileChange(e.target.files[0]);
                                  }
                                }}
                              />
                            </label>
                          </p>
                          <p className="text-slate-400 text-sm">
                            Only PDF files are supported
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Job Preferences */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">
                        Job Search Term
                      </label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="text"
                          name="jobSearchTerm"
                          value={formData.jobSearchTerm}
                          onChange={handleInputChange}
                          placeholder="e.g., Software Engineer, Data Scientist"
                          className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={
                      isLoading ||
                      !formData.resumeFile ||
                      !formData.name ||
                      !formData.email
                    }
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Generating Cover Letter...
                      </>
                    ) : (
                      <>
                        <Zap className="w-5 h-5 mr-2" />
                        Generate Cover Letter
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Results Section */}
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
                        Cover Letter Generated!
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
                      <div>
                        <h4 className="text-sm font-semibold text-slate-300 mb-2 flex items-center">
                          <FileText className="w-4 h-4 mr-2" />
                          Generated Cover Letter:
                        </h4>
                        <div className="bg-slate-700/50 p-4 rounded-lg border border-slate-600 max-h-96 overflow-y-auto">
                          <div className="text-slate-200 whitespace-pre-wrap text-sm leading-relaxed">
                            <div className="font-semibold mb-2">
                              {formData.name}
                            </div>
                            <div className="text-slate-400 mb-4">
                              {formData.email}
                            </div>
                            <div className="text-slate-400 mb-6">
                              {new Date().toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              })}
                            </div>
                            <div>{result.coverLetter}</div>
                            <div className="mt-4">
                              <div>Sincerely,</div>
                              <div className="mt-3 font-semibold">
                                {formData.name}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Button
                          onClick={downloadCoverLetterPDF}
                          className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white transition-all duration-300"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download PDF
                        </Button>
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
                    <Award className="w-6 h-6 mr-3 text-purple-400" />
                    How It Works
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid gap-4">
                      {[
                        {
                          icon: Upload,
                          title: "Resume Analysis",
                          desc: "AI analyzes your resume to understand your skills and experience",
                        },
                        {
                          icon: Search,
                          title: "Job Matching",
                          desc: "Searches for relevant jobs on Indeed based on your preferences",
                        },
                        {
                          icon: Brain,
                          title: "Content Generation",
                          desc: "Creates tailored cover letter content using advanced AI",
                        },
                        {
                          icon: Download,
                          title: "PDF Download",
                          desc: "Download your professional cover letter as a formatted PDF",
                        },
                      ].map((step, index) => (
                        <div
                          key={index}
                          className="flex items-start space-x-3 p-3 bg-slate-700/30 rounded-lg border border-slate-600/50"
                        >
                          <div className="p-2 bg-purple-500/20 rounded-lg border border-purple-500/30">
                            <step.icon className="w-4 h-4 text-purple-400" />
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

                    <div className="mt-6 p-4 bg-purple-500/10 rounded-lg border border-purple-500/30">
                      <div className="flex items-center space-x-2 mb-2">
                        <Star className="w-4 h-4 text-yellow-400" />
                        <span className="text-sm font-semibold text-yellow-400">
                          Pro Tip
                        </span>
                      </div>
                      <p className="text-slate-300 text-sm">
                        For best results, ensure your resume is up-to-date and
                        include specific job preferences to get the most
                        tailored cover letter.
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
            Advanced Cover Letter Features
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Brain,
                title: "AI-Powered Writing",
                desc: "Advanced AI creates compelling, personalized cover letters",
                color: "from-purple-500 to-purple-700",
              },
              {
                icon: Search,
                title: "Job Matching",
                desc: "Automatically finds and analyzes relevant job postings",
                color: "from-blue-500 to-blue-700",
              },
              {
                icon: FileText,
                title: "Professional Format",
                desc: "Downloads as properly formatted PDF ready to submit",
                color: "from-green-500 to-green-700",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="bg-slate-800/50 border-slate-700 hover:border-purple-500/50 transition-all duration-300 group cursor-pointer"
              >
                <CardHeader className="text-center">
                  <div
                    className={`mx-auto p-4 rounded-xl bg-gradient-to-br ${feature.color} w-16 h-16 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl text-white group-hover:text-purple-300 transition-colors duration-300">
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

export default CoverLetterGeneratorPage;
