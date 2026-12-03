/**
 * @file GalleryScreen.js
 * @description Main gallery screen orchestrator.
 * Renders province overview and tourist destinations with responsive mobile-first grid/column layout.
 * Uses external styles from src/styles/galleryStyles.js.
 */

import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";
import { PROVINCE_OVERVIEW, DESTINATIONS } from "../data/placesData";
import { ProvinceOverview } from "../components/ProvinceOverview";
import { DestinationCard } from "../components/DestinationCard";
import { galleryStyles as styles } from "../styles/galleryStyles";

/**
 * GalleryScreen Component
 * @returns {React.JSX.Element}
 */
export function GalleryScreen() {
  // Screen width dimensions for responsive layout
  const { width } = useWindowDimensions();

  // Mobile layout state: "grid" (2 columns) or "single" (1 column)
  const [mobileLayout, setMobileLayout] = useState("grid");

  // Device width breakpoints
  const isLargeTablet = width >= 1024;
  const isTablet = width >= 680 && width < 1024;

  // Calculate card width percentage based on device screen size and user preference
  let cardWidth = "100%";
  if (isLargeTablet) {
    cardWidth = "31.5%"; // 3 columns for desktop / large screens
  } else if (isTablet) {
    cardWidth = "48.5%"; // 2 columns for tablet devices
  } else {
    cardWidth = mobileLayout === "grid" ? "48.5%" : "100%";
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 1. Province Overview Header Section */}
        <ProvinceOverview data={PROVINCE_OVERVIEW} />

        {/* 2. Destination Section Header with View Switcher */}
        <View style={styles.sectionHeaderContainer}>
          <View style={styles.sectionHeaderTopRow}>
            {/* Total count badge */}
            <View style={styles.sectionBadge}>
              <Ionicons name="compass-outline" size={14} color={COLORS.accent} />
              <Text style={styles.sectionBadgeText}>
                ທັງໝົດ {DESTINATIONS.length} ສະຖານທີ່
              </Text>
            </View>

            {/* Mobile layout toggle switch (Hidden on tablet/desktop) */}
            {!isTablet && !isLargeTablet && (
              <View style={styles.layoutToggleContainer}>
                {/* Single column view button */}
                <TouchableOpacity
                  style={[
                    styles.layoutToggleBtn,
                    mobileLayout === "single" && styles.layoutToggleBtnActive,
                  ]}
                  onPress={() => setMobileLayout("single")}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name="albums-outline"
                    size={16}
                    color={
                      mobileLayout === "single" ? COLORS.accent : COLORS.textMuted
                    }
                  />
                </TouchableOpacity>

                {/* Grid view button */}
                <TouchableOpacity
                  style={[
                    styles.layoutToggleBtn,
                    mobileLayout === "grid" && styles.layoutToggleBtnActive,
                  ]}
                  onPress={() => setMobileLayout("grid")}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name="grid-outline"
                    size={16}
                    color={
                      mobileLayout === "grid" ? COLORS.accent : COLORS.textMuted
                    }
                  />
                </TouchableOpacity>
              </View>
            )}
          </View>

          <Text style={styles.sectionTitle}>ສະຖານທີ່ທ່ອງທ່ຽວຍອດນິຍົມ</Text>
          <Text style={styles.sectionSubtitle}>
            ສຳຫຼວດມໍລະດົກວັດທະນະທຳ, ທຳມະຊາດ ແລະ ວິຖີຊີວິດແຫ່ງເມືອງຫຼວງພະບາງ
          </Text>
        </View>

        {/* 3. Responsive Destination Cards Grid */}
        <View style={styles.gridContainer}>
          {DESTINATIONS.map((place) => (
            <View
              key={place.id}
              style={{ width: cardWidth, alignSelf: "flex-start" }}
            >
              <DestinationCard item={place} />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
