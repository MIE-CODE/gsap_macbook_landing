import { useGSAP } from "@gsap/react";
import { useMediaQuery } from "react-responsive";
import gsap from "gsap";
export default function ShowCase() {
  const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });
  useGSAP(() => {
    if (!isTablet) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#showcase",
          start: "top top",
          end: "bottom top",
          scrub: true,
          pin: true,
        },
      });
      tl.to(".mask img", {
        transform: "scale(1.1)",
      }).to(".content", { opacity: 1, y: 0, ease: "power1.in" });
    }
  }, [isTablet]);
  return (
    <section id="showcase">
      <div className="media">
        <video src="/videos/game.mp4" loop muted playsInline autoPlay />
        <div className="mask">
          <img src="/mask-logo.svg" alt="" />
        </div>
      </div>

      <div className="content">
        <div className="wrapper">
          <div className="lg:max-w-md">
            <h2>Rocket Chip</h2>
            <div className="space-y-5 mt-7 pe-10">
              <p>
                Intoducing{" "}
                <span className="text-white">
                  M4, the next generation of Apple silicon
                </span>{" "}
                . M4 powers
              </p>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus
                fuga dignissimos ab neque consequatur quos molestias earum
                laborum, animi nam eum dolorum eos facilis, harum deserunt?
                Dolor omnis
              </p>
              <p>
                maiores, velit vero iusto, odio omnis quas ullam voluptas at?
                Placeat atque saepe minima accusantium! Provident sed,
                consectetur dolore nulla exercitationem ipsa necessitatibus,
                alias id praesentium accusamus odio! Accusamus alias,{" "}
              </p>
              <p className="text-primary">
                Learn more about Apple Intelligence
              </p>
            </div>
          </div>
          <div className="max-w-3xs space-y-14">
            <div className="space-y-2">
              <p>Up to</p>
              <h3>4x faster</h3>
              <p>pro rendering performance than M2</p>
            </div>
            <div className="space-y-2">
              <p>Up to</p>
              <h3>1.5x faster</h3>
              <p>CPU performance than M2</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
