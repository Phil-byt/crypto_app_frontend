export default function Sidebar() {
  return (
    <aside className="hidden lg:block w-64 border-r border-gray-200 min-h-screen p-4">
      <nav className="space-y-2">
        <div className="p-2 hover:bg-gray-100 rounded cursor-pointer font-medium">Dashboard</div>
        <div className="p-2 hover:bg-gray-100 rounded cursor-pointer font-medium">Assets</div>
        <div className="p-2 hover:bg-gray-100 rounded cursor-pointer font-medium">Trade</div>
      </nav>
    </aside>
  );
}