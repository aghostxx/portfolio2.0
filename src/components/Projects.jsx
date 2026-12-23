import React, {useRef} from "react";
import ProjectCard from "./ProjectCard";
import portfolio from "../assets/portfolio_website.png";
import polaroid from "../assets/pretty_polaroid_website.png";
import devPulse from "../assets/devPulse.png";
import bus_reservation from "../assets/bus_reservation_website.png";
import sar_img_col from "../assets/SAR_image_colorisation.png";
import oisync_website from "../assets/oisync_website.png";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const projectsRef = useRef();
  const headingRef = useRef();
  const containerRef = useRef();

  useGSAP(() => {

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: projectsRef.current,
        start: "top 60%",
        toggleActions: "play none restart reverse",
      }
    })

    tl.from(headingRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.7,
    })
    .from(containerRef.current, {
      y: 50,
      opacity: 0,
      duration: 1,
    });
    
  }, []);

  return (
    <section ref={projectsRef}
      id="projects"
      className="w-full h-max pb-[4rem] bg-[#000000] justify-center items-center text-pink-300"
    >
      <h2 ref={headingRef} className="font-poppins pt-[5rem] pb-[3rem] pl-[2rem] pr-[2rem] text-center text-2xl md:text-4xl font-medium tracking-wider animated-text">
        Here are the projects I worked on...
      </h2>
      <div ref={containerRef} className="container mx-auto flex flex-col justify-around items-center gap-[3rem] xl:gap-[4rem]">

        <ProjectCard
          image={devPulse}
          heading="DevPulse - A Developer Analytics Dashboard"
          repoLink="https://github.com/aghostxx/devPulse"
          liveLink="https://dev-pulse-io.vercel.app/"
          body="DevPulse is a developer analytics dashboard that brings GitHub stats, language breakdowns, and LeetCode stats into one clean, unified workspace. Built using Next.js, TypeScript, Tailwind CSS, Shadcn UI, Tanstack Query, PostgreSQL, Prisma ORM, Auth0, Recharts and Vercel."
        />

        <ProjectCard
          image={polaroid}
          heading="Pretty Polaroid - A Themed Photobooth Web App"
          repoLink="https://github.com/aghostxx/polaroid-camera"
          liveLink="https://pretty-polaroid.vercel.app/"
          body="Pretty Polaroid is a browser-based multi-themed photobooth that lets you capture photos from your camera and turn them into cozy, Polaroid-style shots with tints and stickers — all in the browser. Powered by Next.js, TypeScript, Tailwind CSS, Shadcn UI, Jest, React Testing Library, Playwright and Vercel."
        />

        <ProjectCard
          image={oisync_website}
          heading="OiSync Landing Page and Documentation Website"
          liveLink="https://oisync.com"
          body="The landing page and documentation website for OiSync, an AI memory synchronization platform. Built using Next.js, Tailwind CSS and Shadcn UI."
        />

        <ProjectCard
          image={portfolio}
          heading="Personal Portfolio Website"
          repoLink="https://github.com/aghostxx/portfolio2.0"
          liveLink="https://ankana-ghosh.netlify.app/"
          body="This is a personal portfolio website created using React, TailwindCSS and VantaJS."
        />

        <ProjectCard
          image={bus_reservation}
          heading="Bus.Anywhere - Bus Ticket and Seat Reservation Website"
          repoLink="https://github.com/aghostxx/bus_reservation_system"
          liveLink="https://bus-anywhere.netlify.app/"
          body="Bus.Anywhere is a full-stack bus ticket booking application built for learning and showcase — with user registration, seat selection, real-time seat availability, downloadable ticket, and user ticket history views."
        />

        <ProjectCard
          image={sar_img_col}
          heading="SAR Image Colorisation"
          repoLink="https://github.com/ShambaC/SAR-Image-Colorisation"
          liveLink="https://drive.google.com/file/d/1ntGH5519SMuEeXFSsejGJzurJGBGgWNO/view?usp=sharing"
          body="This project helps to colorise grayscale SAR images for better processing and analysis, using Latent Diffusion Model. Check out the demo video recording by clicking on the live link."
        />
      </div>
    </section>
  );
};

export default Projects;
