import { Movie } from "@/infraestructure/interfaces";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useMemo } from "react";
import {
    Image,
    Pressable,
    ScrollView,
    Text,
    View,
} from "react-native";

const MovieScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams<{ movie?: string }>();

  const movie: Movie | null = useMemo(() => {
    if (typeof params.movie !== "string") return null;
    try {
      return JSON.parse(params.movie) as Movie;
    } catch {
      return null;
    }
  }, [params.movie]);

  if (!movie) {
    return (
      <View className="flex-1 items-center justify-center bg-slate-950">
        <StatusBar style="light" />
        <Text className="text-lg mb-4 text-slate-100">
          No se pudo cargar la información de la película.
        </Text>
        <Pressable onPress={() => router.back()}>
          <Text className="text-red-500 font-semibold">Volver</Text>
        </Pressable>
      </View>
    );
  }

  const releaseText =
    movie.release ? new Date(movie.release as any).toLocaleDateString() : "";

  return (
    <View className="flex-1 bg-slate-950">
      <StatusBar style="light" />
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 32 }}
      >
        <View className="relative">
          <Image
            source={{ uri: movie.backdrop || movie.poster }}
            style={{ width: "100%", height: 280 }}
          />

          <LinearGradient
            colors={["rgba(15,23,42,0)", "rgba(15,23,42,0.85)", "rgba(15,23,42,1)"]}
            locations={[0, 0.6, 1]}
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 160,
            }}
          />
        </View>

        <View className="px-4 mt-[-70px]">
          <View className="flex-row">
            <View
              className="rounded-3xl bg-slate-900/90 overflow-hidden"
              style={{
                width: 130,
                height: 190,
                shadowColor: "#000",
                shadowOpacity: 0.6,
                shadowRadius: 6,
                shadowOffset: { width: 0, height: 4 },
                elevation: 8,
              }}
            >
              <Image
                source={{ uri: movie.poster }}
                style={{ width: "100%", height: "100%" }}
                resizeMode="cover"
              />
            </View>

            <View className="flex-1 ml-4 justify-end">
              <Text className="text-2xl font-extrabold text-slate-50 mb-2">
                {movie.title}
              </Text>

              <View className="flex-row items-center mb-2">
                <Ionicons name="star" size={18} color="#facc15" />
                <Text className="ml-1 text-sm text-slate-100 font-semibold">
                  {movie.rating.toFixed(1)} / 10
                </Text>
              </View>

              {!!releaseText && (
                <View className="flex-row items-center mb-2">
                  <Ionicons name="calendar-outline" size={16} color="#9ca3af" />
                  <Text className="ml-1 text-xs text-slate-300">
                    Estreno: {releaseText}
                  </Text>
                </View>
              )}

              <View className="flex-row mt-2">
                <View className="px-3 py-1 rounded-full bg-red-600/90 mr-2">
                  <Text className="text-xs font-semibold text-slate-50">
                    Película
                  </Text>
                </View>
                <View className="px-3 py-1 rounded-full bg-slate-700/80">
                  <Text className="text-xs text-slate-100">
                    TMDB • ID {movie.id}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          <View className="mt-6">
            <Text className="text-base leading-6 text-slate-200">
              {movie.description}
            </Text>
          </View>

          <View className="mt-6 flex-row gap-x-3 flex-wrap">
            <Pressable
              onPress={() => router.back()}
              className="flex-row items-center px-4 py-2 rounded-full bg-yellow-400"
            >
              <Ionicons name="chevron-back" size={18} color="#020617" />
              <Text className="ml-2 text-sm font-semibold text-slate-900">
                Volver
              </Text>
            </Pressable>

            <Pressable className="flex-row items-center px-4 py-2 rounded-full bg-red-600">
              <Ionicons name="play" size={18} color="#f9fafb" />
              <Text className="ml-2 text-sm font-semibold text-slate-50">
                Ver tráiler
              </Text>
            </Pressable>

            <Pressable className="flex-row items-center px-4 py-2 rounded-full border border-slate-600">
              <Ionicons name="bookmark-outline" size={18} color="#e5e7eb" />
              <Text className="ml-2 text-sm font-semibold text-slate-100">
                Guardar
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default MovieScreen;
