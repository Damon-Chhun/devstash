export default function DashboardPage() {
  return (
    <>
      <aside className="hidden w-56 shrink-0 border-r border-border p-6 lg:block xl:w-64">
        <h2 className="text-lg font-semibold">Sidebar</h2>
      </aside>
      <main className="min-w-0 flex-1 p-4 sm:p-6">
        <h2 className="text-lg font-semibold">Main</h2>
      </main>
    </>
  );
}
