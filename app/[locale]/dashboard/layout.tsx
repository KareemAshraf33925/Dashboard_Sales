import Header from "./_components/Header";
import Asidebar from "./_components/Asidebar";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full">
      <div className="grid grid-cols-[50px_minmax(270px,_1fr)] md:grid-cols-6 h-dvh ">
        <div
          className="right col-span-1 row-span-3 h-full shadow-md
           bg-linear-to-b from-purple-900 to-purple-950 "
        >
          <Asidebar />
        </div>
        <div
          className="left md:col-span-5 row-span-3 h-full overflow-y-auto
          scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-gray-200 
          bg-linear-to-b from-purple-900 to-purple-950 "
        >
          <Header />

          {children}
        </div>
      </div>
    </div>
  );
}
