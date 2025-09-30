import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DashboardSidebar from "@/components/DashboardSidebar";
import { MessageCircle, Play, RotateCcw, Building, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const MockInterview = () => {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [isInterviewActive, setIsInterviewActive] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [interviewComplete, setInterviewComplete] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const { toast } = useToast();

  const topics = [
    { name: "JavaScript Fundamentals", difficulty: "Beginner", questions: 10 },
    { name: "React & Frontend", difficulty: "Intermediate", questions: 12 },
    { name: "Node.js & Backend", difficulty: "Intermediate", questions: 8 },
    { name: "System Design", difficulty: "Advanced", questions: 6 },
    { name: "Behavioral Questions", difficulty: "All Levels", questions: 15 }
  ];

  const sampleQuestions = [
    "Can you explain the difference between let, const, and var in JavaScript?",
    "How does React's virtual DOM work and what are its benefits?",
    "Describe a challenging project you worked on and how you overcame obstacles.",
    "What is the difference between synchronous and asynchronous programming?",
    "How would you optimize the performance of a slow-loading web application?"
  ];

  const startInterview = () => {
    if (!selectedTopic) {
      toast({
        title: "Select a topic",
        description: "Please choose an interview topic to get started.",
        variant: "destructive"
      });
      return;
    }
    
    setIsInterviewActive(true);
    setCurrentQuestion(0);
    toast({
      title: "Interview started!",
      description: "Take your time to answer each question thoughtfully.",
    });
  };

  const nextQuestion = () => {
    if (currentQuestion < sampleQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Complete interview
      setIsInterviewActive(false);
      setInterviewComplete(true);
      
      // Simulate scoring
      const randomScore = Math.floor(Math.random() * 30) + 70; // 70-100
      setScore(randomScore);
      
      toast({
        title: "Interview complete!",
        description: "Great job! Your detailed feedback is ready.",
      });
    }
  };

  const resetInterview = () => {
    setSelectedTopic(null);
    setIsInterviewActive(false);
    setCurrentQuestion(0);
    setInterviewComplete(false);
    setScore(null);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "bg-green-500/20 text-green-400 border-green-500/30";
      case "Intermediate": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "Advanced": return "bg-red-500/20 text-red-400 border-red-500/30";
      default: return "bg-blue-500/20 text-blue-400 border-blue-500/30";
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />
      
      <div className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Mock Interview</h1>
            <p className="text-muted-foreground">
              Practice with AI-powered interview questions and get instant feedback
            </p>
          </div>

          {/* Topic Selection */}
          {!isInterviewActive && !interviewComplete && (
            <Card className="card-glow mb-8">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  <span>Choose Interview Topic</span>
                </CardTitle>
                <CardDescription>
                  Select a topic that matches your target role and skill level
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {topics.map((topic) => (
                    <div
                      key={topic.name}
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        selectedTopic === topic.name
                          ? "border-primary bg-primary/10"
                          : "border-border hover:border-primary/50"
                      }`}
                      onClick={() => setSelectedTopic(topic.name)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-medium">{topic.name}</h3>
                        <Badge className={getDifficultyColor(topic.difficulty)}>
                          {topic.difficulty}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {topic.questions} questions • ~{topic.questions * 2} minutes
                      </p>
                    </div>
                  ))}
                </div>
                
                <div className="text-center">
                  <Button 
                    onClick={startInterview}
                    disabled={!selectedTopic}
                    className="btn-hero"
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Start Interview
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Active Interview */}
          {isInterviewActive && (
            <div className="space-y-6 animate-fade-up">
              <Card className="card-glow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center space-x-2">
                      <MessageCircle className="h-5 w-5 text-primary" />
                      <span>{selectedTopic}</span>
                    </CardTitle>
                    <Badge variant="outline">
                      Question {currentQuestion + 1} of {sampleQuestions.length}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <div className="text-6xl mb-6">🤔</div>
                    <h3 className="text-xl font-medium mb-6">
                      {sampleQuestions[currentQuestion]}
                    </h3>
                    <p className="text-muted-foreground mb-8">
                      Take your time to think through your answer. In a real interview, 
                      you would speak your response aloud.
                    </p>
                    
                    <div className="flex justify-center space-x-4">
                      <Button onClick={nextQuestion} className="btn-hero">
                        {currentQuestion < sampleQuestions.length - 1 ? "Next Question" : "Finish Interview"}
                      </Button>
                      <Button variant="outline" onClick={resetInterview}>
                        Exit Interview
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Interview Results */}
          {interviewComplete && score && (
            <div className="space-y-6 animate-fade-up">
              {/* Score */}
              <Card className="card-glow">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <span>Interview Performance</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-6">
                    <div className="text-6xl font-bold text-primary counter-animate mb-4">
                      {score}/100
                    </div>
                    <h3 className="text-xl font-semibold mb-2">
                      {score >= 90 ? "Excellent Performance!" :
                       score >= 80 ? "Great Job!" :
                       score >= 70 ? "Good Effort!" :
                       "Keep Practicing!"}
                    </h3>
                    <p className="text-muted-foreground">
                      {score >= 90 ? "You're well prepared for interviews!" :
                       score >= 80 ? "You have strong interview skills with minor areas to improve." :
                       score >= 70 ? "Good foundation, but practice will help you improve." :
                       "Focus on fundamental concepts and practice more."}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Feedback */}
              <Card className="card-glow">
                <CardHeader>
                  <CardTitle>Detailed Feedback</CardTitle>
                  <CardDescription>
                    Areas of strength and improvement opportunities
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <h4 className="font-medium text-green-400 mb-2">Strengths</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Clear communication and structured thinking</li>
                        <li>• Good understanding of fundamental concepts</li>
                        <li>• Confident presentation of ideas</li>
                      </ul>
                    </div>
                    
                    <div className="p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                      <h4 className="font-medium text-yellow-400 mb-2">Areas for Improvement</h4>
                      <ul className="text-sm space-y-1">
                        <li>• Provide more specific examples from your experience</li>
                        <li>• Include metrics and quantifiable results</li>
                        <li>• Practice explaining complex concepts simply</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Actions */}
              <Card className="card-glow">
                <CardContent className="pt-6">
                  <div className="text-center space-y-4">
                    <h3 className="text-lg font-semibold">What's next?</h3>
                    <div className="flex justify-center space-x-4">
                      <Button onClick={resetInterview} className="btn-hero">
                        <RotateCcw className="h-4 w-4 mr-2" />
                        Practice Again
                      </Button>
                      <Button variant="outline">
                        <Building className="h-4 w-4 mr-2" />
                        View Company Interview Patterns
                      </Button>
                    </div>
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

export default MockInterview;