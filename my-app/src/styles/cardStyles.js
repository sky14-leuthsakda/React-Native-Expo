/**
 * @file cardStyles.js
 * @description External stylesheet for DestinationCard component.
 * Ensures strict equal heights in grid view, clean badge positioning,
 * and Red & White theme styling.
 */

import { StyleSheet } from "react-native";
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from "../constants/theme";

export const cardStyles = StyleSheet.create({
  // Main card container with independent height per card
  cardContainer: {
    width: "100%",
    backgroundColor: COLORS.bgCard,
    borderRadius: RADIUS.lg,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
    ...SHADOWS.card,
  },

  // Image container wrapper
  imageWrapper: {
    position: "relative",
    width: "100%",
    height: 165,
    backgroundColor: COLORS.bgSoft,
  },
  cardImage: {
    width: "100%",
    height: "100%",
  },

  // Fallback placeholder container if image fails or is loading
  imageFallback: {
    width: "100%",
    height: "100%",
    backgroundColor: COLORS.bgSoft,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  fallbackText: {
    fontFamily: FONTS.laoRegular,
    fontSize: 11,
    color: COLORS.accent,
  },

  // Floating highlight badge (top-left over image) - Solid Red for Red & White theme
  floatingBadge: {
    position: "absolute",
    top: SPACING.sm,
    left: SPACING.sm,
    backgroundColor: COLORS.accent,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    maxWidth: "58%",
    ...SHADOWS.badge,
  },
  badgeText: {
    color: COLORS.white,
    fontFamily: FONTS.laoMedium,
    fontSize: 11,
    lineHeight: 16,
  },

  // Floating rating badge (top-right over image)
  floatingRating: {
    position: "absolute",
    top: SPACING.sm,
    right: SPACING.sm,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: RADIUS.full,
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    ...SHADOWS.badge,
  },
  ratingNumber: {
    fontFamily: FONTS.lexendBold,
    fontSize: 11.5,
    color: COLORS.textPrimary,
  },

  // Card body content container
  contentBox: {
    flex: 1,
    padding: SPACING.md,
    justifyContent: "space-between",
  },

  // Meta row: Category pill & Location
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
    gap: 4,
  },
  categoryBadge: {
    backgroundColor: COLORS.bgSoft,
    paddingHorizontal: SPACING.xs + 4,
    paddingVertical: 2,
    borderRadius: RADIUS.xs,
  },
  categoryText: {
    fontFamily: FONTS.laoMedium,
    fontSize: 10.5,
    color: COLORS.accent,
  },
  locationGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    flexShrink: 1,
  },
  locationText: {
    fontFamily: FONTS.laoRegular,
    fontSize: 11,
    color: COLORS.textMuted,
  },

  // Place title (fixed height area for equal grid rows)
  cardTitle: {
    fontFamily: FONTS.laoBold,
    fontSize: 14.5,
    lineHeight: 20,
    color: COLORS.textPrimary,
    marginBottom: 4,
    height: 22,
  },

  // Description area
  cardDescription: {
    fontFamily: FONTS.laoRegular,
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  collapsedDesc: {
    height: 34,
  },

  // Action footer row (bottom action bar)
  actionFooterRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: SPACING.xs,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  reviewSummaryRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  reviewCountText: {
    fontFamily: FONTS.laoRegular,
    fontSize: 11,
    color: COLORS.textMuted,
  },

  // Read more / Collapse button - Primary Red
  readMoreBtn: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: SPACING.md,
    paddingVertical: 5,
    borderRadius: RADIUS.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  readMoreBtnActive: {
    backgroundColor: COLORS.accentHover,
  },
  btnText: {
    color: COLORS.white,
    fontFamily: FONTS.laoMedium,
    fontSize: 11.5,
  },
});
