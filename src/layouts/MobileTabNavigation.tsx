import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { HiOutlineMenu, HiX } from "react-icons/hi";
import { MdKeyboardArrowDown, MdKeyboardArrowRight } from "react-icons/md";
import { menuItems, type MenuItem } from "@/components/data/dashboard";

const MobileTabNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState<{
    [key: string]: boolean;
  }>({});

  const mainTabs = menuItems.slice(0, 3);
  const menuTabsItems = menuItems.slice(3);

  const isActive = (item: MenuItem) => {
    if (item.href && location.pathname === item.href) return true;
    if (item.subItems) {
      return item.subItems.some((sub) => location.pathname === sub.href);
    }
    return false;
  };

  const handleNavigation = (href?: string) => {
    if (href) {
      navigate(href);
      setIsMenuOpen(false);
    }
  };

  const toggleSubMenu = (label: string) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  const handleMainTabClick = (item: MenuItem) => {
    if (item.expandable) {
      if (item.subItems && item.subItems.length > 0) {
        handleNavigation(item.subItems[0].href);
      }
    } else if (item.href) {
      handleNavigation(item.href);
    }
  };

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-4 z-50">
        <div className="flex items-center justify-between max-w-md mx-auto">
          {mainTabs.map((item) => {
            const active = isActive(item);
            return (
              <button
                key={item.label}
                onClick={() => handleMainTabClick(item)}
                className={`flex items-center justify-center py-2 px-3  border rounded-3xl transition-all duration-200 ${
                  active
                    ? "border-brand-white-200 text-brand-black bg-brand-white-300"
                    : "text-brand-black hover:bg-brand-white-200 border-brand-white-200"
                }`}
              >
                <div className="relative">
                  <item.icon
                    className={`w-6 h-6 ${active ? "text-brand-black" : "text-brand-black"}`}
                  />
                  {item.badge && (
                    <span className="absolute -top-2  -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </div>
                {active && (
                  <span className="text-sm font-medium  pl-2 text-brand-black">
                    {item.label}
                  </span>
                )}
              </button>
            );
          })}

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`flex flex-col items-center justify-center border border-brand-white-200 rounded-3xl hover:bg-brand-white-200 py-2 px-3 transition-all duration-200 ${
              isMenuOpen ? "bg-gray-100 text-brand-black" : "text-brand-black"
            }`}
          >
            {isMenuOpen ? (
              <HiX className="w-6 h-6" />
            ) : (
              <HiOutlineMenu className="w-6 h-6" />
            )}
            {isMenuOpen && (
              <span className="text-xs font-medium mt-1">Menu</span>
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      <div
        className={`fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="p-4">
          <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4" />

          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-brand-black">Menu</h3>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <HiX className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {menuTabsItems.map((item) => {
              const active = isActive(item);

              return (
                <div key={item.label} className="mb-2">
                  <button
                    onClick={() => {
                      if (item.expandable) {
                        toggleSubMenu(item.label);
                      } else {
                        handleNavigation(item.href);
                      }
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
                      active
                        ? "bg-brand-grey-state text-brand-black"
                        : "hover:bg-gray-50 text-gray-700"
                    }`}
                  >
                    <div className="flex items-center">
                      <item.icon
                        className={`w-5 h-5 mr-3 ${active ? "text-brand-black" : "text-gray-500"}`}
                      />
                      <span className="font-medium">{item.label}</span>
                      {item.badge && (
                        <span className="ml-2 bg-red-500 text-white text-xs rounded-full px-2 py-0.5">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    {item.expandable &&
                      (expandedMenus[item.label] ? (
                        <MdKeyboardArrowDown className="w-4 h-4" />
                      ) : (
                        <MdKeyboardArrowRight className="w-4 h-4" />
                      ))}
                  </button>

                  {item.expandable &&
                    expandedMenus[item.label] &&
                    item.subItems && (
                      <div className="ml-8 mt-2 space-y-1">
                        {item.subItems.map((subItem) => (
                          <button
                            key={subItem.label}
                            onClick={() => handleNavigation(subItem.href)}
                            className={`w-full text-left p-2 rounded-lg transition-colors ${
                              location.pathname === subItem.href
                                ? "bg-brand-grey-state text-brand-black"
                                : "hover:bg-gray-50 text-gray-600"
                            }`}
                          >
                            {subItem.label}
                          </button>
                        ))}
                      </div>
                    )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileTabNavigation;
