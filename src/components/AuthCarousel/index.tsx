/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import Slider from "react-slick";
import { Image } from "@heroui/react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Logo from "@/assets/logo.svg";
import Slide1 from "@/assets/carouselImages/carouselBg1.png";
import Slide2 from "@/assets/carouselImages/carouselBg2.png";
import Slide3 from "@/assets/carouselImages/carouselBg3.png";
import Slide4 from "@/assets/carouselImages/carouselBg4.png";
import Slide5 from "@/assets/carouselImages/carouselBg5.png";
import Slide6 from "@/assets/carouselImages/carouselBg6.png";

export default function AuthCarousel() {
  const [backgroundImage, setBackgroundImage] = useState<string>(Slide1);
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const SlickSlider = Slider as any;

  const settings = {
    dots: true,
    infinite: true,
    speed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "linear",
    beforeChange: (_current: any, next: string | any) => {
      const images = [Slide1, Slide2, Slide3, Slide4, Slide5, Slide6];
      setBackgroundImage(images[next]);
    },
    afterChange: (current: number) => {
      setActiveSlide(current);
    },
    appendDots: (dots: string | number) => (
      <div
        style={{
          position: "absolute",
          bottom: "100px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "10px",
          justifyContent: "center",
          alignItems: "center",
          margin: "0 auto",
        }}
      >
        <ul style={{ margin: "0", padding: "0" }}> {dots} </ul>
      </div>
    ),
    customPaging: (i: number) => (
      <div
        style={{
          width: "14px",
          height: "14px",
          borderRadius: "50%",
          backgroundColor: activeSlide === i ? "#FACB0F" : "#868476",
          cursor: "pointer",
          transition: "background-color 0.3s ease",
        }}
      />
    ),
  };

  return (
    <div
      className="relative h-screen w-full"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transition: "background-image 0.5s ease-in-out",
      }}
    >
      <SlickSlider {...settings}>
        {/* slide 1 */}
        <div className="h-full flex items-center justify-center ">
          <div className="text-center bg-brand-black bg-opacity-50   space-y-6 flex flex-col justify-center items-center h-screen">
            <Image
              src={Logo}
              alt="logo"
              className="rounded-none w-[90px] h-[90px]"
            />
            <div className="space-y-6 max-w-lg">
              <h3 className="text-5xl font-bold text-brand-white-100">
                Earn Foreign Income right from home
              </h3>
              <p className="text-base text-brand-white-200">
                Join Shopme and export your goods and services to customers
                abroad, all from Nigeria
              </p>
            </div>
          </div>
        </div>

        {/* slide 2 */}

        <div className="h-full flex items-center justify-center ">
          <div className="text-center bg-brand-black bg-opacity-50   space-y-6 flex flex-col justify-center items-center h-screen">
            <Image
              src={Logo}
              alt="logo"
              className="rounded-none w-[90px] h-[90px]"
            />
            <div className="space-y-6 max-w-lg">
              <h3 className="text-5xl font-bold text-brand-white-100">
                Earn Foreign Income right from home
              </h3>
              <p className="text-base text-brand-white-200">
                Join Shopme and export your goods and services to customers
                abroad, all from Nigeria
              </p>
            </div>
          </div>
        </div>
        {/* slide 3 */}

        <div className="h-full flex items-center justify-center ">
          <div className="text-center bg-brand-black bg-opacity-50   space-y-6 flex flex-col justify-center items-center h-screen">
            <Image
              src={Logo}
              alt="logo"
              className="rounded-none w-[90px] h-[90px]"
            />
            <div className="space-y-6 max-w-lg">
              <h3 className="text-5xl font-bold text-brand-white-100">
                Earn Foreign Income right from home
              </h3>
              <p className="text-base text-brand-white-200">
                Join Shopme and export your goods and services to customers
                abroad, all from Nigeria
              </p>
            </div>
          </div>
        </div>
        {/* slide 4 */}

        <div className="h-full flex items-center justify-center ">
          <div className="text-center bg-brand-black bg-opacity-50   space-y-6 flex flex-col justify-center items-center h-screen">
            <Image
              src={Logo}
              alt="logo"
              className="rounded-none w-[90px] h-[90px]"
            />
            <div className="space-y-6 max-w-lg">
              <h3 className="text-5xl font-bold text-brand-white-100">
                Earn Foreign Income right from home
              </h3>
              <p className="text-base text-brand-white-200">
                Join Shopme and export your goods and services to customers
                abroad, all from Nigeria
              </p>
            </div>
          </div>
        </div>
        {/* slide 5 */}
        <div className="h-full flex items-center justify-center ">
          <div className="text-center bg-brand-black bg-opacity-50   space-y-6 flex flex-col justify-center items-center h-screen">
            <Image
              src={Logo}
              alt="logo"
              className="rounded-none w-[90px] h-[90px]"
            />
            <div className="space-y-6 max-w-lg">
              <h3 className="text-5xl font-bold text-brand-white-100">
                Earn Foreign Income right from home
              </h3>
              <p className="text-base text-brand-white-200">
                Join Shopme and export your goods and services to customers
                abroad, all from Nigeria
              </p>
            </div>
          </div>
        </div>
        {/* slide 6 */}

        <div className="h-full flex items-center justify-center ">
          <div className="text-center bg-brand-black bg-opacity-50   space-y-6 flex flex-col justify-center items-center h-screen">
            <Image
              src={Logo}
              alt="logo"
              className="rounded-none w-[90px] h-[90px]"
            />
            <div className="space-y-6 max-w-lg">
              <h3 className="text-5xl font-bold text-brand-white-100">
                Earn Foreign Income right from home
              </h3>
              <p className="text-base text-brand-white-200">
                Join Shopme and export your goods and services to customers
                abroad, all from Nigeria
              </p>
            </div>
          </div>
        </div>
      </SlickSlider>
    </div>
  );
}
