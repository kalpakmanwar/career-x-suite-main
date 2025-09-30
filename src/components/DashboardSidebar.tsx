import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  FileText, 
  Target, 
  MessageCircle, 
  Building, 
  User, 
  LogOut 
} from "lucide-react";
import { Button } from "@/components/ui/button";

const DashboardSidebar = () => {
  const location = useLocation();
  
  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Resume Analyzer", href: "/resume-analyzer", icon: FileText },
    { name: "Skill Gap", href: "/skill-gap", icon: Target },
    { name: "Mock Interview", href: "/mock-interview", icon: MessageCircle },
    { name: "Company Insights", href: "/company-insights", icon: Building },
    { name: "Profile", href: "/profile", icon: User },
  ];

  const isActive = (href: string) => location.pathname === href;

  return (
    <div className="w-64 bg-card border-r border-border h-full">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <Link to="/" className="flex items-center space-x-2">
          <span className="text-2xl font-bold text-foreground">
            Career<span className="text-primary logo-glow">X</span>
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive(item.href)
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="absolute bottom-4 left-4 right-4">
        <Button 
          variant="outline" 
          className="w-full justify-start"
          onClick={() => window.location.href = "/"}
        >
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  );
};

export default DashboardSidebar;