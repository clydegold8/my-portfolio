"use client";
import ButtonComponent from "./button";
import Typewriter from "typewriter-effect";

export default function Greetings() {
  return (
    <div className="greetings-page">
      <div className="welcome-greeting font-big-shoulders">
        <h1>HI!</h1>
      </div>
      <div className="welcome-content font-iceland lg:mr-15">
        <div className="title">
          <Typewriter
            onInit={(typewriter) => {
              typewriter.changeDelay(10).typeString("Welcome to my personal website").start();
            }}
          />
        </div>
        <div className="items mb-10">
          <Typewriter
            onInit={(typewriter) => {
              typewriter
                .pauseFor(1000)
                .changeDelay(10)
                .typeString(
                  `I built this website with a game-like, sci-fi-inspired interface, where every detail aligns with that theme. You'll find "quests" and "achievements" that represent my professional growth and highlight the projects I'm currently involved in.`,
                )
                .start();
            }}
          />
        </div>
        <div className="text-center">
          <ButtonComponent urlString="/portfolio" btnLabel="Enter the system" />
        </div>
      </div>
    </div>
  );
}
