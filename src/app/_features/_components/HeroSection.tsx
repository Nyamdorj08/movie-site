"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useEffect, useState } from "react";
const BASE_URL = "https://api.themoviedb.org/3";
const ACCESS_TOKEN =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxMjI5ZmNiMGRmZTNkMzc2MWFmOWM0YjFjYmEyZTg1NiIsIm5iZiI6MTc1OTcxMTIyNy43OTAwMDAyLCJzdWIiOiI2OGUzMGZmYjFlN2Y3MjAxYjI5Y2FiYmIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.M0DQ3rCdsWnMw8U-8g5yGXx-Ga00Jp3p11eRyiSxCuY";

export default function HeroCarousel() {
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    async function fetchMovies() {
      try {
        const res = await fetch(
          `${BASE_URL}/movie/now_playing?language=en-US&page=1`,
          {
            headers: {
              Authorization: `Bearer ${ACCESS_TOKEN}`,
              accept: "application/json",
            },
          }
        );
        if (!res.ok) throw new Error("Failed to fetch movies");
        const data = await res.json();
        setMovies(data.results.slice(0, 10));
      } catch (err) {
        console.error("Error fetch movies", err);
      }
    }
    fetchMovies();
  }, []);
  console.log(movies);
  return (
    <div className="relative w-screen h-[600px] overflow-hidden">
      <Carousel className="w-full h-full">
        <CarouselContent>
          <CarouselItem>
            <div className="relative w-full h-[600px]">
              <Image
                src="/wicked.jpg"
                alt="Wicked"
                fill
                className="object-cover "
                priority
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

              <div className="absolute bottom-10 left-10 text-white space-y-4 max-w-xl">
                <h1 className="text-4xl font-bold">Wicked</h1>
                <p className="text-lg text-gray-200">
                  Elphaba, a misunderstood young woman because of her green
                  skin, and Glinda, a popular girl, become friends at Shiz
                  University in the Land of Oz. After an encounter with the
                  Wonderful Wizard of Oz, their friendship reaches a crossroads.
                </p>

                <button className="px-6 py-3 bg-white text-black rounded-lg font-semibold hover:bg-gray-200">
                  Watch trailer
                </button>
              </div>
            </div>
          </CarouselItem>

          <CarouselItem>
            <div className="relative w-full h-[600px]">
              <Image
                src="/wicked.jpg"
                alt="wicked"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-10 left-10 text-white space-y-4 max-w-xl">
                <h1 className="text-4xl font-bold">Wicked</h1>
                <p className="text-lg text-gray-200">
                  Elphaba, a misunderstood young woman because of her green
                  skin, and Glinda, a popular girl, become friends at Shiz
                  University in the Land of Oz. After an encounter with the
                  Wonderful Wizard of Oz, their friendship reaches a crossroads.
                </p>
                <button className="px-6 py-3 bg-white text-black rounded-lg font-semibold hover:bg-gray-200">
                  Watch trailer
                </button>
              </div>
            </div>
          </CarouselItem>
        </CarouselContent>

        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-50 bg-white/40 hover:bg-white/60" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-50 bg-white/40 hover:bg-white/60" />
      </Carousel>
    </div>
  );
}
