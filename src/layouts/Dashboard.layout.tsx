import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router";
import Logo from "@/assets/logo.svg";
import { CiSearch } from "react-icons/ci";
import { MdKeyboardArrowDown } from "react-icons/md";
import { BsThreeDotsVertical } from "react-icons/bs";
import {
  menuItems,
  type ExpandedMenus,
  type MenuItem,
  type SubMenuItem,
} from "@/components/data/dashboard";
import { Image } from "@heroui/react";
import MobileTabNavigation from "./MobileTabNavigation";

export default function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedMenus, setExpandedMenus] = useState<ExpandedMenus>({});

  const toggleMenu = (menu: string): void => {
    setExpandedMenus((prev) => ({
      ...prev,
      [menu]: !prev[menu],
    }));
  };

  const handleNavigation = (href: string): void => {
    if (href) {
      navigate(href);
    }
  };

  const handleMenuClick = (item: MenuItem): void => {
    if (item.expandable) {
      toggleMenu(item.label);
    } else if (item.href) {
      handleNavigation(item.href);
    }
  };

  const handleSubMenuClick = (subItem: SubMenuItem): void => {
    handleNavigation(subItem.href);
  };

  // Check if a menu item is active
  const isMenuItemActive = (item: MenuItem): boolean => {
    if (item.href && location.pathname === item.href) {
      return true;
    }

    // Check if any sub-item is active
    if (item.subItems) {
      return item.subItems.some(
        (subItem) => location.pathname === subItem.href,
      );
    }

    return false;
  };

  // Check if a sub-menu item is active
  const isSubMenuItemActive = (subItem: SubMenuItem): boolean => {
    return location.pathname === subItem.href;
  };

  // Check if menu item should have black text by default
  const shouldHaveBlackText = (label: string): boolean => {
    return label === "Messages" || label === "Account";
  };

  return (
    <div className="flex h-screen bg-brand-white-100">
      <aside className="hidden md:flex w-64 lg:w-72 bg-white shadow-sm border-r space-y-7 py-6 border-gray-200 flex-col p-4">
        <div className="flex items-center gap-2">
          <Image height={36} src={Logo} alt="logo" className="rounded-none" />
          <h3 className="text-xl text-brand-black font-bold">Stallfront</h3>
        </div>

        <div className="">
          <div className="relative">
            <CiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-brand-black w-5 h-5" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary-400 placeholder:text-brand-text-primary focus:border-transparent"
            />
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = isMenuItemActive(item);
            const hasBlackTextDefault = shouldHaveBlackText(item.label);

            return (
              <div key={item.label} className="mb-5">
                <div
                  className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-colors  ${
                    isActive
                      ? "bg-brand-grey-state text-brand-black"
                      : hasBlackTextDefault
                        ? "hover:bg-gray-50 text-brand-black"
                        : "hover:bg-gray-50 text-[#333333]/50"
                  }`}
                  onClick={() => handleMenuClick(item)}
                >
                  <div className="flex items-center">
                    <item.icon className="w-5 h-5 mr-3" />
                    <span className="text-base font-light">{item.label}</span>
                  </div>
                  <div className="flex items-center">
                    {item.badge && (
                      <span className="text-brand-text-primary bg-brand-grey-state border:brand-text-primary  border-2 text-xs rounded-full px-3 py-0.5 mr-2">
                        {item.badge}
                      </span>
                    )}
                    {item.expandable && (
                      <MdKeyboardArrowDown
                        className={`w-4 h-4 transition-transform ${
                          expandedMenus[item.label] ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </div>
                </div>

                {item.expandable &&
                  expandedMenus[item.label] &&
                  item.subItems && (
                    <div className="ml-8 mt-1 space-y-1">
                      {item.subItems.map((subItem) => {
                        const isSubActive = isSubMenuItemActive(subItem);

                        return (
                          <div
                            key={subItem.label}
                            className={`px-3 py-2 text-sm cursor-pointer rounded-lg transition-colors ${
                              isSubActive
                                ? "text-brand-black bg-brand-grey-state"
                                : "text-[#333333]/50 hover:text-gray-700 hover:bg-gray-50"
                            }`}
                            onClick={() => handleSubMenuClick(subItem)}
                          >
                            {subItem.label}
                          </div>
                        );
                      })}
                    </div>
                  )}
              </div>
            );
          })}
        </nav>

        <div className="mt-auto pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between px-3 py-3 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-gray-300 overflow-hidden mr-3">
                <Image
                  height={36}
                  src={Logo}
                  alt="logo"
                  className="rounded-none"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-brand-black">
                  Zainab Idris
                </span>
                <span className="text-xs text-gray-500">Deezeehairs</span>
              </div>
            </div>
            <BsThreeDotsVertical className="w-4 h-4 text-gray-400" />
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-auto pb-20 md:pb-0">
        <Outlet />
      </main>

      <div className="md:hidden">
        <MobileTabNavigation />
      </div>
    </div>
  );
}
