import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";
import { galleryStyles as styles } from "../styles/galleryStyles";
import { PlaceRowCard } from "./PlaceRowCard";

/**
 * @param {{
 *   title: string,
 *   iconName: keyof typeof Ionicons.glyphMap,
 *   items: import("../data/placesData").PlaceItem[]
 * }} props
 */
export function SectionBlock({ title, iconName, items }) {
  return (
    <View style={styles.sectionContainer}>
      <View style={styles.sectionHeaderRow}>
        <View style={styles.sectionTitleGroup}>
          <Ionicons name={iconName} size={20} color={COLORS.accent} />
          <Text style={styles.sectionTitle}>{title}</Text>
        </View>
        <Text style={styles.sectionCountText}>{items.length} ITEMS</Text>
      </View>

      <View style={styles.sectionList}>
        {items.map((place) => (
          <PlaceRowCard key={place.id} item={place} />
        ))}
      </View>
    </View>
  );
}