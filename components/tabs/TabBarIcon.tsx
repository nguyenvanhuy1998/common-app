import { SIZES } from "@/constants";
import React, { FC } from "react";
import { SvgProps } from "react-native-svg";

interface TabBarIconProps {
  SvgComponent: FC<SvgProps>;
  color: string;
}

const TabBarIcon: FC<TabBarIconProps> = ({ SvgComponent, color }) => {
  return <SvgComponent width={SIZES.icon} height={SIZES.icon} fill={color} />;
};

export default TabBarIcon;
