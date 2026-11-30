import { Leaf, RotateCcw } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { resetDemoData } from "@/data/agrichainStore";
import { toast } from "@/components/ui/use-toast";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/farmer", label: "Farmer" },
  { to: "/distributor", label: "Distributor" },
  { to: "/retailer", label: "Retailer" },
  { to: "/scan", label: "Scan & Trace" },
];

export default function Navbar() {
  const location = useLocation();

  const handleReset = () => {
    resetDemoData();
    toast({
      title: "Demo data reset",
      description: "All batches restored to the initial predefined dataset.",
    });
  };

  return (
    <nav className="bg-card/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-6 py-3 flex flex-wrap gap-3 justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <Leaf className="h-7 w-7 text-primary" />
          <span className="text-xl font-bold text-foreground">AgriChain</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.to === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(item.to);

            return (
              <Button
                key={item.to}
                variant={isActive ? "default" : "ghost"}
                size="sm"
                asChild
              >
                <Link to={item.to}>{item.label}</Link>
              </Button>
            );
          })}

          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            title="Reset to predefined demo data"
            className="gap-1.5 ml-1"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Data
          </Button>
        </div>
      </div>
    </nav>
  );
}
