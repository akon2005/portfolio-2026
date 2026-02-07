"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider, type ThemeProviderProps as NextThemeProviderProps } from "next-themes";

// Define simpler props interface if necessary to avoid type incompatibilities,
// or just use NextThemeProviderProps directly if compatible.
// Here we just re-export or wrap.
export function ThemeProvider({ children, ...props }: NextThemeProviderProps) {
    return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
