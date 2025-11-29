import { MainSlideShow } from "@/presentation/components";
import MovieHorizontalList from "@/presentation/components/MovieHorizontalList";
import { useMovies } from "@/presentation/hooks";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const HomeScreen = () => {
  const {
    nowPlaying,
    popular,
    topRated,
    upcoming,
    isInitialLoading,
    loadMoreNowPlaying,
    loadMorePopular,
    loadMoreTopRated,
    loadMoreUpcoming,
  } = useMovies();

  const safeArea = useSafeAreaInsets();

  if (isInitialLoading) {
    return (
      <View
        className="flex-1 items-center justify-center bg-slate-950"
        style={{ paddingTop: safeArea.top }}
      >
        <ActivityIndicator color="#e50914" size="large" />
        <Text className="mt-4 text-slate-200 text-base">
          Cargando cartelera...
        </Text>
      </View>
    );
  }

  return (
    <View
      className="flex-1 bg-slate-950"
      style={{ paddingTop: safeArea.top }}
    >
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        <View className="px-4 mb-4 flex-row items-center justify-between">
          <View>
            <Text className="text-3xl font-extrabold text-slate-50">
              Movies APP
            </Text>
            <Text className="text-sm text-slate-400 mt-1">
              Explora estrenos, populares y lo mejor del momento
            </Text>
          </View>

          <View className="flex-row items-center gap-x-3">
            <Ionicons name="search-outline" size={22} color="#e5e7eb" />
            <Ionicons name="person-circle-outline" size={28} color="#e5e7eb" />
          </View>
        </View>

        <MainSlideShow
          movies={nowPlaying}
          onEndReached={loadMoreNowPlaying}
        />

        <View className="mt-4 space-y-6">
          <MovieHorizontalList
            movies={popular}
            title="Películas Populares"
            onEndReached={loadMorePopular}
          />

          <MovieHorizontalList
            movies={topRated}
            title="Mejor calificadas"
            onEndReached={loadMoreTopRated}
          />

          <MovieHorizontalList
            movies={upcoming}
            title="Próximamente"
            onEndReached={loadMoreUpcoming}
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default HomeScreen;
