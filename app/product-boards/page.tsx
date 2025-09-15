import DashboardLayout from "../components/DashboardLayout";
import KanbanBoard from "../components/KanbanBoard";


export default function ProductBoardsPage() {
  return (
    <DashboardLayout>
      <div className="bg-white rounded p-6 shadow w-[102%]">
        <h1 className="text-2xl font-semibold">Product Boards</h1>
        <p className="text-sm text-gray-600 mt-2">
          Use this page to view and drag/drop products across boards.
        </p>
        <KanbanBoard />
      </div>
    </DashboardLayout>
  );
}
