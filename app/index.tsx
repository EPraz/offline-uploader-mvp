// app/(events)/create-event.tsx
import PillButton from "@/components/PillButton";
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import {
  ActivityIndicator,
  ImageBackground,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import {
  ArrowDownOnSquareIcon,
  CameraIcon,
  PaperAirplaneIcon,
  PhotoIcon,
  XMarkIcon,
} from "react-native-heroicons/outline";

export default function Index() {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loadingImg, setLoadingImg] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [showPickerMenu, setShowPickerMenu] = useState(false);

  const pickFromGallery = async () => {
    try {
      const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!perm.granted) return;
      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.9,
      });
      if (!res.canceled && res.assets?.length) setImageUri(res.assets[0].uri);
    } finally {
      setShowPickerMenu(false);
    }
  };

  const takePhoto = async () => {
    try {
      const perm = await ImagePicker.requestCameraPermissionsAsync();
      if (!perm.granted) return;
      const res = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        quality: 0.9,
      });
      if (!res.canceled && res.assets?.length) setImageUri(res.assets[0].uri);
    } finally {
      setShowPickerMenu(false);
    }
  };

  return (
    <View className="flex-1 bg-white  md:max-w-screen-md md:min-w-[500px] mx-auto ">
      {/* HEADER 30% */}
      <View style={{ height: "30%" }} className="w-full">
        {imageUri ? (
          <ImageBackground
            source={{ uri: imageUri }}
            resizeMode="cover"
            className="h-full w-full"
            onLoadStart={() => setLoadingImg(true)}
            onLoadEnd={() => setLoadingImg(false)}
          >
            <Pressable
              onPress={() => setShowPickerMenu(true)}
              className="flex-1 bg-black/30"
            >
              {loadingImg && (
                <View className="absolute inset-0 items-center justify-center">
                  <ActivityIndicator />
                </View>
              )}
            </Pressable>
          </ImageBackground>
        ) : (
          <Pressable
            onPress={() => setShowPickerMenu(true)}
            className="h-full w-full items-center justify-center bg-neutral-100"
          >
            <View className="items-center">
              <View className="mb-3 rounded-2xl border-2 border-dashed border-neutral-300 p-6">
                <CameraIcon size={32} color="#6b7280" />
              </View>
              <Text className="font-medium text-neutral-600">
                Agregar imagen
              </Text>
              <Text className="mt-1 text-xs text-neutral-400">
                Toca para seleccionar o tomar foto
              </Text>
            </View>
          </Pressable>
        )}
      </View>

      {/* FORM 70% */}
      <ScrollView
        className="-mt-6 flex-1 rounded-t-3xl bg-white"
        contentContainerStyle={{ paddingBottom: 32 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Title input */}
        <View className="mx-4 mt-6 rounded-2xl bg-white shadow-sm">
          <View className="flex-row items-center gap-3 rounded-2xl border border-black/10 bg-white px-3 py-2">
            <TextInput
              placeholder="Introduce un título"
              value={title}
              onChangeText={setTitle}
              className="flex-1 text-base text-black"
              placeholderTextColor="#8E8E93"
            />
          </View>
        </View>

        {/* Card con descripción */}
        <View className="mx-4 mt-6 overflow-hidden bg-white shadow-sm">
          <View className="rounded-2xl border border-black/10 px-4 py-3">
            <TextInput
              multiline
              value={description}
              onChangeText={setDescription}
              placeholder="Descripcion"
              placeholderTextColor="#8E8E93"
              className="min-h-[96px] text-base text-black"
              textAlignVertical="top"
            />
          </View>
        </View>

        {/* Spacer para que el contenido no quede debajo del footer */}
        <View className="h-28" />
      </ScrollView>

      {/* FOOTER FIJO */}
      <View className="absolute bottom-0 left-0 right-0 border-t border-neutral-200 bg-white px-4 pb-5 pt-3">
        <View className="flex-row items-center gap-3">
          <PillButton
            label="Cancelar"
            variant="outline"
            Icon={XMarkIcon}
            onPress={() => setImageUri(null)}
          />
          <PillButton
            label="Guardar"
            variant="primary"
            Icon={ArrowDownOnSquareIcon}
          />
          <PillButton
            label="Enviar"
            variant="success"
            Icon={PaperAirplaneIcon}
          />
        </View>
      </View>

      {/* Bottom Sheet: Galería / Cámara */}
      <Modal
        visible={showPickerMenu}
        transparent
        animationType="slide"
        onRequestClose={() => setShowPickerMenu(false)}
      >
        <Pressable
          onPress={() => setShowPickerMenu(false)}
          className="flex-1 justify-end bg-black/40"
        >
          <View className="bg-white p-4">
            <Text className="mb-3 text-center text-base font-semibold text-neutral-900">
              Seleccionar imagen
            </Text>

            <View className="flex-row gap-3">
              <Pressable
                onPress={pickFromGallery}
                className="flex-1 items-center justify-center rounded-2xl border border-neutral-200 bg-white px-4 py-4 active:opacity-90"
              >
                <PhotoIcon size={24} color="#111827" />
                <Text className="mt-2 font-medium text-neutral-900">
                  Galería
                </Text>
                <Text className="text-xs text-neutral-500">
                  Explora tus fotos
                </Text>
              </Pressable>

              <Pressable
                onPress={takePhoto}
                className="flex-1 items-center justify-center rounded-2xl bg-blue-600 px-4 py-4 active:opacity-90"
              >
                <CameraIcon size={24} color="#ffffff" />
                <Text className="mt-2 font-medium text-white">Cámara</Text>
                <Text className="text-xs text-blue-100">Toma una nueva</Text>
              </Pressable>
            </View>

            <Pressable
              onPress={() => setShowPickerMenu(false)}
              className="mt-4 items-center justify-center rounded-2xl bg-neutral-100 py-3 active:opacity-90"
            >
              <Text className="font-medium text-neutral-800">Cancelar</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}
