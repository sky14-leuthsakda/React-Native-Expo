/**
 * @file DestinationCard.js
 * @description Card component for displaying individual tourist destination.
 * Supports Network URI image loading, fallback on error, badge overlay,
 * star rating, location, and expand/collapse details in Red & White theme.
 */

import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";
import { cardStyles as styles } from "../styles/cardStyles";

/**
 * DestinationCard Component
 *
 * @param {Object} props
 * @param {import("../data/placesData").PlaceItem} props.item - Destination data item
 * @returns {React.JSX.Element}
 */
export function DestinationCard({ item }) {
  // State for toggling full description versus short summary
  const [isExpanded, setIsExpanded] = useState(false);
  // State for handling image loading errors
  const [imageError, setImageError] = useState(false);

  /**
   * Toggle expand/collapse state
   */
  const handleToggleExpand = () => {
    setIsExpanded((prev) => !prev);
  };

  // Safely resolve image source
  const imageSource =
    typeof item.image === "string" ? { uri: item.image } : item.image;

  return (
    <View style={styles.cardContainer}>
      {/* 1. Image wrapper with floating badge and rating */}
      <View style={styles.imageWrapper}>
        {!imageError && imageSource ? (
          <Image
            source={imageSource}
            style={styles.cardImage}
            resizeMode="cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <View style={styles.imageFallback}>
            <Ionicons name="image-outline" size={32} color={COLORS.accent} />
            <Text style={styles.fallbackText}>{item.title}</Text>
          </View>
        )}

        {/* Floating highlight badge (top-left) */}
        {Boolean(item.badge) && (
          <View style={styles.floatingBadge}>
            <Ionicons name="sparkles" size={11} color="#FFFFFF" />
            <Text style={styles.badgeText} numberOfLines={1}>
              {item.badge}
            </Text>
          </View>
        )}

        {/* Floating rating badge (top-right) */}
        {typeof item.rating === "number" && (
          <View style={styles.floatingRating}>
            <Ionicons name="star" size={12} color={COLORS.star} />
            <Text style={styles.ratingNumber}>{item.rating.toFixed(1)}</Text>
          </View>
        )}
      </View>

      {/* 2. Content Body */}
      <View style={styles.contentBox}>
        {/* Meta Row: Category & Location */}
        <View style={styles.metaRow}>
          {Boolean(item.category) && (
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText} numberOfLines={1}>
                {item.category}
              </Text>
            </View>
          )}

          {Boolean(item.location) && (
            <View style={styles.locationGroup}>
              <Ionicons name="location-sharp" size={12} color={COLORS.accent} />
              <Text style={styles.locationText} numberOfLines={1}>
                {item.location}
              </Text>
            </View>
          )}
        </View>

        {/* Place Title (1 line fixed height for uniform cards) */}
        <Text style={styles.cardTitle} numberOfLines={1}>
          {item.title}
        </Text>

        {/* Short or Full Description */}
        <Text
          style={[styles.cardDescription, !isExpanded && styles.collapsedDesc]}
          numberOfLines={isExpanded ? undefined : 2}
        >
          {isExpanded ? item.fullDescription : item.shortDescription}
        </Text>

        {/* 3. Action Footer (Rating Summary & Read More Button) */}
        <View style={styles.actionFooterRow}>
          <View style={styles.reviewSummaryRow}>
            <Ionicons name="star" size={12} color={COLORS.star} />
            <Text style={styles.reviewCountText}>
              {item.rating?.toFixed(1)} ({item.reviewCount ?? 0}+)
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.readMoreBtn, isExpanded && styles.readMoreBtnActive]}
            onPress={handleToggleExpand}
            activeOpacity={0.8}
          >
            <Text style={styles.btnText}>
              {isExpanded ? "ຫຍໍ້ເຂົ້າ" : "ອ່ານເພີ່ມ"}
            </Text>
            <Ionicons
              name={isExpanded ? "chevron-up" : "chevron-down"}
              size={12}
              color={COLORS.white}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
