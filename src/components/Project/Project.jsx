import React from "react";
import "./Project.css";
import Card from "../Card/Card";
import amazon from "../../assets/amazon-f.jpeg";
import todolist from "../../assets/todo.jpg";
import tic from "../../assets/tic.png";
import weath from "../../assets/weather.png";
import shop from "../../assets/shop.webp";
import food from "../../assets/food.png";
import expence from "../../assets/expence.webp";
import resume from "../../assets/resume-ana.jpg";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Project = () => {
  useGSAP(() => {
    gsap.from("#para", {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: "#para",
        scrub: 2,
        start: "top 80%",
        end: "top 30%",
      },
    });

    gsap.from(".slider", {
      y: 100,
      duration: 1,
      opacity: 0,
      stagger: 1,
      scrollTrigger: {
        trigger: ".slider",
        scrub: 2,
        start: "top 70%",
        end: "top 30%",
      },
    });
  });

  return (
    <div id="projects">
      <h1 id="para">
        A responsive portfolio website showcasing my web development projects
        and skills
      </h1>

      <div className="slider">
        <Card title="Amazon Clone" image={amazon} type="project" />
        <Card title="To Do List App" image={todolist} type="project" />
        <Card title="Tic Tac Toc" image={tic} type="project" />
        <Card title="Weather Application" image={weath} type="project" />
        <Card title="Online Shoping" image={shop} type="project" />
        <Card title="Food Delivery App" image={food} type="project" />
        <Card title="Expence Tracker" image={expence} type="project" />
        <Card title="Resume Builder" image={resume} type="project" />
      </div>
    </div>
  );
};

export default Project;
