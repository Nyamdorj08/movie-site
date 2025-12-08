"use client";

import { use, useEffect, useState } from "react";
import Header from "@/app/_features/_components/Header";
import ReactPlayer from "react-player";

type Movie = {
  poster_path: string;
  title: string;
};

const MovieDetailPage = ({
  params,
}: {
  params: Promise<{ movieid: string }>;
}) => {
  const { movieid } = use(params);
  const [movie, setMovie] = useState<Movie | null>(null);
  const [video, setVideo] = useState<string>("");

  useEffect(() => {
    const fetchData = async () => {
      const headers = {
        accept: "application/json",
        Authorization: `Bearer ${process.env.TMDB_API_TOKEN}`,
      };

      const [movieRes, videoRes] = await Promise.all([
        fetch(`${process.env.TMDB_BASE_URL}movie/${movieid}?language=en-US`, {
          headers,
        }),
        fetch(
          `${process.env.TMDB_BASE_URL}movie/${movieid}/videos?language=en-US`,
          { headers }
        ),
      ]);

      const movieData = await movieRes.json();
      const videoData = await videoRes.json();

      setMovie(movieData);
      setVideo(videoData.results?.[0]?.key ?? "");
    };

    fetchData();
  }, [movieid]);

  return (
    <div>
      <Header />
      <div className="w-screen flex justify-between items-center">
        <p></p>
      </div>
      <div className="flex justify-center items-center  gap-8">
        <img
          src={
            movie?.poster_path
              ? `https://image.tmdb.org/t/p/w500/${movie.poster_path}`
              : "/no-image.png"
          }
          className="w-[290px] h-[430px]"
        />

        <ReactPlayer
          src={`https://www.youtube.com/watch?v=${video}`}
          controls
          style={{
            width: "60%",
            height: "430px",
            borderRadius: "var",
          }}
        />
      </div>
    </div>
  );
};

export default MovieDetailPage;
