import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import DashboardSidebar from "@/components/DashboardSidebar";
import { 
  FileText, 
  Target, 
  MessageCircle, 
  Briefcase, 
  TrendingUp, 
  Award,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { apiService } from "@/services/api";

const Dashboard = () => {
  const { user } = useAuth();
  const [userStats, setUserStats] = useState({
    resumeScore: 0,
    skillGaps: 0,
    interviewProgress: 0,
    jobsTracked: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userData = await apiService.getUser();
        setUserStats({
          resumeScore: userData.resumeAnalysis?.score || 0,
          skillGaps: userData.skillGaps?.length || 0,
          interviewProgress: userData.interviewProgress?.totalInterviews || 0,
          jobsTracked: userData.jobApplications?.length || 0,
        });
      } catch (error) {
        console.error('Failed to fetch user data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (user) {
      fetchUserData();
    }
  }, [user]);

  const widgets = [
    {
      title: "Resume Score",
      value: userStats.resumeScore > 0 ? `${userStats.resumeScore}/100` : "Not analyzed",
      description: userStats.resumeScore > 0 ? "Great improvement!" : "Upload your resume to get started",
      icon: FileText,
      link: "/resume-analyzer",
      color: "text-blue-400"
    },
    {
      title: "Skill Gaps",
      value: userStats.skillGaps > 0 ? `${userStats.skillGaps} skills` : "None identified",
      description: userStats.skillGaps > 0 ? "Skills to focus on" : "Complete skill analysis first",
      icon: Target,
      link: "/skill-gap",
      color: "text-red-400"
    },
    {
      title: "Interview Progress",
      value: userStats.interviewProgress > 0 ? `${userStats.interviewProgress}%` : "0%",
      description: userStats.interviewProgress > 0 ? "Keep it up!" : "Start your first mock interview",
      icon: MessageCircle,
      link: "/mock-interview",
      color: "text-green-400"
    },
    {
      title: "Jobs Tracked",
      value: userStats.jobsTracked > 0 ? userStats.jobsTracked.toString() : "0",
      description: userStats.jobsTracked > 0 ? "Applications in progress" : "Add your first job application",
      icon: Briefcase,
      link: "/company-insights",
      color: "text-purple-400"
    }
  ];

  const quickActions = [
    {
      title: "Analyze Resume",
      description: "Get AI-powered feedback on your resume",
      link: "/resume-analyzer",
      icon: FileText
    },
    {
      title: "Practice Interview",
      description: "Sharpen your interview skills with AI",
      link: "/mock-interview", 
      icon: MessageCircle
    },
    {
      title: "Explore Companies",
      description: "Research hiring patterns and requirements",
      link: "/company-insights",
      icon: Briefcase
    }
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />
      
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back! 👋</h1>
          <p className="text-muted-foreground">
            Here's your career progress overview
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {widgets.map((widget, index) => {
            const Icon = widget.icon;
            return (
              <Card key={widget.title} className={`card-glow animate-fade-up delay-${index * 100}`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {widget.title}
                  </CardTitle>
                  <Icon className={`h-5 w-5 ${widget.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold mb-1">{widget.value}</div>
                  <p className="text-xs text-muted-foreground mb-3">
                    {widget.description}
                  </p>
                  <Link to={widget.link}>
                    <Button variant="outline" size="sm" className="w-full">
                      <span className="text-xs">Update</span>
                      <ArrowRight className="h-3 w-3 ml-1" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <h2 className="col-span-full text-2xl font-bold mb-4">Quick Actions</h2>
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Card key={action.title} className={`card-glow animate-fade-up delay-${index * 150 + 400}`}>
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <Icon className="h-6 w-6 text-primary" />
                    <CardTitle>{action.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">
                    {action.description}
                  </CardDescription>
                  <Link to={action.link}>
                    <Button className="btn-hero w-full">
                      Get Started
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Progress Overview */}
        <Card className="card-glow animate-fade-up delay-700">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              <span>Your Career Journey</span>
            </CardTitle>
            <CardDescription>
              Complete these steps to maximize your career potential
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center space-x-3">
                  <FileText className="h-5 w-5 text-blue-400" />
                  <span>Upload and analyze your resume</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {userStats.resumeScore > 0 ? "✅ Complete" : "📝 Pending"}
                </span>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center space-x-3">
                  <Target className="h-5 w-5 text-red-400" />
                  <span>Identify your skill gaps</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {userStats.skillGaps > 0 ? "✅ Complete" : "📝 Pending"}
                </span>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center space-x-3">
                  <MessageCircle className="h-5 w-5 text-green-400" />
                  <span>Complete your first mock interview</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {userStats.interviewProgress > 0 ? "✅ Complete" : "📝 Pending"}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;