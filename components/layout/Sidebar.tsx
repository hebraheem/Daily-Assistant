import SidebarContent from "./SidebarContent";

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-full w-64 hidden lg:block z-40">
      <SidebarContent />
    </aside>
  );
}
