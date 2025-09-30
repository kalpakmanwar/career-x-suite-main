import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import DashboardSidebar from "@/components/DashboardSidebar";
import Navbar from "@/components/Navbar";
import { Building, Search, MapPin, Users, TrendingUp, ExternalLink } from "lucide-react";
import { useLocation } from "react-router-dom";

const CompanyInsights = () => {
  const location = useLocation();
  const isDashboardRoute = location.pathname !== "/company-insights";
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Tech Giants", "Consulting", "Startups", "Product"];

  const companies = [
    {
      name: "Tata Consultancy Services (TCS)",
      logo: "🏢",
      category: "Consulting",
      employees: "600K+",
      location: "Mumbai, India",
      openRoles: 1250,
      hiringTrend: "High",
      skills: ["Java", "Spring Boot", "Angular", "AWS", "Microservices"],
      interviewProcess: {
        rounds: 4,
        duration: "3-4 weeks",
        difficulty: "Medium"
      },
      salaryRange: "₹4-12 LPA",
      description: "Global IT services, consulting and business solutions organization"
    },
    {
      name: "Infosys",
      logo: "🌐",
      category: "Consulting", 
      employees: "350K+",
      location: "Bengaluru, India",
      openRoles: 980,
      hiringTrend: "High",
      skills: ["Python", "Java", ".NET", "React", "Cloud Computing"],
      interviewProcess: {
        rounds: 3,
        duration: "2-3 weeks",
        difficulty: "Medium"
      },
      salaryRange: "₹5-15 LPA",
      description: "Digital services and consulting company helping clients navigate digital transformation"
    },
    {
      name: "Microsoft",
      logo: "🚀",
      category: "Tech Giants",
      employees: "220K+",
      location: "Seattle, USA (Remote Available)",
      openRoles: 450,
      hiringTrend: "Medium",
      skills: ["C#", "Azure", "TypeScript", "React", "Machine Learning"],
      interviewProcess: {
        rounds: 5,
        duration: "4-6 weeks",
        difficulty: "Hard"
      },
      salaryRange: "₹25-60 LPA",
      description: "Technology corporation developing, licensing, and supporting software and services"
    },
    {
      name: "Wipro",
      logo: "⚡",
      category: "Consulting",
      employees: "240K+",
      location: "Bengaluru, India",
      openRoles: 750,
      hiringTrend: "Medium",
      skills: ["Java", "Python", "Salesforce", "SAP", "DevOps"],
      interviewProcess: {
        rounds: 3,
        duration: "2-4 weeks",
        difficulty: "Medium"
      },
      salaryRange: "₹4-18 LPA",
      description: "IT services company providing digital transformation and consulting services"
    },
    {
      name: "Capgemini",
      logo: "💼",
      category: "Consulting",
      employees: "350K+",
      location: "Paris, France (Global)",
      openRoles: 620,
      hiringTrend: "High",
      skills: ["Java", "Angular", "Node.js", "Cloud", "Data Analytics"],
      interviewProcess: {
        rounds: 4,
        duration: "3-5 weeks",
        difficulty: "Medium"
      },
      salaryRange: "₹6-20 LPA",
      description: "Consulting, technology services and digital transformation company"
    },
    {
      name: "Accenture",
      logo: "🎯",
      category: "Consulting",
      employees: "700K+",
      location: "Dublin, Ireland (Global)",
      openRoles: 890,
      hiringTrend: "High",
      skills: ["JavaScript", "React", "Node.js", "Azure", "Agile"],
      interviewProcess: {
        rounds: 3,
        duration: "2-3 weeks",
        difficulty: "Medium"
      },
      salaryRange: "₹5-22 LPA",
      description: "Professional services company with leading capabilities in digital, cloud and security"
    }
  ];

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         company.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === "All" || company.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "High": return "bg-green-500/20 text-green-400 border-green-500/30";
      case "Medium": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "Low": return "bg-red-500/20 text-red-400 border-red-500/30";
      default: return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy": return "text-green-400";
      case "Medium": return "text-yellow-400";
      case "Hard": return "text-red-400";
      default: return "text-gray-400";
    }
  };

  const Layout = ({ children }: { children: React.ReactNode }) => {
    if (isDashboardRoute) {
      return (
        <div className="flex min-h-screen bg-background">
          <DashboardSidebar />
          <div className="flex-1 p-8">
            {children}
          </div>
        </div>
      );
    }
    
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-16 p-8">
          {children}
        </div>
      </div>
    );
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Company Insights</h1>
          <p className="text-muted-foreground">
            Explore hiring patterns, requirements, and interview processes at top companies
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="card-glow mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search companies or skills..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className="whitespace-nowrap"
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Company Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredCompanies.map((company, index) => (
            <Card key={company.name} className={`card-glow animate-fade-up delay-${index * 100}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-3xl">{company.logo}</div>
                    <div>
                      <CardTitle className="text-lg">{company.name}</CardTitle>
                      <CardDescription className="flex items-center space-x-2 mt-1">
                        <MapPin className="h-3 w-3" />
                        <span>{company.location}</span>
                      </CardDescription>
                    </div>
                  </div>
                  <Badge className={getTrendColor(company.hiringTrend)}>
                    {company.hiringTrend} Hiring
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  {company.description}
                </p>
                
                {/* Key Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{company.employees}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Building className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{company.openRoles} open roles</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{company.salaryRange}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm">Interview: </span>
                    <span className={`text-sm font-medium ${getDifficultyColor(company.interviewProcess.difficulty)}`}>
                      {company.interviewProcess.difficulty}
                    </span>
                  </div>
                </div>

                {/* Skills */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium mb-2">Key Skills</h4>
                  <div className="flex flex-wrap gap-1">
                    {company.skills.slice(0, 5).map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Interview Process */}
                <div className="bg-muted rounded-lg p-3 mb-4">
                  <h4 className="text-sm font-medium mb-2">Interview Process</h4>
                  <div className="text-xs text-muted-foreground space-y-1">
                    <p>• {company.interviewProcess.rounds} rounds over {company.interviewProcess.duration}</p>
                    <p>• Difficulty: {company.interviewProcess.difficulty}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <Button size="sm" className="flex-1">
                    View Details
                    <ExternalLink className="h-3 w-3 ml-1" />
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    Apply Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredCompanies.length === 0 && (
          <Card className="card-glow">
            <CardContent className="pt-6">
              <div className="text-center py-8">
                <Building className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No companies found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search or filter criteria
                </p>
                <Button onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}>
                  Clear Filters
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
};

export default CompanyInsights;