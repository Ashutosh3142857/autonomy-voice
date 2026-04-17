"use client";

import type { Team } from "@stackframe/stack";
import {
  AudioLines,
  Brain,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  Database,
  FileText,
  Home,
  Key,
  LogOut,
  Megaphone,
  Phone,
  Settings,
  TrendingUp,
  Workflow,
  Wrench,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React, { useRef } from "react";

import ThemeToggle from "@/components/ThemeSwitcher";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useAppConfig } from "@/context/AppConfigContext";
import type { LocalUser } from "@/lib/auth";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";

// Lazy load SelectedTeamSwitcher - we'll pass selectedTeam from our context
const StackTeamSwitcher = React.lazy(() =>
  import("@stackframe/stack").then((mod) => ({
    default: mod.SelectedTeamSwitcher,
  }))
);

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { state, isMobile, setOpenMobile } = useSidebar();
  const { provider, getSelectedTeam, logout, user } = useAuth();
  const { config } = useAppConfig();

  // On mobile the sidebar renders as a full-width sheet overlay, so treat it
  // as always "expanded" regardless of the desktop collapsed/expanded state.
  const effectiveState = isMobile ? "expanded" : state;

  // Get selected team for Stack auth (cast to Team type from Stack)
  // Stabilize the reference so SelectedTeamSwitcher only sees a change when the team ID changes,
  // preventing unnecessary PATCH calls to Stack Auth on every route navigation.
  const selectedTeamRef = useRef<Team | null>(null);
  const rawSelectedTeam = provider === "stack" && getSelectedTeam ? getSelectedTeam() as Team | null : null;
  if (rawSelectedTeam?.id !== selectedTeamRef.current?.id) {
    selectedTeamRef.current = rawSelectedTeam;
  }
  const selectedTeam = selectedTeamRef.current;

  // Version info from app config context
  const versionInfo = config ? { ui: config.uiVersion, api: config.apiVersion } : null;

  const isActive = (path: string) => {
    return pathname.startsWith(path);
  };


  // Organize navigation into sections
  const overviewSection = [
    {
      title: "Overview",
      url: "/overview",
      icon: Home,
    },
  ];

  const buildSection = [
        {
          title: "Voice Agents",
          url: "/workflow",
          icon: Workflow,
        },
        {
          title: "Campaigns",
          url: "/campaigns",
          icon: Megaphone,
        },
        // {
        //   title: "Automation",
        //   url: "/automation",
        //   icon: Zap,
        // },
        {
          title: "Models",
          url: "/model-configurations",
          icon: Brain,
        },
        {
          title: "Telephony",
          url: "/telephony-configurations",
          icon: Phone,
        },
        {
          title: "Tools",
          url: "/tools",
          icon: Wrench,
        },
        {
          title: "Files",
          url: "/files",
          icon: Database,
        },
        {
          title: "Recordings",
          url: "/recordings",
          icon: AudioLines,
        },
        // {
        //   title: "Integrations",
        //   url: "/integrations",
        //   icon: Plug,
        // },
        {
          title: "Developers",
          url: "/api-keys",
          icon: Key,
        },
      ];

  const observeSection = [
    {
      title: "Usage",
      url: "/usage",
      icon: TrendingUp,
    },
    {
      title: "Reports",
      url: "/reports",
      icon: FileText,
    },
    // {
    //   title: "LoopTalk",
    //   url: "/looptalk",
    //   icon: MessageSquare,
    // },
  ];

  const handleMobileNavClick = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
  };

  const SidebarLink = ({ item }: { item: typeof overviewSection[0] }) => {
    const isItemActive = isActive(item.url);
    const Icon = item.icon;

    if (effectiveState === "collapsed") {
      return (
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger asChild>
              <SidebarMenuButton
                asChild
                className={cn(
                  "hover:bg-accent hover:text-accent-foreground",
                  isItemActive && "bg-accent text-accent-foreground"
                )}
              >
                <Link href={item.url} onClick={handleMobileNavClick}>
                  <Icon className="h-4 w-4" />
                  <span className="sr-only">{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p>{item.title}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    }

    return (
      <SidebarMenuButton
        asChild
        className={cn(
          "hover:bg-accent hover:text-accent-foreground",
          isItemActive && "bg-accent text-accent-foreground"
        )}
      >
        <Link href={item.url} onClick={handleMobileNavClick}>
          <Icon className="h-4 w-4" />
          <span>{item.title}</span>
        </Link>
      </SidebarMenuButton>
    );
  };

  return (
    <Sidebar collapsible="icon" className="border-r">
      <SidebarHeader className="border-b px-3 py-4" style={{background: 'linear-gradient(180deg, oklch(from var(--av-purple-500) l c h / 0.04) 0%, transparent 100%)'}}>
        <div className="flex items-center justify-between">
          {/* Logo - only show when expanded */}
          {effectiveState === "expanded" && (
            <Link
              href="/"
              className="flex items-center gap-2.5 px-1"
            >
              <svg width="28" height="28" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" style={{flexShrink: 0}}>
                <defs>
                  <linearGradient id="al1" x1="0%" y1="0%" x2="60%" y2="100%">
                    <stop offset="0%" stopColor="#8b21e8"/>
                    <stop offset="100%" stopColor="#3b0a8a"/>
                  </linearGradient>
                  <linearGradient id="al2" x1="100%" y1="0%" x2="40%" y2="100%">
                    <stop offset="0%" stopColor="#9d2ef5"/>
                    <stop offset="100%" stopColor="#4a0fa3"/>
                  </linearGradient>
                  <linearGradient id="al3" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6010b8"/>
                    <stop offset="100%" stopColor="#1a0050"/>
                  </linearGradient>
                </defs>
                <path d="M18,178 C16,174 14,168 18,162 L62,28 C65,18 72,14 80,16 C88,18 90,26 87,34 L44,168 C42,176 36,182 28,181 C22,180 19,179 18,178Z" fill="url(#al1)"/>
                <path d="M28,178 L70,44 L80,30 L75,24 L55,26 L36,172Z" fill="url(#al3)" opacity="0.5"/>
                <path d="M114,34 C111,24 116,16 126,16 C134,16 140,22 142,30 L182,150 C185,160 182,170 174,174 C166,178 158,172 155,162 L126,88 L158,168 C162,178 156,186 146,185 C138,184 132,176 130,166 L94,36 C91,26 96,18 106,17 C112,16 116,22 114,34Z" fill="url(#al2)"/>
                <path d="M126,20 L120,22 L110,28 L146,156 L138,170 L155,165 L126,88 L160,162 L168,158Z" fill="url(#al3)" opacity="0.5"/>
                <path d="M50,116 C48,108 54,102 62,102 L138,102 C146,102 150,108 148,116 C146,124 140,128 132,128 L60,128 C52,128 52,124 50,116Z" fill="url(#al1)"/>
                <path d="M30,160 C28,148 34,136 46,128 L62,128 C58,136 56,148 60,160 C64,172 60,180 50,180 C38,180 32,172 30,160Z" fill="url(#al2)"/>
              </svg>
              <div className="flex flex-col leading-none">
                <span className="text-[15px] font-bold tracking-tight" style={{fontFamily: "'Syne', sans-serif", letterSpacing: '-0.02em'}}>Autonomy Voice</span>
                <span className="text-[10px] font-semibold tracking-widest uppercase" style={{color: 'var(--av-purple-400)', opacity: 0.8}}>AI Platform</span>
              </div>
              {versionInfo && (
                <span className="text-xs font-normal text-muted-foreground">
                  v{versionInfo.ui}
                </span>
              )}
            </Link>
          )}
          {/* Collapsed logo icon */}
          {effectiveState === "collapsed" && (
            <Link href="/" className="mx-auto flex items-center justify-center mb-1">
              <svg width="24" height="24" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="al1c" x1="0%" y1="0%" x2="60%" y2="100%">
                    <stop offset="0%" stopColor="#8b21e8"/>
                    <stop offset="100%" stopColor="#3b0a8a"/>
                  </linearGradient>
                  <linearGradient id="al2c" x1="100%" y1="0%" x2="40%" y2="100%">
                    <stop offset="0%" stopColor="#9d2ef5"/>
                    <stop offset="100%" stopColor="#4a0fa3"/>
                  </linearGradient>
                  <linearGradient id="al3c" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6010b8"/>
                    <stop offset="100%" stopColor="#1a0050"/>
                  </linearGradient>
                </defs>
                <path d="M18,178 C16,174 14,168 18,162 L62,28 C65,18 72,14 80,16 C88,18 90,26 87,34 L44,168 C42,176 36,182 28,181 C22,180 19,179 18,178Z" fill="url(#al1c)"/>
                <path d="M28,178 L70,44 L80,30 L75,24 L55,26 L36,172Z" fill="url(#al3c)" opacity="0.5"/>
                <path d="M114,34 C111,24 116,16 126,16 C134,16 140,22 142,30 L182,150 C185,160 182,170 174,174 C166,178 158,172 155,162 L126,88 L158,168 C162,178 156,186 146,185 C138,184 132,176 130,166 L94,36 C91,26 96,18 106,17 C112,16 116,22 114,34Z" fill="url(#al2c)"/>
                <path d="M50,116 C48,108 54,102 62,102 L138,102 C146,102 150,108 148,116 C146,124 140,128 132,128 L60,128 C52,128 52,124 50,116Z" fill="url(#al1c)"/>
                <path d="M30,160 C28,148 34,136 46,128 L62,128 C58,136 56,148 60,160 C64,172 60,180 50,180 C38,180 32,172 30,160Z" fill="url(#al2c)"/>
              </svg>
            </Link>
          )}
          {/* Toggle button - center it when collapsed */}
          <SidebarTrigger className={cn(
            "hover:bg-accent",
            effectiveState === "collapsed" && "mx-auto"
          )}>
            {effectiveState === "expanded" ? (
              <ChevronLeft className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </SidebarTrigger>
        </div>

        {/* Team Switcher for Stack Auth - at the top */}
        {provider === "stack" && effectiveState === "expanded" && (
          <div className="mt-3">
            <React.Suspense
              fallback={
                <div className="h-9 w-full animate-pulse bg-muted rounded" />
              }
            >
              <StackTeamSwitcher
                selectedTeam={selectedTeam || undefined}
                onChange={() => {
                  router.refresh();
                }}
              />
            </React.Suspense>
          </div>
        )}

      </SidebarHeader>

      <SidebarContent className={cn(
        effectiveState === "collapsed" && "px-0"
      )}>
        {/* Overview Section */}
        <SidebarGroup className="mt-2">
          <SidebarMenu>
            {overviewSection.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarLink item={item} />
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        {/* BUILD Section */}
        {buildSection.length > 0 && (
          <SidebarGroup className="mt-6">
            {effectiveState === "expanded" && (
              <SidebarGroupLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                BUILD
              </SidebarGroupLabel>
            )}
            <SidebarMenu>
              {buildSection.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarLink item={item} />
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        )}

        {/* OBSERVE Section */}
        <SidebarGroup className="mt-6">
          {effectiveState === "expanded" && (
            <SidebarGroupLabel className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              OBSERVE
            </SidebarGroupLabel>
          )}
          <SidebarMenu>
            {observeSection.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarLink item={item} />
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className={cn(
        "border-t p-4",
        effectiveState === "collapsed" && "p-2"
      )}>
        {/* Bottom Actions */}
        <div className="space-y-2">
          {/* User Button - for local/OSS mode */}
          {provider !== "stack" && (
            <div className={cn(
              "flex",
              effectiveState === "collapsed" ? "justify-center" : "justify-start"
            )}>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full h-8 w-8 cursor-pointer">
                    <span className="text-xs font-medium">
                      {(user?.displayName || (user as LocalUser | undefined)?.email || "")
                        .split(/[\s@]/)
                        .filter(Boolean)
                        .slice(0, 2)
                        .map((s: string) => s[0]?.toUpperCase())
                        .join("")
                        || "U"}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent side="top" align="start" className="w-56">
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      {(user as LocalUser | undefined)?.email && (
                        <p className="text-xs text-muted-foreground">{(user as LocalUser).email}</p>
                      )}
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push("/settings")} className="cursor-pointer">
                    <Settings className="mr-2 h-4 w-4" />
                    Platform Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => logout()} className="cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}

          {/* User Button - for Stack auth */}
          {provider === "stack" && (
            <div className={cn(
              "flex",
              effectiveState === "collapsed" ? "justify-center" : "justify-start"
            )}>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full h-8 w-8 cursor-pointer">
                    <span className="text-xs font-medium">
                      {(user?.displayName || (user as { primaryEmail?: string })?.primaryEmail || "")
                        .split(/[\s@]/)
                        .filter(Boolean)
                        .slice(0, 2)
                        .map((s: string) => s[0]?.toUpperCase())
                        .join("")
                        || "U"}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent side="top" align="start" className="w-56">
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      {user?.displayName && (
                        <p className="text-sm font-medium">{user.displayName}</p>
                      )}
                      {(user as { primaryEmail?: string })?.primaryEmail && (
                        <p className="text-xs text-muted-foreground">{(user as { primaryEmail?: string }).primaryEmail}</p>
                      )}
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push("/handler/account-settings")} className="cursor-pointer">
                    <Settings className="mr-2 h-4 w-4" />
                    Account settings
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/settings")} className="cursor-pointer">
                    <Settings className="mr-2 h-4 w-4" />
                    Platform Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push("/usage")} className="cursor-pointer">
                    <CircleDollarSign className="mr-2 h-4 w-4" />
                    Usage
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => logout()} className="cursor-pointer">
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}

          {/* Theme Toggle - at the very bottom */}
          <div className={cn(
            "mt-2 pt-2 border-t",
            effectiveState === "collapsed" ? "flex justify-center" : ""
          )}>
            {effectiveState === "collapsed" ? (
              <TooltipProvider delayDuration={0}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div>
                      <ThemeToggle
                        showLabel={false}
                        className="hover:bg-accent hover:text-accent-foreground"
                      />
                    </div>
                  </TooltipTrigger>
                  <TooltipContent side="right">
                    <p>Toggle theme</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            ) : (
              <ThemeToggle
                showLabel={true}
                className="hover:bg-accent hover:text-accent-foreground"
              />
            )}
          </div>

        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
