"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { docsNavigation } from "@/lib/site-navigation";

export function DocsSidebar() {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = contentRef.current;
    const active = content?.querySelector("[data-active=true]");
    if (!content || !active) return;

    const box = content.getBoundingClientRect();
    const item = active.getBoundingClientRect();
    if (item.top < box.top || item.bottom > box.bottom) {
      content.scrollTop +=
        item.top - box.top - box.height / 2 + item.height / 2;
    }
  }, [pathname]);

  return (
    <Sidebar
      className="sticky top-16 z-30 -ml-4 hidden h-[calc(100svh-4rem)] w-65 shrink-0 overscroll-none bg-transparent lg:flex"
      collapsible="none"
    >
      <SidebarContent
        ref={contentRef}
        className="scroll-fade no-scrollbar pt-11 pb-10"
      >
        {docsNavigation.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel className="text-[13px]">
              {group.title}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-px">
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === item.href}
                      className="text-foreground hover:bg-sidebar-accent/50 active:bg-sidebar-accent/50 h-9 font-medium"
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpenMobile(false)}
                      >
                        {item.title}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
