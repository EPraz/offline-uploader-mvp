import React from "react";
import { Pressable, Text, View } from "react-native";

type IconComp = React.ComponentType<{ size?: number; color?: string }>;
type Props = {
  label: string;
  onPress?: () => void;
  variant?: "outline" | "primary" | "success";
  Icon?: IconComp;
};

const PillButton = ({ label, onPress, variant = "primary", Icon }: Props) => {
  const byVariant: Record<string, string> = {
    outline: "bg-white border border-neutral-200",
    primary: "bg-blue-600 shadow-lg shadow-blue-600/15",
    success: "bg-emerald-600 shadow-lg shadow-emerald-600/15",
  };

  const textByVariant: Record<string, string> = {
    outline: "text-neutral-900",
    primary: "text-white",
    success: "text-white",
  };

  const iconColor = variant === "outline" ? "#111827" : "#ffffff";

  return (
    <Pressable
      onPress={onPress}
      className={` ${byVariant[variant]} flex-1 items-center justify-center rounded-2xl px-4 py-4 shadow-sm active:opacity-90 active:scale-95`}
      android_ripple={{ color: "#00000022", borderless: false }}
      style={({ pressed }) => [
        pressed && variant === "primary" && { backgroundColor: "#2563eb" }, // blue-600 -> blue-700
        pressed && variant === "success" && { backgroundColor: "#047857" }, // emerald-600 -> emerald-700
      ]}
    >
      <View className="flex-row items-center gap-2">
        {Icon ? <Icon size={18} color={iconColor} /> : null}
        <Text
          className={`text-base font-semibold tracking-wide ${textByVariant[variant]}`}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
};

export default PillButton;
