import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { useMediaQuery } from "react-responsive";
import gsap from "gsap";
import { performanceImages, performanceImgPositions } from "../constants";

type PerformanceImgPosition = {
  id: string;
  left?: number;
  right?: number;
  bottom?: number;
  transform?: string;
};

export default function Performance() {
  const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".content p",
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".content p",
            start: "top bottom",
            end: "top center",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );

      if (isMobile || !sectionRef.current) return;

      const tl = gsap.timeline({
        defaults: { ease: "power1.inOut", duration: 2, overwrite: "auto" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "center center",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      (performanceImgPositions as PerformanceImgPosition[]).forEach(
        ({ id, left, right, bottom, transform }) => {
          if (id === "p5") return;

          const vars: gsap.TweenVars = {};

          if (left !== undefined) vars.left = `${left}%`;
          if (right !== undefined) vars.right = `${right}%`;
          if (bottom !== undefined) vars.bottom = `${bottom}%`;
          if (transform) vars.transform = transform;

          tl.to(`.${id}`, vars, 0);
        },
      );
    },
    { scope: sectionRef, dependencies: [isMobile], revertOnUpdate: true },
  );

  return (
    <section id="performance" ref={sectionRef}>
      <h2>Next-level graphics performance. Game on.</h2>
      <div className="wrapper">
        {performanceImages.map(({ id, src }) => (
          <img key={id} src={src} className={id} alt={`Performance ${id}`} />
        ))}
      </div>
      <div className="content">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo
          molestias quibusdam dolorem temporibus deleniti, fuga provident
          voluptate suscipit quasi iure, est velit fugiat accusamus{" "}
          <span className="text-white">consectetur cum</span> quo ducimus et
          mollitia? Accusantium quas veritatis, sequi debitis ipsam expedita
          suscipit id delectus et, fugit, fuga doloremque numquam ipsa quo eos
          eveniet magni ducimus beatae ut quam velit quibusdam
        </p>
      </div>
    </section>
  );
}
