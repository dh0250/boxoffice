"use client";
import { getMovieList } from "@/api/MovieAPI";
import MovieItem from "@/item/MovieItem";
import { useEffect, useState } from "react";

export default function Movie() {
  const [movieList, setMovieList] = useState();

  useEffect(() => {
    getMovieList().then((movie) => setMovieList(movie));
  }, []);

  console.log(movieList);

  return (
    movieList && (
      <>
        <div className="item">
          {movieList.map((movie) => (
            <MovieItem key={movie} movie={movie} />
          ))}
        </div>
      </>
    )
  );
}
