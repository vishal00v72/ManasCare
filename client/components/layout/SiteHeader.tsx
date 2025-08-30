import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function SiteHeader() {
  const { user, logout } = useAuth();
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md brand-gradient" />
          <span className="text-xl font-extrabold tracking-tight">ManasCare</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          <NavItem to="/" label="Home" />
          <NavItem to="/support" label="Support" />
          {user?.role === "admin" && <NavItem to="/admin" label="Admin" />}
        </nav>
        <div className="flex items-center gap-2">
          {!user ? (
            <Button asChild>
              <Link to="/login">Login</Link>
            </Button>
          ) : (
            <div className="flex items-center gap-3">
              <span className="hidden text-sm text-muted-foreground md:inline">{user.email}</span>
              <Button variant="outline" onClick={logout}>Logout</Button>
            </div>
          )}
          <Button variant="outline" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}

function NavItem({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "text-sm font-medium text-foreground/80 transition-colors hover:text-foreground",
          isActive && "text-foreground",
        )
      }
    >
      {label}
    </NavLink>
  );
}
