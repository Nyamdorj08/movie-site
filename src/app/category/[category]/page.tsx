"use client";

import { BackHome } from "@/app/_features/_components/backHome";
import Footer from "@/app/_features/_components/footer";
import Header from "@/app/_features/_components/Header";
import { MovieSection } from "@/app/_features/_components/Movies";
import { notFound, useParams } from "next/navigation";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

type Params = {
  category: string;
};

const TITLE_MAP: Record<string, string> = {
  upcoming: "Upcoming Movies",
  popular: "Popular Movies",
  top_rated: "Top Rated Movies",
};

export default function CategoryPage() {
  const { category } = useParams<Params>();

  if (!category || !TITLE_MAP[category]) {
    return notFound();
  }

  const title = TITLE_MAP[category];

  return (
    <>
      <Header />
      <main className="px-10 py-8 ml-8">
        <div className="flex justify-between items-center mb-6 mr-6">
          <h1 className="text-2xl font-bold">{title}</h1>
          <BackHome />
        </div>

        <MovieSection
          category={category as "upcoming" | "popular" | "top_rated"}
        />
      </main>
      <Pagination className="">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href={`/movies/${category}?page=1`} />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href={`/movies/${category}?page=1`}>
              1
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href={`/movies/${category}?page=2`} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
      <div className="pt-8">
        <Footer />
      </div>
    </>
  );
}
