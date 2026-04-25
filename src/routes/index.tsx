import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { LoadingScreen } from "@/components/portfolio/LoadingScreen";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { Works } from "@/components/portfolio/Works";
import { Journal } from "@/components/portfolio/Journal";
import { Explorations } from "@/components/portfolio/Explorations";
import { Stats } from "@/components/portfolio/Stats";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Ankam Yashwanth — Frontend Developer" },
      {
        name: "description",
        content:
          "Portfolio of Ankam Yashwanth Kumar — Frontend Developer based in Hyderabad, building responsive React interfaces.",
      },
      { property: "og:title", content: "Ankam Yashwanth — Frontend Developer" },
      {
        property: "og:description",
        content: "Frontend Developer crafting responsive, scalable React experiences.",
      },
    ],
  }),
});

function Index() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      <main className="bg-bg text-text-primary font-body">
        <Navbar />
        <Hero />
        <Works />
        <Journal />
        <Explorations />
        <Stats />
        <Contact />
      </main>
    </>
  );
}
