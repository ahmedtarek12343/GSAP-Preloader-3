import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "./App.css";
import CustomEase from "gsap/src/CustomEase";
import SplitText from "gsap/src/SplitText";
gsap.registerPlugin(SplitText, CustomEase);
CustomEase.create("hop", "0.9,0,0.1,1");
CustomEase.create("glide", "0.8,0,0.2,1");

function App() {
  useGSAP(() => {
    const imgWrappers = gsap.utils.toArray(".img-wrapper");

    imgWrappers.forEach((imgWrapper) => {
      gsap.set(imgWrapper, { scale: 0.6 });
    });
    const counter = { value: 0 };

    const tl = gsap.timeline();
    SplitText.create("h1", {
      type: "lines",
      linesClass: "line",
      mask: "lines",
      autoSplit: true,
    });
    gsap.set(".line", { y: "125%" });

    const tl2 = gsap.timeline();

    tl2
      .from(".preloader-text", {
        yPercent: -100,
        opacity: 0,
        stagger: 2,
        ease: "glide",
      })
      .to(
        ".preloader-text",
        {
          yPercent: 100,
          opacity: 0,
          stagger: 2,
          ease: "glide",
        },
        "<1.8",
      );

    tl.to(counter, {
      value: 50,
      duration: 2,
      ease: "power1.out",
      onUpdate: () => {
        document.querySelector(".number").textContent = Math.floor(
          counter.value,
        );
      },
    })
      .from(
        ".img-wrapper",
        {
          opacity: 0,
          y: 120,
          ease: "back",
          duration: 1,
          stagger: 0.2,
        },
        "<",
      )
      .to(".images-cont", {
        gap: 15,
        duration: 1,
        ease: "glide",
      })
      .to(
        ".img-wrapper",
        {
          scale: 1,
          duration: 1,
          ease: "glide",
        },
        "<",
      )
      .to(".not-main", {
        clipPath: "inset(0 0 100% 0)",
        duration: 1,
        stagger: {
          each: 0.03,
          from: "center",
        },
        ease: "power4.out",
      })
      .to(".not-main", {
        display: "none",
        duration: 0,
      })
      .to(".main-img", {
        scale: 1.9,
        duration: 1,
        ease: "hop",
      })
      .to(
        ".preloader",
        {
          clipPath: "inset(0 0 100% 0)",
          duration: 1,
          ease: "power2.inOut",
        },
        "<0.6",
      )
      .to(
        "h1 .line",
        {
          y: "0%",
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
        },
        "<0.4",
      )
      .to(
        counter,
        {
          value: 101,
          duration: 2,
          ease: "power1.out",
          onUpdate: () => {
            document.querySelector(".number").textContent = Math.floor(
              counter.value,
            );
          },
        },
        3,
      );
  });
  return (
    <>
      <div className="relative h-screen overflow-hidden bg-[#67242b]">
        <nav className="fixed flex justify-between w-full top-0 p-6">
          <div className="font-bold text-lg">THE AKATSUKI</div>
          <div className="flex flex-col text-right font-semibold text-lg">
            <span>INFO</span>
            <span>APPROACH</span>
            <span>INDEX</span>
            <span>CONTACT</span>
          </div>
        </nav>

        <div className="absolute bottom-5 w-full">
          <h1 className="text-[21vw] leading-[0.8] text-center uppercase font-bold">
            ITACHI <br /> UCHIHA
          </h1>
        </div>

        <div className="preloader bg-black h-screen w-full fixed top-0">
          <div className="overflow-hidden absolute top-7 left-7 text-lg font-bold text-white">
            <span className="inline-block preloader-text">Akatsuki</span>
          </div>

          <div className="overflow-hidden absolute top-7 left-7 text-lg font-bold text-white">
            <span className="inline-block preloader-text">Itachi</span>
          </div>
          <div className="overflow-hidden absolute top-7 left-7 text-lg font-bold text-white">
            <span className="inline-block preloader-text">Konan</span>
          </div>

          <div className="absolute bottom-7 right-7 flex text-white text-7xl font-semibold">
            <div className="number">0</div>
          </div>
        </div>

        <div className="images-cont flex items-center h-screen justify-center gap-[12vw]">
          <div className="img-wrapper not-main h-[200px] md:h-[400px] aspect-8/17 hidden md:block">
            <img
              src="/Deidara02.webp"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="img-wrapper not-main h-[200px] md:h-[400px] aspect-8/17">
            <img
              src="public\102-1026715_pain-naruto-png-pain-akatsuki-transparent-png-removebg-preview.png"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>{" "}
          <div className="img-wrapper main-img h-[200px] md:h-[400px] aspect-8/17">
            <img
              src="public\Itachi_Uchiha_29.webp"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="img-wrapper not-main h-[200px] md:h-[400px] aspect-8/17">
            <img
              src="public\499-4994146_tobi-naruto-png-naruto-akatsuki-robe-transparent-png-removebg-preview.png"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="img-wrapper not-main h-[200px] md:h-[400px] aspect-8/17 hidden md:block">
            <img
              src="public\Konan_full.webp"
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
      <div className="h-screen"></div>
    </>
  );
}

export default App;
