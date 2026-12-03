/**
 * @file ProvinceOverview.js
 * @description Header component presenting overall National Heritage statistics and highlights.
 * Responsive design adapts between row layout for tablets/desktops and column layout for mobile.
 */

import React from "react";
import { View, Text, Image, useWindowDimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";
import { PROVINCE_OVERVIEW } from "../data/placesData";
import { provinceStyles as styles } from "../styles/provinceStyles";

/**
 * ProvinceOverview Component
 *
 * @param {Object} props
 * @param {typeof PROVINCE_OVERVIEW} [props.data] - Province statistics data
 * @returns {React.JSX.Element}
 */
export function ProvinceOverview({ data = PROVINCE_OVERVIEW }) {
  // Screen width hook for responsive breakpoint handling
  const { width } = useWindowDimensions();
  const isWideScreen = width >= 860;

  return (
    <View style={styles.wrapper}>
      {/* Province main title */}
      <View style={styles.headerBox}>
        <Text style={styles.mainTitle}>{data.title}</Text>
      </View>

      {/* Responsive content layout */}
      <View
        style={[
          styles.contentSection,
          isWideScreen ? styles.rowLayout : styles.columnLayout,
        ]}
      >
        {/* Column 1: General provincial statistics */}
        <View style={[styles.column, isWideScreen && styles.leftColumn]}>
          <Text style={styles.overviewTag}>{data.tagline}</Text>

          <View style={styles.infoList}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>ທີ່ຕັ້ງ: </Text>
              <Text style={styles.infoValue}>{data.located}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>ເນື້ອທີ່ທັງໝົດ: </Text>
              <Text style={styles.infoValue}>{data.totalArea}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>ຈຳນວນປະຊາກອນ: </Text>
              <Text style={styles.infoValue}>{data.population}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>ການປົກຄອງ: </Text>
              <Text style={styles.infoValue}>{data.districts}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>ເມືອງເອກ: </Text>
              <Text style={styles.infoValue}>{data.capital}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>ເວັບໄຊ: </Text>
              <Text style={styles.linkValue}>{data.website}</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>ເຟສບຸກ: </Text>
              <Text style={styles.linkValue}>{data.facebook}</Text>
            </View>
          </View>
        </View>

        {/* Column 2: National Hero Image Asset */}
        <View style={[styles.column, isWideScreen && styles.centerColumn]}>
          <Image
            source={data.mapImage}
            style={styles.mapImage}
            resizeMode="cover"
          />
        </View>

        {/* Column 3: Key provincial highlights */}
        <View style={[styles.column, isWideScreen && styles.rightColumn]}>
          <View style={styles.highlightsList}>
            {data.highlights?.map((item) => (
              <View key={item.id} style={styles.highlightRow}>
                <View style={styles.iconCircle}>
                  <Ionicons name={item.icon} size={22} color={COLORS.accent} />
                </View>
                <Text style={styles.highlightTitle}>{item.title}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}
