"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { CustomEase } from "gsap/CustomEase";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, Flip, CustomEase);

  if (!CustomEase.get("boxlab")) {
    CustomEase.create("boxlab", "M0,0 C0.74,0 0.16,1 1,1");
  }
  if (!CustomEase.get("boxlab-in")) {
    CustomEase.create("boxlab-in", "M0,0 C0.6,0 0.2,1 1,1");
  }
  if (!CustomEase.get("boxlab-mask")) {
    CustomEase.create("boxlab-mask", "M0,0 C0.22,1 0.36,1 1,1");
  }
}

export { gsap, ScrollTrigger, Flip, CustomEase };
