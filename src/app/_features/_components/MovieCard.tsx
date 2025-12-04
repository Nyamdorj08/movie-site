"use client";

import { Star } from "lucide-react";
import { Movie } from "./Movies";
import Link from "next/link";

type MovieCardProps = {
  movie: Movie;
};

export const MovieCard = ({ movie }: MovieCardProps) => {
  return (
    <Link href={`/movie/${movie.id}`}>
      <div className="cursor-pointer">
        <img
          src={"https://image.tmdb.org/t/p/w500/" + movie.poster_path}
          className="w-[229px] h-[340px] rounded-tl-xl rounded-tr-xl "
        />
        <div className="w-[229px] h-[95px] bg-zinc-100 rounded-br-xl rounded-bl-xl p-2">
          <div className="flex gap-1 items-center">
            <Star className="text-yellow-300" />
            <h1>{movie.vote_average}/10</h1>
          </div>
          <h2 className="font-semibold">{movie.title}</h2>
        </div>
      </div>
    </Link>
  );
};
