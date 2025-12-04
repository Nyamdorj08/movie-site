import { MovieSection } from "./Movies";
import SeeMoreButton from "./SeeMoreButton";

export default function () {
  return (
    <>
      <section className="px-10 py-8">
        <div className="flex items-center justify-between mb-4 mr-8">
          <h2 className="text-3xl font-semibold text-[#09090B]">Upcoming</h2>
          <SeeMoreButton href="/category/upcoming" />
        </div>
        <MovieSection category="upcoming" limit={5} />
      </section>

      <section className="px-10 pb-8">
        <div className="flex items-center justify-between mb-4 mr-8">
          <h2 className="text-3xl font-semibold text-[#09090B]">Popular</h2>
          <SeeMoreButton href="/category/popular" />
        </div>
        <MovieSection category="popular" limit={5} />
      </section>

      <section className="px-10 pb-8">
        <div className="flex items-center justify-between mb-4 mr-8">
          <h2 className="text-3xl font-semibold text-[#09090B]">Top Rated</h2>
          <SeeMoreButton href="/category/top-rated" />
        </div>
        <MovieSection category="top_rated" limit={5} />
      </section>
    </>
  );
}
