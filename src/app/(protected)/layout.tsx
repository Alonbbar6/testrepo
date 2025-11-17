import {
  Home09Icon,
  Mortarboard02Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";
import LayoutButton from "@/components/layout/LayoutButton";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-row col-start-2">
      <aside className="w-64 h-screen sticky top-0 bg-white p-4">
        <nav>
          <ul className="space-y-2">
            <li>
              <LayoutButton
                text="Overview"
                icon={Home09Icon}
                path="/dashboard"
              />
            </li>
            <li>
              <LayoutButton
                text="Learning"
                icon={Mortarboard02Icon}
                path="/courses"
              />
            </li>
            <li>
              <LayoutButton text="Profile" icon={UserIcon} path="/profile" />
            </li>
          </ul>
        </nav>
      </aside>
      <main className="flex-1 p-4 bg-gray-100">
        {children}
      </main>
    </div>
  );
}
