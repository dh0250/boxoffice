import Link from "next/link";
import movieStyle from "./MovieItem.module.css";

export default function MovieItem({ movie }) {
  return (
    <>
      <Link href={`/movie/${movie.movieCd}`}>
        <div className={movieStyle}>
          <h2>순위: </h2>
          <h1>{movie.movieNm}</h1>
          <h3>개봉일 : {movie.openDt}</h3>
          <h3>누적 관객수: {movie.audiAcc}</h3>
        </div>
      </Link>
    </>
  );
}
