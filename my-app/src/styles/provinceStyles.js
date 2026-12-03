/**
 * @file provinceStyles.js
 * @description External stylesheet for ProvinceOverview component.
 * Manages typography, maps, and highlight columns.
 */

import { StyleSheet } from "react-native";
import { COLORS, FONTS, SPACING, RADIUS } from "../constants/theme";

export const provinceStyles = StyleSheet.create({
  wrapper: {
    backgroundColor: COLORS.bgCard,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  headerBox: {
    alignItems: "center",
    marginBottom: SPACING.lg,
  },
  mainTitle: {
    fontFamily: FONTS.laoBold,
    fontSize: 24,
    lineHeight: 32,
    color: COLORS.textPrimary,
    textAlign: "center",
  },

  contentSection: {
    width: "100%",
  },
  rowLayout: {
    flexDirection: "row",
    gap: 28,
  },
  columnLayout: {
    flexDirection: "column",
    gap: 20,
  },
  column: {
    width: "100%",
  },
  leftColumn: {
    flex: 1.1,
  },
  centerColumn: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  rightColumn: {
    flex: 1.1,
  },

  overviewTag: {
    fontFamily: FONTS.laoBold,
    fontSize: 15,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  infoList: {
    gap: 8,
  },
  infoRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    lineHeight: 20,
  },
  infoLabel: {
    fontFamily: FONTS.laoBold,
    fontSize: 13,
    color: COLORS.textPrimary,
  },
  infoValue: {
    fontFamily: FONTS.laoRegular,
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 20,
    flexShrink: 1,
  },
  linkValue: {
    fontFamily: FONTS.laoRegular,
    fontSize: 13,
    color: COLORS.accent,
    textDecorationLine: "underline",
    lineHeight: 20,
    flexShrink: 1,
  },

  mapImage: {
    width: "100%",
    maxWidth: 280,
    height: 260,
    alignSelf: "center",
    borderRadius: RADIUS.md,
  },

  highlightsList: {
    gap: SPACING.md,
  },
  highlightRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.bgSoft,
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },
  highlightTitle: {
    fontFamily: FONTS.laoMedium,
    fontSize: 13.5,
    color: COLORS.textPrimary,
    flex: 1,
    lineHeight: 20,
  },
});
