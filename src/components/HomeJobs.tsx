import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import axios from "axios";
import { AlertCircle, Search } from "lucide-react";
import { useState, type ChangeEvent } from "react";
import DropDownFilter from "./DropDownFilter";

export type CategoriesFilter =
  | "Design"
  | "Development"
  | "Marketing"
  | "Select Category";

export interface IJob {
  title: string;
  category: CategoriesFilter;
  price: string;
  description: string;
  id: string;
}

export default function HomeJobs() {
  const [filterValue, setFilterValue] = useState<string>("");
  const [categoryFilter, setCategoryFilter] =
    useState<CategoriesFilter>("Select Category");
  let jobData;
  const { data, error, isLoading, refetch }: UseQueryResult<any, Error | null> =
    useQuery({
      queryKey: ["jobs"],
      queryFn: async () => {
        try {
          const { data } = await axios.get("https://api.giglyte.co/gigs.php");
          return data;
        } catch (error) {
          throw error;
        }
      },
    });
  if (error)
    return (
      <div className=" min-h-[90dvh] flex justify-center items-center">
        <div className="flex flex-col items-center">
          <p>An Error Occured!</p>
          <button
            onClick={() => refetch()}
            className="flex items-center text-xl cursor-pointer font-semibold bg-blue-500 px-4 py-1 text-white gap-2 rounded-lg"
          >
            Retry <AlertCircle size={20} />
          </button>
        </div>
      </div>
    );
  if (isLoading)
    return (
      <div className=" min-h-[90dvh] flex justify-center items-center">
        <div className="w-20 h-20 rounded-full border-8 border-blue-100 bg-white border-t-blue-500 animate-spin"></div>
      </div>
    );
  function excapeRegex(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  const excapedSearch = excapeRegex(filterValue);
  if (data) {
    if (categoryFilter !== "Select Category" && filterValue !== "") {
      jobData = data.filter((job: IJob) => {
        if (
          job.category === categoryFilter &&
          new RegExp(excapedSearch, "i").test(job.title)
        )
          return data;
      });
    } else if (filterValue !== "" && categoryFilter === "Select Category") {
      jobData = data.filter((job: IJob) =>
        new RegExp(excapedSearch, "i").test(job.title)
      );
    } else if (filterValue === "" && categoryFilter !== "Select Category") {
      jobData = data.filter((job: IJob) => job.category === categoryFilter);
    } else if (filterValue === "" && categoryFilter === "Select Category") {
      jobData = data;
    }
  }

  if (jobData) {
    return (
      <div className="pt-12">
        <div className="flex px-4 lg:px-12 mb-12 flex-col-reverse gap-2 lg:flex-row justify-between">
          <DropDownFilter
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
          />
          <div className="relative ">
            <input
              type="text"
              className="border-2 border-gray-300 focus:border-blue-500 transition-all duration-300 focus:shadow-lg px-4 outline-none h-12 w-full lg:w-[400px] rounded-xl"
              placeholder="Search"
              value={filterValue}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setFilterValue(e.target.value)
              }
            />
            <span className="absolute top-1/2 text-gray-300 right-2 -translate-y-1/2">
              <Search />
            </span>
          </div>
        </div>
        <div className="grid lg:grid-cols-3 lg:px-12 gap-8 justify-center ">
          {jobData.map((job: IJob) => (
            <div
              key={job.id}
              className="border-2 space-y-4 border-blue-500 rounded-xl px-4 py-3 w-[300px] bg-white/40 shadow-lg"
            >
              <div>
                <h3 className="font-semibold text-blue-400">{job.title}</h3>
                <div className="h-[1px] bg-blue-500 my-2"></div>
                <p className="line-clamp-2">{job.description}</p>
              </div>
              <div className=" space-y-2">
                <div className="inline-block px-2 bg-blue-500 text-white py-[2px] rounded-full">
                  <p className="text-sm">{job.category}</p>
                </div>

                <div className="flex justify-between items-center">
                  <div className="font-semibold text-[#222]">${job.price}</div>
                  <button className="bg-blue-500 text-white px-3 py-1 rounded-md">
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
}
