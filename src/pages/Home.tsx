import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import HomeJobs from "../components/HomeJobs";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

const queryClient = new QueryClient();

export default function Home() {
  return (
    <QueryClientProvider client={queryClient}>
      <main>
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr]">
          <Sidebar />
          <div>
            <Header />
            <HomeJobs />
          </div>
        </div>
      </main>
    </QueryClientProvider>
  );
}
