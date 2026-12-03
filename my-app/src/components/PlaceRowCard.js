import React from "react";
import { View, Text, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";
import { galleryStyles as styles } from "../styles/galleryStyles";

/**
 * @param {{ item: import("../data/placesData").PlaceItem }} props
 */
export function PlaceRowCard({ item }) {
  return (
    <View style={styles.rowCard}>
      <Image
        source={{ uri: item.imageUrl }}
        style={styles.rowImage}
        resizeMode="cover"
      />

      <View style={styles.rowContent}>
        <View style={styles.rowTopMeta}>
          <Ionicons name="bookmark-outline" size={13} color={COLORS.accent} />
          <Text style={styles.categoryText}>{item.category}</Text>
        </View>

        <Text style={styles.rowTitle} numberOfLines={1}>
          {item.title}
        </Text>

        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={14} color={COLORS.textMuted} />
          <Text style={styles.locationText}>{item.province}</Text>
        </View>

        <Text style={styles.rowDescription} numberOfLines={2}>
          {item.description}
        </Text>
      </View>
    </View>
  );
}