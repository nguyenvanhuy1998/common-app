import {
    ActivityIcon,
    DocumentIcon,
    HomeIcon,
    ProfileIcon,
} from "@/assets/icons";
import { FC } from "react";
import { SvgProps } from "react-native-svg";

export interface TabConfig {
  name: "home" | "activity" | "documents" | "profile";
  title: string;
  Icon: FC<SvgProps>;
}
export const TABS_CONFIG: TabConfig[] = [
  {
    name: "home",
    title: "Home",
    Icon: HomeIcon,
  },
  {
    name: "activity",
    title: "Activity",
    Icon: ActivityIcon,
  },
  {
    name: "documents",
    title: "Document",
    Icon: DocumentIcon,
  },
  {
    name: "profile",
    title: "Profile",
    Icon: ProfileIcon,
  },
];
