import React from "react";
import {
  Modal,
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, FONTS, SPACING } from "../constants/theme";

/**
 * Component ສຳລັບສະແດງໜ້າຕ່າງລາຍລະອຽດສະຖານທີ່ (Modal Popup)
 * @param {{
 *   place: any | null,
 *   visible: boolean,
 *   onClose: () => void
 * }} props
 */
export function PlaceDetailModal({ place, visible, onClose }) {
  if (!place) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      {/* 1. Backdrop (ສາກຫຼັງມືດໂປ່ງແສງ) */}
      <View style={styles.modalOverlay}>
        {/* 2. ກ່ອງ Modal Content */}
        <View style={styles.modalContainer}>
          {/* ປຸ່ມປິດ (X) ດ້ານເທິງຂວາ */}
          <TouchableOpacity
            style={styles.closeIconBtn}
            onPress={onClose}
            activeOpacity={0.7}
          >
            <Ionicons name="close" size={24} color="#1E293B" />
          </TouchableOpacity>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollBody}
          >
            {/* ຮູບພາບຂະໜາດໃຫຍ່ */}
            <Image
              source={place.image}
              style={styles.detailImage}
              resizeMode="cover"
            />

            {/* ໝວດໝູ່ & ແຂວງ */}
            <View style={styles.metaRow}>
              {place.category && (
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryBadgeText}>{place.category}</Text>
                </View>
              )}
              <View style={styles.locationBadge}>
                <Ionicons name="location-outline" size={14} color="#64748B" />
                <Text style={styles.locationText}>{place.province}</Text>
              </View>
            </View>

            {/* ຫົວຂໍ້ພາສາອັງກິດ ແລະ ລາວ */}
            <Text style={styles.detailTitle}>{place.title}</Text>
            {place.laoTitle && (
              <Text style={styles.detailLaoTitle}>{place.laoTitle}</Text>
            )}

            {/* ສ່ວນເນື້ອໃນອະທິບາຍ (Description) */}
            <View style={styles.sectionBlock}>
              <View style={styles.sectionHeadingRow}>
                <Ionicons name="information-circle-outline" size={18} color={COLORS.accent} />
                <Text style={styles.sectionHeading}>ລາຍລະອຽດ (Overview)</Text>
              </View>
              <Text style={styles.bodyText}>{place.description}</Text>
            </View>

            {/* ສ່ວນຄວາມໝາຍ / ປະຫວັດຄວາມເປັນມາ (Meaning) */}
            {place.meaning && (
              <View style={styles.sectionBlock}>
                <View style={styles.sectionHeadingRow}>
                  <Ionicons name="book-outline" size={18} color="#D97706" />
                  <Text style={styles.sectionHeading}>ປະຫວັດ ແລະ ຄວາມສຳຄັນ</Text>
                </View>
                <Text style={styles.bodyText}>{place.meaning}</Text>
              </View>
            )}

            {/* ສ່ວນຂໍ້ມູນການທ່ຽວຊົມ (Visit Info) */}
            {place.visit && (
              <View style={styles.sectionBlock}>
                <View style={styles.sectionHeadingRow}>
                  <Ionicons name="time-outline" size={18} color="#059669" />
                  <Text style={styles.sectionHeading}>ເວລາເປີດ ແລະ ການເດີນທາງ</Text>
                </View>
                <Text style={styles.bodyText}>{place.visit}</Text>
              </View>
            )}

            {/* ປຸ່ມປິດດ້ານລຸ່ມ */}
            <TouchableOpacity
              style={styles.bottomCloseBtn}
              onPress={onClose}
              activeOpacity={0.8}
            >
              <Text style={styles.bottomCloseText}>ປິດໜ້າຕ່າງ (Close)</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.55)", // ສີດຳໂປ່ງແສງ 55%
    justifyContent: "flex-end", // ໃຫ້ເລື່ອນຂຶ້ນມາຈາກດ້ານລຸ່ມ (Bottom Sheet style)
  },
  modalContainer: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "88%", // ບໍ່ໃຫ້ສູງເກີນ 88% ຂອງໜ້າຈໍ
    paddingTop: SPACING.md,
    overflow: "hidden",
  },
  closeIconBtn: {
    position: "absolute",
    top: 14,
    right: 16,
    zIndex: 10,
    backgroundColor: "#F1F5F9",
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  scrollBody: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  detailImage: {
    width: "100%",
    height: 220,
    borderRadius: 14,
    marginTop: SPACING.md,
    marginBottom: SPACING.md,
    backgroundColor: "#E2E8F0",
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: SPACING.sm,
  },
  categoryBadge: {
    backgroundColor: "#EFF6FF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  categoryBadgeText: {
    fontFamily: FONTS.lexendSemibold,
    fontSize: 11,
    color: COLORS.accent,
  },
  locationBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  locationText: {
    fontFamily: FONTS.laoMedium,
    fontSize: 12,
    color: "#64748B",
  },
  detailTitle: {
    fontFamily: FONTS.lexendBold,
    fontSize: 19,
    lineHeight: 26,
    color: "#0F172A",
    marginTop: 4,
  },
  detailLaoTitle: {
    fontFamily: FONTS.laoBold,
    fontSize: 16,
    color: "#475569",
    marginTop: 2,
    marginBottom: SPACING.md,
  },
  sectionBlock: {
    backgroundColor: "#F8FAFC",
    padding: SPACING.md,
    borderRadius: 12,
    marginBottom: SPACING.md,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.accent,
  },
  sectionHeadingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 6,
  },
  sectionHeading: {
    fontFamily: FONTS.laoBold,
    fontSize: 14,
    color: "#1E293B",
  },
  bodyText: {
    fontFamily: FONTS.laoRegular,
    fontSize: 13,
    color: "#334155",
    lineHeight: 22,
  },
  bottomCloseBtn: {
    backgroundColor: "#1E293B",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: SPACING.md,
    marginBottom: SPACING.lg,
  },
  bottomCloseText: {
    color: "#FFFFFF",
    fontFamily: FONTS.laoBold,
    fontSize: 14,
  },
});
