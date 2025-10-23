import React, { useState, useRef } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import image from "./assets/image.svg";
const App = () => {
  const [active, setActive] = useState(0);
  const buttons = ["About Me", "Experinences", "Recommended"];
  const [images, setImages] = useState([image, image, image]);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const containerRef = useRef(null);

  const scrollByBlock = (direction) => {
    const container = containerRef.current;
    if (!container) return;
    setCanScrollPrev(container.scrollLeft > 0);
    setCanScrollNext(
      container.scrollLeft + container.clientWidth < container.scrollWidth - 1
    );
    const blockWidth = container.clientWidth;
    container.scrollBy({
      left: direction === "next" ? blockWidth : -blockWidth,
      behavior: "smooth",
    });
  };
  const handleAddImage = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const newImageUrl = URL.createObjectURL(file);
    setImages((prev) => [...prev, newImageUrl]);
  };
  return (
    <div className=" flex justify-between h-screen w-screen">
      <div className="flex-1 bg-slate-400"></div>
      <div className="flex-1 bg-[#25292e] flex flex-col gap-5 py-3 lg:py-15 px-5 w-1/2 overflow-hidden">
        <div className="p-5 bg-[#343a40] shadow-[10px_10px_5px_rgba(0,0,0,0.4)]  rounded-2xl text-[#6e6e6e] flex flex-col px-5 pr-4 gap-10">
          <div className="relative inline-flex bg-black  p-1  justify-evenly w-full rounded-2xl">
            <div
              className="absolute rounded-2xl top-1 left-1 h-[calc(100%-0.7rem)] bg-[#28292f] z-40 transition-all duration-500 shadow-xl shadow-black"
              style={{
                width: `${100 / (buttons.length + 0.1)}%`,
                transform: `translateX(${active * 100}%)`,
              }}
            ></div>
            <div className="flex gap-2 w-full">
              {buttons.map((label, i) => (
                <button
                  class="relative overflow-hidden px-2 w-full rounded-2xl py-3 text-white    group"
                  key={label}
                  onClick={() => setActive(i)}
                >
                  <span class="relative z-50">{label}</span>
                  <span
                    class={`absolute left-0 top-0 w-0 h-full bg-[#171719] transition-all duration-1000  ${
                      active === i
                        ? "text-white "
                        : "text-gray-100 group-hover:w-full"
                    } `}
                  ></span>
                </button>
              ))}
            </div>
          </div>
          {/* </div> */}
          <div>
            <p>
              Hello! I'm Dave,your sales rep here from Salesforce.I've been
              working at this awesome company from three years
            </p>
            <br />
            <p>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Placeat
              praesentium laborum molestiae ut omnis! Aliquid pariatur adipisci
              reprehenderit mollitia placeat ad nisi blanditiis possimus illum
              vel. Quisquam eveniet recusandae consectetur.
            </p>
          </div>
        </div>
        <div className=" h-1  bg-[#3e4145] shadow-md shadow-black z-50 mx-5"></div>
        <div className="bg-[#343a40] rounded-2xl p-4  shadow-[10px_10px_5px_rgba(0,0,0,0.4)]">
          <div className="flex justify-between items-center rounded-2xl px-8">
            <div className="bg-[#171717] text-white px-8 py-3 rounded-xl ">
              Gallery
            </div>
            <div className="flex gap-3 items-center">
              {" "}
              <label className=" shadow-lg  shadow-black  text-xs font-semibold text-white bg-[#424850] px-5 py-3  rounded-4xl">
                + ADD IMAGE
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAddImage}
                  className="hidden"
                />
              </label>
              <div className="flex gap-2">
                <FaArrowLeft
                  className={`text-white bg-[#26292d] text-4xl p-2 rounded-full font-extralight shadow-xl shadow-[#465769] active:bg-linear-to-br from-[#465769] to-black ${
                    canScrollPrev
                      ? "bg-gray-800 text-white hover:bg-[#202123]"
                      : "bg-linear-to-br from-[#465769] to-gray-800 text-gray-500  "
                  }`}
                  onClick={() => scrollByBlock("prev")}
                />
                <FaArrowRight
                  className={`text-white text-4xl font-extralight p-2 rounded-full shadow-xl shadow-[#4c5662] active:bg-[#465769]  ${
                    canScrollNext
                      ? " bg-[#26292d]  text-white hover:bg-[#202123]a"
                      : " bg-linear-to-br from-[#465769] to-gray-800 "
                  }`}
                  onClick={() => scrollByBlock("next")}
                />
              </div>
            </div>
          </div>
          <div
            ref={containerRef}
            className="flex gap-2 overflow-hidden w-[90%] max-w-3xl mx-auto rounded-lg  scroll-smooth"
          >
            {images.map((src, i) => (
              <div
                key={i}
                style={{ width: `${100 / 3}%` }}
                className="shrink-0  content-center  h-50  transition-transform duration-500"
              >
                <img
                  src={src}
                  alt={`Slide ${i}`}
                  className="w-56 h-60 md:h-50  object-cover rounded-xl"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="h-1  bg-[#3e4145] shadow-md shadow-black z-50 mx-5"></div>
      </div>
    </div>
  );
};

export default App;
