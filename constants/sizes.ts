import { moderateScale } from "react-native-size-matters";

export const SIZES = {
  // --- SPACING SCALE (based on 4pt grid system) ---
  spacing_xs: moderateScale(4),
  spacing_sm: moderateScale(8),
  spacing_10: moderateScale(10), // NOTE: Exception, not a multiple of 4
  spacing_md: moderateScale(12),
  spacing_base: moderateScale(16), // Base size for paddings, margins
  spacing_lg: moderateScale(24),
  spacing_xl: moderateScale(32),
  spacing_xxl: moderateScale(48),

  // --- FONT SIZE SCALE ---
  font_h1: moderateScale(32),
  font_h2: moderateScale(28),
  font_h3: moderateScale(24),
  font_title: moderateScale(20),
  font_subtitle: moderateScale(18),
  font_body: moderateScale(16), // Base body text size
  font_caption: moderateScale(14),
  font_small: moderateScale(12),

  // --- BORDER RADIUS SCALE ---
  radius_sm: moderateScale(4),
  radius_md: moderateScale(8), // Common radius
  radius_lg: moderateScale(16),
  radius_full: moderateScale(9999), // For creating circles, pills

  // --- COMPONENT-SPECIFIC SIZES ---
  // These are derived from the scale or specific requirements.

  // Icons
  icon: moderateScale(24), // Matches spacing_lg

  // Tab Bar
  tabBarHeight: moderateScale(70),
  tabBarPaddingVertical: moderateScale(10),

  // You can continue to add more as the app grows, for example:
  // buttonHeight: verticalScale(48), // Matches spacing_xxl
  // inputHeight: verticalScale(52),
};
