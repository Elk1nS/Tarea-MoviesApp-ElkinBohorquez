import { Movie } from "@/infraestructure/interfaces";
import React, { useRef } from "react";
import { useWindowDimensions, View } from "react-native";
import Carousel, { ICarouselInstance } from "react-native-reanimated-carousel";
import MoviesPoster from "./movies/MoviesPoster";

interface Props {
  movies: Movie[];
  onEndReached?: () => void;
}

export const MainSlideShow = ({ movies, onEndReached }: Props) => {
  const ref = useRef<ICarouselInstance>(null);
  const width = useWindowDimensions().width;

  const handleSnapToItem = (index: number) => {
    if (!onEndReached) return;
    const threshold = 3;
    if (index >= movies.length - threshold) {
      onEndReached();
    }
  };

  return (
    <View className="h-[280px] w-full mb-2">
      <Carousel
        data={movies}
        renderItem={({ item }) => (
          <MoviesPoster movie={item} className="rounded-3xl" />
        )}
        ref={ref}
        width={220}
        height={320}
        style={{
          width,
          height: 320,
          justifyContent: "center",
          alignItems: "center",
        }}
        mode="parallax"
        modeConfig={{
          parallaxScrollingScale: 0.9,
          parallaxScrollingOffset: 60,
        }}
        defaultIndex={1}
        onSnapToItem={handleSnapToItem}
      />
    </View>
  );
};
