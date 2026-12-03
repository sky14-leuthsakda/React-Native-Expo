import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";
import { galleryStyles as styles } from "../styles/galleryStyles";

/**
 * @param {{ tag: string, title: string, subtitle: string }} props
 */
export function TopBarSection({ tag, title, subtitle }) {
  return (
    <View style={styles.topHeaderCard}>
      <View style={styles.topBadgeRow}>
        <Ionicons name="sparkles-outline" size={14} color={COLORS.accent} />
        <Text style={styles.topBadgeText}>{tag}</Text>
      </View>
      <Text style={styles.appTitle}>{title}</Text>
      <Text style={styles.appSubtitle}>{subtitle}</Text>
    </View>
  );
}