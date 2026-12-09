"use client"
import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

const THEMES = ["protocol", "api", "contributing"]

function getThemeFromPath(pathname: string): string {
  const section = pathname.split("/")[1]
  return THEMES.includes(section) ? section : "protocol"
}

export function ThemeProvider() {
  const pathname = usePathname()

  useLayoutEffect(() => {
    const root = document.documentElement
    root.classList.remove(...THEMES)
    root.classList.add(getThemeFromPath(pathname))
  }, [pathname])

  return null
}
