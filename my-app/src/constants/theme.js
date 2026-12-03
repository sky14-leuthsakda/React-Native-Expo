/**
 * @file theme.js
 * @description Central design tokens for colors, typography, spacing, radius, and shadows.
 * Acts as the single source of truth to maintain consistent styling across the entire app.
 * Red & White Theme Palette.
 */

export const COLORS = {
  // App background colors (Clean White & Soft Ivory)
  bgApp: "#FAFAFA",
  bgCard: "#FFFFFF",
  bgSoft: "#FEF2F2", // Soft rose/red tint for badge cards and backgrounds
  
  // Typography colors
  textPrimary: "#0F172A",
  textSecondary: "#475569",
  textMuted: "#64748B",
  
  // Accent & brand colors (Crimson Red Palette)
  accent: "#DC2626",      // Primary red for buttons, active tabs, and primary icons
  accentHover: "#B91C1C", // Darker red for active press states
  accentSoft: "#FEF2F2",  // Light rose tint for pills and badge highlights
  accentDark: "#991B1B",  // Deep burgundy red
  
  // Border colors
  border: "#FEE2E2",      // Subtle light red/rose border for harmonious separation
  borderLight: "#FFF1F2", // Ultra-light border separator
  
  // Rating & badge colors
  star: "#F59E0B",                  // Amber Gold for star ratings (stands out beautifully on white)
  starBackground: "#FEF3C7",
  badgeBg: "rgba(15, 23, 42, 0.75)",// Translucent dark overlay for images
  badgeText: "#FFFFFF",
  badgeAccentBg: "#FEF2F2",         // Red theme badge background
  badgeAccentText: "#DC2626",       // Red theme badge text
  badgeSpecialBg: "#DC2626",        // Solid primary red badge
  
  // Base neutral colors
  white: "#FFFFFF",
  dark: "#0F172A",
};

export const FONTS = {
  // English / Number fonts
  lexendRegular: "Lexend_400Regular",
  lexendSemiBold: "Lexend_600SemiBold",
  lexendBold: "Lexend_700Bold",

  // Lao Typography
  laoRegular: "NotoSansLao_400Regular",
  laoMedium: "NotoSansLao_500Medium",
  laoBold: "NotoSansLao_700Bold",
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
};

export const RADIUS = {
  xs: 4,
  sm: 6,
  md: 10,
  lg: 16,
  xl: 20,
  full: 9999,
};

export const SHADOWS = {
  card: {
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  badge: {
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
};
