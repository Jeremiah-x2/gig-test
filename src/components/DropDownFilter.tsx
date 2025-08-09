import { ChevronDown } from "lucide-react";
import type { CategoriesFilter } from "./HomeJobs";
import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";

export default function DropDownFilter({
  categoryFilter,
  setCategoryFilter,
}: {
  categoryFilter: CategoriesFilter;
  setCategoryFilter: Dispatch<SetStateAction<CategoriesFilter>>;
}) {
  const [openDropDown, setOpenDropDown] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const categoryFilterSaved = localStorage.getItem("categoryFilter");
    if (categoryFilterSaved) {
      setCategoryFilter(categoryFilterSaved as CategoriesFilter);
    }
  }, []);
  return (
    <div className="relative">
      <div
        onClick={() => setOpenDropDown(!openDropDown)}
        className="border-2 w-[200px] px-4 py-2 rounded-xl flex justify-between items-center bg-gray-100 relative border-gray-300"
      >
        {categoryFilter}
        <ChevronDown />
      </div>
      <div
        className={`absolute w-full top-full my-2 transition-all duration-700 ${
          openDropDown ? `h-[200px]` : `h-[0px]`
        } overflow-hidden `}
      >
        <div
          ref={dropdownRef}
          className=" py-4  rounded-lg bg-gray-100 space-y-1 shadow-xl"
        >
          {(
            [
              "Select Category",
              "Design",
              "Development",
              "Marketing",
            ] as CategoriesFilter[]
          ).map((category: CategoriesFilter, index: number) => (
            <div
              onClick={() => {
                setCategoryFilter(category);
                localStorage.setItem("categoryFilter", category);
                setOpenDropDown(false);
              }}
              key={index}
              className="cursor-pointer hover:bg-white px-3 text-sm py-1 transition-all duration-150"
            >
              {category}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
