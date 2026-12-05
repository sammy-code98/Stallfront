import { Image } from "@heroui/react";
import Logo from "@/assets/loaderLogo.png";
import LoaderBg from "@/assets/backgroundImages/loaderBg.svg";

interface LoaderI {
  title: string;
  subText?: string;
}

export default function Loader(props: LoaderI) {
  return (
    <section
      className="fixed inset-0 min-h-screen w-full bg-cover bg-center flex flex-col justify-center items-center z-50"
      style={{
        backgroundImage: `url(${LoaderBg})`,
      }}
    >
      <div className="flex flex-col items-center gap-2 space-y-8">
        <Image src={Logo} alt="logo" className="rounded-none animate-ping" />
        <div className="space-y-3">
          <h3 className="text-2xl text-brand-black font-medium  text-center">
            {props.title}
          </h3>
          <p className="text-base text-brand-grey italic text-center">
            {props.subText}
          </p>
        </div>
      </div>
    </section>
  );
}
