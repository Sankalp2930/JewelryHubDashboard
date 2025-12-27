import {
  Upload,
  TrendingUp,
  MessageSquare,
  Globe,
  Package,
  FileText,
  FolderOpen,
  Lock,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface AccessibleSection {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: "blue" | "green" | "purple" | "amber" | "red" | "slate";
  href?: string;
}

const sections: AccessibleSection[] = [
  {
    title: "File Upload",
    description:
      "Upload and manage internal files, certificates, and documents",
    icon: <Upload className="h-6 w-6" />,
    color: "blue",
  },
  {
    title: "Production Priority",
    description: "Track production priorities and manufacturing schedules",
    icon: <TrendingUp className="h-6 w-6" />,
    color: "green",
  },
  {
    title: "Quoter",
    description: "Generate and manage jewelry quotations for clients",
    icon: <MessageSquare className="h-6 w-6" />,
    color: "purple",
  },
  {
    title: "Web",
    description: "Website tools and preview portal configuration",
    icon: <Globe className="h-6 w-6" />,
    color: "amber",
  },
  {
    title: "SOPO",
    description: "Sales operations portal and customer details",
    icon: <Package className="h-6 w-6" />,
    color: "red",
  },
  {
    title: "CTME",
    description: "Manufacturing and team coordination system",
    icon: <FileText className="h-6 w-6" />,
    color: "slate",
  },
  {
    title: "Catalog",
    description: "Browse and manage jewelry catalog and inventory",
    icon: <FolderOpen className="h-6 w-6" />,
    color: "blue",
  },
  {
    title: "Admin",
    description: "User management, roles, and access control",
    icon: <Lock className="h-6 w-6" />,
    color: "red",
  },
];

const colorMap = {
  blue: "bg-blue-50 border-blue-200 text-blue-700 hover:border-blue-300",
  green: "bg-green-50 border-green-200 text-green-700 hover:border-green-300",
  purple:
    "bg-purple-50 border-purple-200 text-purple-700 hover:border-purple-300",
  amber: "bg-amber-50 border-amber-200 text-amber-700 hover:border-amber-300",
  red: "bg-red-50 border-red-200 text-red-700 hover:border-red-300",
  slate: "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300",
};

export function WelcomeSection({
  userName = "Sankalp",
}: {
  userName?: string;
}) {
  const navigate = useNavigate();

  const handleSectionClick = (title: string) => {
    if (title === "File Upload") {
      navigate("/file-upload");
    } else if (title === "Quoter") {
      navigate("/quoter");
    } else if (title === "Catalog") {
      navigate("/catalog");
    } else if (title === "Production Priority") {
      navigate("/production-priority");
    }
  };

  return (
    <div className="rounded-lg border-2 border-slate-200 bg-white p-4 sm:p-6 md:p-8">
      <div className="text-center mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
          Welcome, {userName} 👋
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Here are your accessible sections:
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {sections.map((section, index) => (
          <button
            key={index}
            onClick={() => handleSectionClick(section.title)}
            className={`rounded-lg border-2 p-3 sm:p-4 transition-all hover:shadow-md text-left group ${colorMap[section.color]}`}
            title={section.description}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="p-1.5 sm:p-2 bg-white rounded-lg">
                {section.icon}
              </div>
              <ArrowRight className="h-3 sm:h-4 w-3 sm:w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <h3 className="font-semibold text-xs sm:text-sm mb-1">
              {section.title}
            </h3>
            <p className="text-xs opacity-75 leading-relaxed">
              {section.description}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
