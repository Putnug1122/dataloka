import { Link, usePage } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import AppearanceToggleDropdown from "@/components/appearance-dropdown";
import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface HeaderProps {
  showNav?: boolean;
}

export function Header({ showNav = true }: HeaderProps) {
  const { url } = usePage();

  const isActive = (href: string) => {
    if (href === "/") {
      return url === "/";
    }

    return url === href || url.startsWith(`${href}/`);
  };

  const navItems = [
    { href: "/dashboard", title: "Dashboard" },
    { href: "/data-selection", title: "Pilihan Data" },
    { href: "/analysis", title: "Analisis" },
    { href: "/iku", title: "IKU Daerah" },
    { href: "/geografis", title: "Geografis" },
    { href: "/testimonials", title: "Testimoni" },
  ];

  const othersItems = [{ href: "/dokumentasi", title: "Dokumentasi" }];

  const isOthersActive = othersItems.some((item) => isActive(item.href));

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background px-6">
      <Link className="flex items-center gap-2 font-semibold" href="/">
        <img
          src="/images/logo.svg"
          alt="Dataloka Lebong"
          className="h-12 w-auto"
        />
      </Link>
      {showNav && (
        <nav className="hidden md:flex flex-1 items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive(item.href)
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground"
              }`}
              href={item.href}
            >
              {item.title}
            </Link>
          ))}

          {/* Others Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isOthersActive
                  ? "text-primary border-b-2 border-primary"
                  : "text-muted-foreground"
              }`}
            >
                Lain-lain
                <ChevronDown className="ml-1 h-4 w-4" />
            </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {othersItems.map((item) => (
                <DropdownMenuItem key={item.href} asChild>
                <Link
                  href={item.href}
                  className={`w-full ${
                    isActive(item.href)
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                    {item.title}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>
      )}
      <div className="ml-auto flex items-center gap-4">
        <AppearanceToggleDropdown />
      </div>
    </header>
  );
}
