import { Button, Image } from "@heroui/react";
import { Outlet, useNavigate } from "react-router";
import { AuthRoutes } from "@/types/routes";
import Logo from "@/assets/logo.svg";
import HelmetHeader from "@/components/HelmetHeader";
import HomeBg from "@/assets/backgroundImages/homeBg.svg";

export default function HomeLayout() {
  const navigate = useNavigate();
  return (
    <>
      <HelmetHeader
        title={"Home"}
        description={"Run your whole store from one place"}
      />
      <section
        className="min-h-screen bg-cover bg-center"
        style={{
          backgroundImage: `url(${HomeBg})`,
        }}
      >
        <header className="flex justify-between items-center px-8 py-3 bg-brand-secondary">
          <div className="flex items-center gap-2">
            <Image src={Logo} alt="logo" className="rounded-none" />
            <h3 className="text-xl text-brand-white-100 font-bold">
              Stallfront
            </h3>
          </div>

          <div className="space-x-4">
            <Button
              className="bg-brand-white-100 text-brand-black font-semibold"
              size="md"
              radius="sm"
              onPress={() => navigate(AuthRoutes.logIn)}
            >
              Login
            </Button>
            <Button
              className="bg-brand-primary-100 text-brand-black font-semibold hidden md:inline-block"
              radius="sm"
              size="md"
              onPress={() => navigate(AuthRoutes.createAccount)}
            >
              Create Account
            </Button>
          </div>
        </header>

        <main className="relative flex items-center justify-center h-[calc(100vh-64px)] px-8">
          <Outlet />
        </main>
      </section>
    </>
  );
}
