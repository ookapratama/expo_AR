import { Image, ImageSourcePropType } from "react-native";
import React from "react";
import { ThemedView } from "./ThemedView";
import { ThemedText } from "./ThemedText";
import {
  widthPercentageToDP as w,
  heightPercentageToDP as h,
} from "@/constants/Responsive";
import { Link } from "expo-router";
import { Colors } from "@/constants/Colors";

interface CardProps {
  idx: string | number;
  title: string;
  url: ImageSourcePropType;
}

const Card = ({ title, url, idx }: CardProps) => {
  return (
    <ThemedView style={{ marginBottom: h(2) }}>
      <Link
        href={{
          pathname: "/(screen)/details/[id]",
          params: { id: idx },
        }}
      >
        <ThemedView
          style={{
            width: w(50),
            height: h(16),
            backgroundColor: Colors.primary.background,
            borderRadius: 8,
          }}
        >
          <Image
            resizeMode="stretch"
            style={{ width: "100%", height: "100%", borderRadius: 8 }}
            source={url ? url : require('../assets/images/404/error1.png')}
          />
        </ThemedView>
      </Link>
      <ThemedText
        type="defaultSemiBold"
        style={{
          fontSize: 18,
          marginVertical: h(1),
          textTransform: "capitalize",
        }}
      >
        {title}
      </ThemedText>
    </ThemedView>
  );
};

export default Card;
