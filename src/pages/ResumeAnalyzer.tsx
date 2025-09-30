import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Upload, FileText, CheckCircle, AlertCircle, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiService } from "@/services/api";

interface SectionData {
  score: number;
  feedback: string;
}

interface AnalysisData {
  overallScore: number;
  sections: Record<string, SectionData>;
  suggestions: string[];
}

const ResumeAnalyzer = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisData | null>(null);
  const { toast } = useToast();

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === "application/pdf") {
      setUploadedFile(file);
      setIsUploading(true);
      
      setTimeout(() => {
        setIsUploading(false);
        toast({
          title: "Resume uploaded!",
          description: "Your resume has been successfully uploaded.",
        });
      }, 1000);
    } else {
      toast({
        title: "Invalid file type",
        description: "Please upload a PDF file.",
        variant: "destructive"
      });
    }
  };

  const analyzeResume = async () => {
    if (!uploadedFile) {
      toast({
        title: "No file selected",
        description: "Please upload a resume file first.",
        variant: "destructive"
      });
      return;
    }

    setIsAnalyzing(true);
    
    try {
      const result = await apiService.uploadResume(uploadedFile);
      setAnalysis(result.analysis);
      
      toast({
        title: "Analysis complete!",
        description: "Your resume has been analyzed with AI insights.",
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to analyze resume";
      toast({
        title: "Analysis failed",
        description: message,
        variant: "destructive"
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />
      
      <div className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Resume Analyzer</h1>
            <p className="text-muted-foreground">
              Upload your resume to get instant AI-powered feedback and improvement suggestions
            </p>
          </div>

          {/* Upload Section */}
          <Card className="card-glow mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Upload className="h-5 w-5 text-primary" />
                <span>Upload Resume</span>
              </CardTitle>
              <CardDescription>
                Upload your resume in PDF format for comprehensive analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-primary/30 rounded-lg p-8 text-center animate-pulse-red">
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="resume-upload"
                />
                <label htmlFor="resume-upload" className="cursor-pointer">
                  <FileText className="h-12 w-12 text-primary mx-auto mb-4" />
                  <p className="text-lg mb-2">
                    {uploadedFile ? uploadedFile.name : "Click to upload your resume"}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    PDF files only, max 5MB
                  </p>
                </label>
              </div>
              
              {uploadedFile && (
                <div className="mt-6 flex justify-center">
                  <Button 
                    onClick={analyzeResume}
                    disabled={isAnalyzing}
                    className="btn-hero"
                  >
                    {isAnalyzing ? "Analyzing..." : "Analyze Resume"}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Analysis Loading */}
          {isAnalyzing && (
            <Card className="card-glow mb-8">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                  <p className="text-lg font-medium mb-2">Analyzing your resume...</p>
                  <p className="text-sm text-muted-foreground">
                    Our AI is examining structure, content, and ATS compatibility
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Analysis Results */}
          {analysis && (
            <div className="space-y-6 animate-fade-up">
              {/* Overall Score */}
              <Card className="card-glow">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <span>Overall Resume Score</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-4">
                    <div className="text-4xl font-bold text-primary counter-animate">
                      {analysis.overallScore}/100
                    </div>
                    <div className="flex-1">
                      <Progress value={analysis.overallScore} className="h-3" />
                      <p className="text-sm text-muted-foreground mt-2">
                        {analysis.overallScore >= 80 ? "Excellent resume!" : 
                         analysis.overallScore >= 60 ? "Good resume with room for improvement" :
                         "Needs significant improvements"}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Section Breakdown */}
              <Card className="card-glow">
                <CardHeader>
                  <CardTitle>Section Analysis</CardTitle>
                  <CardDescription>
                    Detailed breakdown of each resume section
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(analysis.sections).map(([section, data]: [string, SectionData]) => (
                      <div key={section} className="flex items-start space-x-3 p-4 bg-muted rounded-lg">
                        {data.score >= 80 ? (
                          <CheckCircle className="h-5 w-5 text-green-500 mt-1" />
                        ) : (
                          <AlertCircle className="h-5 w-5 text-yellow-500 mt-1" />
                        )}
                        <div className="flex-1">
                          <div className="flex justify-between items-center mb-1">
                            <h4 className="font-medium capitalize">{section}</h4>
                            <span className="text-sm font-medium">{data.score}/100</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{data.feedback}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Improvement Suggestions */}
              <Card className="card-glow">
                <CardHeader>
                  <CardTitle>AI Recommendations</CardTitle>
                  <CardDescription>
                    Actionable suggestions to improve your resume score
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {analysis.suggestions.map((suggestion: string, index: number) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-xs text-primary-foreground font-medium">{index + 1}</span>
                        </div>
                        <p className="text-sm">{suggestion}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* CTA */}
              <Card className="card-glow">
                <CardContent className="pt-6">
                  <div className="text-center">
                    <h3 className="text-lg font-semibold mb-2">Ready for the next step?</h3>
                    <p className="text-muted-foreground mb-4">
                      Discover which companies are looking for your skills
                    </p>
                    <Button className="btn-hero">
                      See Recommended Companies
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResumeAnalyzer;