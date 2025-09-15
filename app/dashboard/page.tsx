



import dynamic from "next/dynamic";
import Header from "../components/Header";
import DashboardLayout from "../components/DashboardLayout";
// import Slidebar from '../components/SlideBar'

export default function DashboardPage() {
  return (
    // <div className="min-h-screen bg-gray-50">
    //   <Header />
    //   <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    //     <div className="space-y-6">
    //       <div className="bg-white p-6 rounded shadow">
    //         <h2 className="text-2xl font-semibold">Dashboard</h2>
    //         <p className="text-sm text-gray-600 mt-2">
    //           This is your dashboard content. Add boards, lists, stats, etc.
    //         </p>
    //       </div>
    //     </div>
    //     {/* <Slidebar /> */}
    //   </main>
    // </div>
     <DashboardLayout>
      <div className="bg-white p-6 rounded shadow">
        <h1>Dashboard</h1>
      </div>
    </DashboardLayout>
  );
}
