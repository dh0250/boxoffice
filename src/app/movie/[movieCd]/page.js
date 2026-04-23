"use client";
import { getMovieByMovieCode } from "@/api/MovieAPI";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function MovieDetail() {
  const { movieCd } = useParams();
  console.log(movieCd);

  const [movie, setMovie] = useState();

  useEffect(() => {
    //setMovie(getMovieByMovieCode(movieCd));
    const fetchData = async () => {
      const data = await getMovieByMovieCode(movieCd);
      setMovie(data);
    };
    fetchData();
  }, [movieCd]);

  console.log(movie);
  return (
    movie && (
      <>
        <div className="item">
          <h1>{movie.movieNm}</h1>
          <h4>러닝 타임 : {movie.showTm}분</h4>

          <h4>국가: {movie.nations.map((nation) => nation.nations)}</h4>

          <strong>출연</strong>
          <br />
          {movie.actors.map((actor) => {
            return <div key={actor.peopleNm}>{actor.peopleNm}</div>;
          })}

          <Link href="/movie">목록으로</Link>
        </div>
      </>
    )
  );
}
