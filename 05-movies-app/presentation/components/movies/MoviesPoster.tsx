import { Movie } from "@/infraestructure/interfaces";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable, View } from "react-native";

interface Props {
  movie: Movie;
  smallPoster?: boolean;
  className?: string;
}

const MoviesPoster = ({ movie, smallPoster = false, className }: Props) => {
  const router = useRouter();

  const onPress = () => {
    router.push({
      pathname: "/movie/[id]",
      params: {
        id: movie.id.toString(),
        movie: JSON.stringify(movie),
      },
    });
  };

  const width = smallPoster ? 110 : 170;
  const height = smallPoster ? 165 : 260;

  return (
    <Pressable
      onPress={onPress}
      className={`active:opacity-80 px-2 ${className ?? ""}`}
    >
      <View
        className="rounded-3xl bg-slate-900/80 overflow-hidden"
        style={{
          width,
          height,
          shadowColor: "#000",
          shadowOpacity: 0.5,
          shadowRadius: 6,
          shadowOffset: { width: 0, height: 4 },
          elevation: 6,
        }}
      >
        <Image
          source={{ uri: movie.poster }}
          style={{ width: "100%", height: "100%" }}
          resizeMode="cover"
        />
      </View>
    </Pressable>
  );
};

export default MoviesPoster;
