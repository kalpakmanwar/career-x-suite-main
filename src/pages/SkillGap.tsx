import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Target, Plus, BookOpen, Building, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Priority = "High" | "Medium" | "Low";

interface MissingSkill {
  name: string;
  priority: Priority;
  demand: number;
}

interface LearningPlanItem {
  skill: string;
  duration: string;
  resources: string[];
  projects: string[];
}

interface SkillAnalysis {
  targetRole: string;
  currentSkills: string[];
  missingSkills: MissingSkill[];
  learningPlan: LearningPlanItem[];
}

const SkillGap = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [skillAnalysis, setSkillAnalysis] = useState<SkillAnalysis | null>(null);
  const { toast } = useToast();

  const startAnalysis = () => {
    setIsAnalyzing(true);
    
    // Simulate skill gap analysis
    setTimeout(() => {
      setSkillAnalysis({
        targetRole: "Full Stack Developer",
        currentSkills: ["JavaScript", "React", "HTML", "CSS", "Git"],
        missingSkills: [
          { name: "Node.js", priority: "High", demand: 92 },
          { name: "TypeScript", priority: "High", demand: 87 },
          { name: "MongoDB", priority: "Medium", demand: 78 },
          { name: "Docker", priority: "Medium", demand: 65 },
          { name: "AWS", priority: "Low", demand: 58 }
        ],
        learningPlan: [
          { 
            skill: "Node.js", 
            duration: "4-6 weeks",
            resources: ["MDN Documentation", "Node.js Official Tutorial", "FreeCodeCamp"],
            projects: ["Build a REST API", "Create a chat application"]
          },
          { 
            skill: "TypeScript", 
            duration: "3-4 weeks",
            resources: ["TypeScript Handbook", "TypeScript Deep Dive", "Practical TypeScript"],
            projects: ["Convert existing JS project to TS", "Build a type-safe API client"]
          },
          { 
            skill: "MongoDB", 
            duration: "2-3 weeks",
            resources: ["MongoDB University", "Mongoose Documentation", "MongoDB Atlas Tutorial"],
            projects: ["Build a blog with MongoDB", "Create user authentication system"]
          }
        ]
      });
      setIsAnalyzing(false);
      toast({
        title: "Analysis complete!",
        description: "Your personalized skill gap analysis is ready.",
      });
    }, 2500);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High": return "bg-red-500/20 text-red-400 border-red-500/30";
      case "Medium": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "Low": return "bg-green-500/20 text-green-400 border-green-500/30";
      default: return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />
      
      <div className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Skill Gap Analysis</h1>
            <p className="text-muted-foreground">
              Identify missing skills and get a personalized learning roadmap for your career goals
            </p>
          </div>

          {/* Start Analysis */}
          {!skillAnalysis && !isAnalyzing && (
            <Card className="card-glow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="h-5 w-5 text-primary" />
                  <span>Career Goal Assessment</span>
                </CardTitle>
                <CardDescription>
                  Let our AI analyze your profile and identify skill gaps for your target role
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Target className="h-16 w-16 text-primary mx-auto mb-4 animate-pulse-red" />
                  <h3 className="text-xl font-semibold mb-4">Ready to identify your skill gaps?</h3>
                  <p className="text-muted-foreground mb-6">
                    Our AI will analyze your current skills and compare them with industry requirements
                  </p>
                  <Button onClick={startAnalysis} className="btn-hero">
                    Start Analysis
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Analysis Loading */}
          {isAnalyzing && (
            <Card className="card-glow">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                  <p className="text-lg font-medium mb-2">Analyzing skill gaps...</p>
                  <p className="text-sm text-muted-foreground">
                    Comparing your skills with industry standards and job requirements
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Analysis Results */}
          {skillAnalysis && (
            <div className="space-y-6 animate-fade-up">
              {/* Current Skills */}
              <Card className="card-glow">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-green-400" />
                    <span>Your Current Skills</span>
                  </CardTitle>
                  <CardDescription>
                    Skills identified from your resume and profile
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skillAnalysis.currentSkills.map((skill: string) => (
                      <Badge key={skill} variant="secondary" className="bg-green-500/20 text-green-400 border-green-500/30">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Missing Skills */}
              <Card className="card-glow">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Target className="h-5 w-5 text-primary" />
                    <span>Skills to Develop</span>
                  </CardTitle>
                  <CardDescription>
                    Missing skills ranked by priority and market demand for {skillAnalysis.targetRole}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {skillAnalysis.missingSkills.map((skill: MissingSkill, index: number) => (
                      <div key={skill.name} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                            <span className="text-sm text-primary-foreground font-medium">{index + 1}</span>
                          </div>
                          <div>
                            <h4 className="font-medium">{skill.name}</h4>
                            <p className="text-sm text-muted-foreground">Market demand: {skill.demand}%</p>
                          </div>
                        </div>
                        <Badge className={getPriorityColor(skill.priority)}>
                          {skill.priority} Priority
                        </Badge>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 text-center">
                    <Button className="btn-hero mr-4">
                      <Plus className="h-4 w-4 mr-2" />
                      Add to Learning Plan
                    </Button>
                    <Button variant="outline">
                      <Building className="h-4 w-4 mr-2" />
                      Companies Hiring for These Skills
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Learning Plan */}
              <Card className="card-glow">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BookOpen className="h-5 w-5 text-primary" />
                    <span>Personalized Learning Plan</span>
                  </CardTitle>
                  <CardDescription>
                    Step-by-step roadmap to acquire the missing skills
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {skillAnalysis.learningPlan.map((item: LearningPlanItem, index: number) => (
                      <div key={item.skill} className="border border-border rounded-lg p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold">{item.skill}</h3>
                            <p className="text-sm text-muted-foreground">Estimated time: {item.duration}</p>
                          </div>
                          <Badge variant="outline">{index + 1}</Badge>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-medium mb-2">Learning Resources</h4>
                            <ul className="text-sm text-muted-foreground space-y-1">
                              {item.resources.map((resource: string) => (
                                <li key={resource} className="flex items-center space-x-2">
                                  <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                                  <span>{resource}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div>
                            <h4 className="font-medium mb-2">Practice Projects</h4>
                            <ul className="text-sm text-muted-foreground space-y-1">
                              {item.projects.map((project: string) => (
                                <li key={project} className="flex items-center space-x-2">
                                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                                  <span>{project}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ))}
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

export default SkillGap;