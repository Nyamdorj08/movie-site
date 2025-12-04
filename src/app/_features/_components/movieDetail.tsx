"use client";
import { Movie, MovieSection } from "@/app/_features/_components/Movies";

import { use, useEffect, useState } from "react";
import { useParams } from "next/navigation";

const MovieDetailPage = ({
  params,
}: {
  params: Promise<{ movieid: string }>;
}) => {
  const { movieid } = use(params);
  const [movies, setMovies] = useState<Movie>();
  const [videos, setVideos] = useState<string>("");

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(
        `${process.env.TMDB_BASE_URL}//movie/${movieid}?language=en-US`,
        {
          method: "GET",
          headers: {
            accept: "application/json",

            Authorization:
              "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5OTBmNzRkZjEzMTdhMjNkNWVmM2E3OTMzMDhhMGQ1OSIsIm5iZiI6MTc2MzUyMzU2OS45Mjk5OTk4LCJzdWIiOiI2OTFkM2JmMThjMjY4ZjAzYTYyZDQxM2MiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.fjSnRCovwF4rjUgEamZEk0VD2sMSrH4At5SU8WV6p6k",
          },
        }
      );
      const videoRes = await fetch(
        `${process.env.TMDB_BASE_URL}//movie/${movieid}?language=en-US`,
        {
          method: "GET",
          headers: {
            accept: "application/json",

            Authorization:
              "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5OTBmNzRkZjEzMTdhMjNkNWVmM2E3OTMzMDhhMGQ1OSIsIm5iZiI6MTc2MzUyMzU2OS45Mjk5OTk4LCJzdWIiOiI2OTFkM2JmMThjMjY4ZjAzYTYyZDQxM2MiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.fjSnRCovwF4rjUgEamZEk0VD2sMSrH4At5SU8WV6p6k",
          },
        }
      );

      const data = await res.json();
      const videoData = await videoRes.json();
      setMovies(data);
      setVideos(videoData?.results[0]?.key);
    };

    fetchData();
  }, []);

  return (
    <div>
      <div>
        <img
          src={`${process.env.TMDB_BASE_URL}/original/${movies?.poster_path}`}
          alt=""
          className=""
        />
      </div>
    </div>
  );
};

export default MovieDetailPage;
