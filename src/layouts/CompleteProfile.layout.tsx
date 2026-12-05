import { Button, Image } from "@heroui/react";
import { NavLink, Outlet } from "react-router";
import HelmetHeader from "@/components/HelmetHeader";
import { IoMdClose } from "react-icons/io";
import { BiArrowBack } from "react-icons/bi";
import { AuthRoutes, ProfileRoutes } from "@/types/routes";
import Logo from "@/assets/logo.svg";

const sideBarItem = [
  { title: "Personal Information", path: ProfileRoutes.personalInfo },
  { title: "Business Information", path: ProfileRoutes.businessInfo },
  { title: "Store Setup", path: ProfileRoutes.storeSetup },
  { title: "Review", path: ProfileRoutes.review },
];

export default function CompleteProfileLayout() {
  return (
    <>
      <HelmetHeader
        title={"Complete Profile"}
        description={"Run your whole store from one place"}
      />
      <section>
        <header className="flex justify-between items-center px-4 md:px-8 py-3 bg-brand-white-300">
          <NavLink
            to={AuthRoutes.home}
            className="flex items-center gap-2 cursor-pointer"
          >
            <Image src={Logo} alt="logo" className="rounded-none" />
            <h3 className="text-xl text-brand-black font-bold mt-1">
              Stallfront
            </h3>
          </NavLink>

          <Button isIconOnly className="bg-brand-white-100" size="sm">
            <IoMdClose className="text-xl text-brand-black" />
          </Button>
        </header>

        <main className="bg-brand-white-300 h-[calc(100vh-64px)] px-4 md:px-8 py-4 flex">
          <div className="w-1/5 hidden md:block py-6 px-8">
            <nav className="flex flex-col space-y-2">
              {sideBarItem.map((item, index) => (
                <NavLink
                  key={index}
                  to={item.path}
                  className={({ isActive }) =>
                    `text-base ${isActive ? "font-medium text-brand-black underline" : "text-brand-grey hover:underline"}`
                  }
                >
                  {item.title}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="w-full md:w-11/12 space-y-4">
            <Button
              isIconOnly
              className="bg-brand-white-100 flex md:hidden"
              size="sm"
            >
              <BiArrowBack className="text-xl text-brand-black" />
            </Button>
            <div className="py-4 md:py-12 px-2 md:px-4 flex md:justify-center  bg-brand-white-100 rounded-3xl h-full">
              <Outlet />
            </div>
          </div>
        </main>
      </section>
    </>
  );
}
