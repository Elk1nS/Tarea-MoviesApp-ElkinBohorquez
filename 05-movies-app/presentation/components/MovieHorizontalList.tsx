import { Movie } from "@/infraestructure/interfaces";
import React from "react";
import { FlatList, Text, View } from "react-native";
import MoviesPoster from "./movies/MoviesPoster";

interface Props {
  movies: Movie[];
  title?: string;
  onEndReached?: () => void;
}

const MovieHorizontalList = ({ movies, title = "", onEndReached }: Props) => {
  return (
    <View className="px-0">
      <View className="px-4 mb-2">
        <Text className="text-xl font-semibold text-slate-50">{title}</Text>
        <View className="h-1 w-16 bg-red-600 rounded-full mt-1" />
      </View>

      <FlatList
        horizontal
        data={movies}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        showsHorizontalScrollIndicator={false}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.6}
        contentContainerStyle={{ paddingHorizontal: 8 }}
        renderItem={({ item }) => (
          <MoviesPoster movie={item} smallPoster={true} />
        )}
      />
    </View>
  );
};

export default MovieHorizontalList;
