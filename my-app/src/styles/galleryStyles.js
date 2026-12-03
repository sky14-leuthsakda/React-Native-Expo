/**
 * @file galleryStyles.js
 * @description External stylesheet for GalleryScreen.
 * Manages screen layout, responsive grid containers, headers, and mobile layout toggle.
 */

import { StyleSheet } from "react-native";
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from "../constants/theme";

export const galleryStyles = StyleSheet.create({
  // Safe area & main screen container
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.bgApp,
  },
  scrollContent: {
    paddingBottom: 60,
  },

  // Destination section header block
  sectionHeaderContainer: {
    marginTop: SPACING.xl,
    marginBottom: SPACING.md,
    paddingHorizontal: SPACING.lg,
    gap: SPACING.xs,
  },
  sectionHeaderTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: COLORS.bgSoft,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    gap: 6,
  },
  sectionBadgeText: {
    fontFamily: FONTS.laoMedium,
    fontSize: 12,
    color: COLORS.accent,
  },

  // Layout toggle controls (Single Column vs Grid)
  layoutToggleContainer: {
    flexDirection: "row",
    backgroundColor: COLORS.borderLight,
    padding: 3,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  layoutToggleBtn: {
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.sm,
  },
  layoutToggleBtnActive: {
    backgroundColor: COLORS.bgCard,
    ...SHADOWS.badge,
  },

  // Section titles
  sectionTitle: {
    fontFamily: FONTS.laoBold,
    fontSize: 22,
    lineHeight: 30,
    color: COLORS.textPrimary,
    marginTop: 4,
  },
  sectionSubtitle: {
    fontFamily: FONTS.laoRegular,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.textSecondary,
  },

  // Grid container: flex row with wrap for multi-column cards
  gridContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: SPACING.lg,
    justifyContent: "space-between",
    alignItems: "flex-start",
    width: "100%",
  },
});
