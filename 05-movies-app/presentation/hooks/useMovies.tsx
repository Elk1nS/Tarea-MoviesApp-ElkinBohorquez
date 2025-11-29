import { nowPlayingAction, popularMovies, topRatedMovies } from "@/core/actions/movies";
import { upcomingMoviesAction } from "@/core/actions/movies/upcomming.action";
import { Movie } from "@/infraestructure/interfaces";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

export const useMovies = () => {
  const nowPlatingQuery = useQuery({
    queryKey: ["movies", "now-playing", 1],
    queryFn: () => nowPlayingAction(1),
    staleTime: 1000 * 60 * 60 * 24,
  });

  const populaQuery = useQuery({
    queryKey: ["movies", "popular", 1],
    queryFn: () => popularMovies(1),
    staleTime: 1000 * 60 * 60 * 24,
  });

  const topRatedQuery = useQuery({
    queryKey: ["movies", "top-rated", 1],
    queryFn: () => topRatedMovies(1),
    staleTime: 1000 * 60 * 60 * 24,
  });

  const upcommingQuery = useQuery({
    queryKey: ["movies", "upcomming", 1],
    queryFn: () => upcomingMoviesAction(1),
    staleTime: 1000 * 60 * 60 * 24,
  });

  const [nowPlaying, setNowPlaying] = useState<Movie[]>([]);
  const [popular, setPopular] = useState<Movie[]>([]);
  const [topRated, setTopRated] = useState<Movie[]>([]);
  const [upcoming, setUpcoming] = useState<Movie[]>([]);

  const [nowPlayingPage, setNowPlayingPage] = useState(2);
  const [popularPage, setPopularPage] = useState(2);
  const [topRatedPage, setTopRatedPage] = useState(2);
  const [upcomingPage, setUpcomingPage] = useState(2);

  const [loadingMoreNowPlaying, setLoadingMoreNowPlaying] = useState(false);
  const [loadingMorePopular, setLoadingMorePopular] = useState(false);
  const [loadingMoreTopRated, setLoadingMoreTopRated] = useState(false);
  const [loadingMoreUpcoming, setLoadingMoreUpcoming] = useState(false);

  useEffect(() => {
    if (nowPlatingQuery.data) {
      setNowPlaying(nowPlatingQuery.data);
    }
  }, [nowPlatingQuery.data]);

  useEffect(() => {
    if (populaQuery.data) {
      setPopular(populaQuery.data);
    }
  }, [populaQuery.data]);

  useEffect(() => {
    if (topRatedQuery.data) {
      setTopRated(topRatedQuery.data);
    }
  }, [topRatedQuery.data]);

  useEffect(() => {
    if (upcommingQuery.data) {
      setUpcoming(upcommingQuery.data);
    }
  }, [upcommingQuery.data]);

  // Loaders para scroll infinito
  const loadMoreNowPlaying = async () => {
    if (loadingMoreNowPlaying) return;

    try {
      setLoadingMoreNowPlaying(true);
      const newMovies = await nowPlayingAction(nowPlayingPage);
      if (newMovies.length === 0) return;

      setNowPlaying((prev) => [...prev, ...newMovies]);
      setNowPlayingPage((prev) => prev + 1);
    } finally {
      setLoadingMoreNowPlaying(false);
    }
  };

  const loadMorePopular = async () => {
    if (loadingMorePopular) return;

    try {
      setLoadingMorePopular(true);
      const newMovies = await popularMovies(popularPage);
      if (newMovies.length === 0) return;

      setPopular((prev) => [...prev, ...newMovies]);
      setPopularPage((prev) => prev + 1);
    } finally {
      setLoadingMorePopular(false);
    }
  };

  const loadMoreTopRated = async () => {
    if (loadingMoreTopRated) return;

    try {
      setLoadingMoreTopRated(true);
      const newMovies = await topRatedMovies(topRatedPage);
      if (newMovies.length === 0) return;

      setTopRated((prev) => [...prev, ...newMovies]);
      setTopRatedPage((prev) => prev + 1);
    } finally {
      setLoadingMoreTopRated(false);
    }
  };

  const loadMoreUpcoming = async () => {
    if (loadingMoreUpcoming) return;

    try {
      setLoadingMoreUpcoming(true);
      const newMovies = await upcomingMoviesAction(upcomingPage);
      if (newMovies.length === 0) return;

      setUpcoming((prev) => [...prev, ...newMovies]);
      setUpcomingPage((prev) => prev + 1);
    } finally {
      setLoadingMoreUpcoming(false);
    }
  };

  const isInitialLoading =
    nowPlatingQuery.isLoading ||
    populaQuery.isLoading ||
    topRatedQuery.isLoading ||
    upcommingQuery.isLoading;

  return {
    nowPlaying,
    popular,
    topRated,
    upcoming,

    loadMoreNowPlaying,
    loadMorePopular,
    loadMoreTopRated,
    loadMoreUpcoming,

    isInitialLoading,
  };
};
