import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  FileText, 
  Target, 
  MessageCircle, 
  Briefcase, 
  Building, 
  BookOpen,
  ArrowRight,
  Rocket,
  Star
} from "lucide-react";

const Landing = () => {
  const [stats, setStats] = useState({
    resumes: 0,
    interviews: 0,
    companies: 150,
    users: 0
  });

  // Animated counters
  useEffect(() => {
    const timer = setTimeout(() => {
      setStats(prev => ({
        resumes: Math.min(prev.resumes + Math.floor(Math.random() * 50) + 10, 2847),
        interviews: Math.min(prev.interviews + Math.floor(Math.random() * 30) + 5, 1256),
        companies: 150,
        users: Math.min(prev.users + Math.floor(Math.random() * 100) + 20, 5432)
      }));
    }, 100);

    return () => clearTimeout(timer);
  }, [stats.resumes, stats.interviews, stats.users]);

  const features = [
    {
      icon: FileText,
      title: "Resume Analyzer",
      description: "Upload resume → get instant score with AI-powered insights and improvement suggestions",
      color: "text-blue-400"
    },
    {
      icon: Target,
      title: "Skill Gap Detector",
      description: "Shows missing skills & personalized learning plan for your target roles",
      color: "text-green-400"
    },
    {
      icon: MessageCircle,
      title: "Mock Interview",
      description: "AI asks interview questions & scores answers with detailed feedback",
      color: "text-purple-400"
    },
    {
      icon: Briefcase,
      title: "Job Tracker",
      description: "Track applied jobs & status visually with application progress insights",
      color: "text-yellow-400"
    },
    {
      icon: Building,
      title: "Company Insights",
      description: "Explore TCS, Infosys, Wipro, Microsoft hiring process & requirements",
      color: "text-red-400"
    },
    {
      icon: BookOpen,
      title: "Career Blog",
      description: "Latest job trends, tips, interview experiences from industry experts",
      color: "text-cyan-400"
    }
  ];

  const testimonials = [
    {
      quote: "CareerX helped me land my first job at Infosys! The mock interview practice was incredibly realistic.",
      author: "Priya Sharma",
      role: "Software Engineer @ Infosys"
    },
    {
      quote: "The Skill Gap Detector showed me exactly what to study. I got promoted within 6 months!",
      author: "Rahul Verma", 
      role: "Data Analyst @ TCS"
    },
    {
      quote: "Mock Interview practice made me confident and prepared. I cleared 5 interviews in a row!",
      author: "Ananya Patel",
      role: "Product Manager @ Microsoft"
    }
  ];

  const companies = [
    { name: "TCS", logo: "🏢" },
    { name: "Infosys", logo: "🌐" },
    { name: "Capgemini", logo: "💼" },
    { name: "Microsoft", logo: "🚀" },
    { name: "Wipro", logo: "⚡" },
    { name: "Accenture", logo: "🎯" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="animate-fade-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="logo-glow">CareerX</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-2">
              <span className="text-2xl">🚀</span> Launch Your Career with AI-Powered Precision
            </p>
            <p className="text-lg text-muted-foreground/80 mb-12 max-w-2xl mx-auto">
              Get personalized insights, practice interviews, and track your progress with our comprehensive AI career platform
            </p>
          </div>
          
          <div className="animate-fade-up delay-200">
            <Link to="/signup">
              <Button className="btn-hero text-lg px-10 py-6 animate-pulse-red">
                Get Started <Rocket className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="text-4xl font-bold mb-4">Professional Tools</h2>
            <p className="text-xl text-muted-foreground">Everything you need to accelerate your career</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className={`card-glow animate-fade-up delay-${index * 100 + 300}`}>
                  <CardHeader>
                    <div className="flex items-center space-x-3 mb-2">
                      <Icon className={`h-8 w-8 ${feature.color}`} />
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-muted-foreground">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Live Platform Statistics</h2>
            <p className="text-xl text-muted-foreground">Real-time data from our active users</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center animate-fade-up">
              <div className="counter-animate text-4xl md:text-5xl font-bold text-primary mb-2">
                {stats.resumes.toLocaleString()}
              </div>
              <p className="text-muted-foreground">Resumes Analyzed</p>
            </div>
            <div className="text-center animate-fade-up delay-100">
              <div className="counter-animate text-4xl md:text-5xl font-bold text-primary mb-2">
                {stats.interviews.toLocaleString()}
              </div>
              <p className="text-muted-foreground">Interviews Completed</p>
            </div>
            <div className="text-center animate-fade-up delay-200">
              <div className="counter-animate text-4xl md:text-5xl font-bold text-primary mb-2">
                {stats.companies}+
              </div>
              <p className="text-muted-foreground">Companies Listed</p>
            </div>
            <div className="text-center animate-fade-up delay-300">
              <div className="counter-animate text-4xl md:text-5xl font-bold text-primary mb-2">
                {stats.users.toLocaleString()}
              </div>
              <p className="text-muted-foreground">Active Users</p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Preview Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Trusted by Top Companies</h2>
          <p className="text-xl text-muted-foreground mb-12">
            We analyze real hiring trends from industry leaders
          </p>
          
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center">
            {companies.map((company, index) => (
              <div 
                key={company.name}
                className={`flex flex-col items-center space-y-2 animate-fade-up delay-${index * 100 + 200}`}
              >
                <div className="text-4xl">{company.logo}</div>
                <span className="text-sm font-medium text-muted-foreground">{company.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Success Stories</h2>
            <p className="text-xl text-muted-foreground">What our users are saying</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className={`card-glow animate-fade-up delay-${index * 200 + 300}`}>
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex flex-col">
                    <span className="font-semibold">{testimonial.author}</span>
                    <span className="text-sm text-primary">{testimonial.role}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Accelerate Your Career?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of professionals who've transformed their careers with CareerX
          </p>
          <Link to="/signup">
            <Button className="btn-hero text-lg px-10 py-6">
              Start Your Journey <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;