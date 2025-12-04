import MovieIcon from "@/app/_icon/MovieIcon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu";
import Mode from "@/app/_icon/Mode";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { Arrow } from "@radix-ui/react-popover";
import Genres from "./Genres";
export default function Header() {
  return (
    <div className="bg-white w-screen h-15 flex items-center justify-around">
      <div className="flex flex-row items-center gap-3">
        <MovieIcon></MovieIcon>
        <p className="text-purple-800 font-sans">MovieZ</p>
      </div>

      <div className="flex flex-row gap-3 items-center">
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Genre</NavigationMenuTrigger>
              <NavigationMenuContent>
                <NavigationMenuLink className=" flex items-start w-[577px] h-[333px]">
                  <div className="gap-8">
                    <h1 className="text-2xl font-sans">Genres</h1>
                    <p className="text-[16px]">See lists of movies by genre</p>
                  </div>

                  <div className="border border-gray-500 .h-\[1px\ w-[550px] mt-4"></div>
                  <div className="">
                    <Genres />
                  </div>
                </NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <Input className="w-90"></Input>
      </div>
      <div>
        <Mode className="" />
      </div>
    </div>
  );
}
