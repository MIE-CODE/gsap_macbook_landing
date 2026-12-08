import { Canvas } from "@react-three/fiber";
import StudioLight from "./studio-light";
import clsx from "clsx";
import { features, featureSequence } from "../constants";
import { Suspense, useEffect, useRef } from "react";
import * as THREE from "three";
import { Html } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import { Macbook } from "./models/Macbook";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useMacbookStore } from "../store";

const ModelScroll = () => {
  const groupRef = useRef<THREE.Group>(null);
  const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });
  const setTexture = useMacbookStore((state) => state.setTexture);
  useEffect(() => {
    const section = document.getElementById("features");
    if (!section) return;

    const videos: HTMLVideoElement[] = [];

    const preload = () => {
      featureSequence.forEach((feature) => {
        const video = document.createElement("video");
        Object.assign(video, {
          src: feature.videoPath,
          muted: true,
          playsInline: true,
          preload: "auto",
          crossOrigin: "anonymous",
        });
        video.load();
        videos.push(video);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        preload();
        observer.disconnect();
      },
      { rootMargin: "400px 0px" },
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      videos.forEach((video) => {
        video.pause();
        video.removeAttribute("src");
        video.load();
      });
    };
  }, []);

  useGSAP(() => {
    const modelTl = gsap.timeline({
      scrollTrigger: {
        trigger: "#f-canvas",
        start: "top top",
        end: "bottom top",
        scrub: 1,
        pin: true,
      },
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#f-canvas",
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });

    if (groupRef.current) {
      modelTl.to(groupRef.current.rotation, {
        y: Math.PI * 2,
        ease: "power1.inOut",
      });
    }

    const segments: { at: number; src: string }[] = [];

    featureSequence.forEach(({ videoPath, boxClass, delay }) => {
      segments.push({ at: tl.duration(), src: videoPath });
      tl.to(boxClass, { opacity: 1, y: 0, delay });
    });

    let activeTexture = "";
    const syncTexture = () => {
      const time = tl.time();
      let src = segments[0]?.src ?? "";
      for (const segment of segments) {
        if (time >= segment.at) src = segment.src;
      }
      if (!src || src === activeTexture) return;
      activeTexture = src;
      setTexture(src);
    };

    tl.eventCallback("onUpdate", syncTexture);
    syncTexture();
  }, []);

  return (
    <group ref={groupRef}>
      <Suspense
        fallback={
          <Html>
            <h1 className="text-white text-3xl uppercase ">Loading...</h1>
          </Html>
        }
      >
        <Macbook scale={isMobile ? 0.05 : 0.08} position={[0, -1, 0]} />
      </Suspense>
    </group>
  );
};
export default function Features() {
  return (
    <section id="features" className="relative">
      <h2>See it all in a new light.</h2>
      <Canvas id="f-canvas" camera={{}}>
        <StudioLight />
        <ambientLight intensity={0.5} />
        <ModelScroll />
      </Canvas>
      <div className="absolute inset-0">
        {features.map((feature, index) => (
          <div
            key={index}
            className={clsx("box", `box${index + 1}`, feature.styles)}
          >
            <img src={feature.icon} alt={feature.highlight} />
            <p>
              <span className="text-white">{feature.highlight}</span>{" "}
              {feature.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
