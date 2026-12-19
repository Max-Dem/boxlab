"use client";

import type { ReactNode } from "react";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { StageProvider } from "./StageProvider";
import { TransitionProvider } from "./TransitionProvider";
import { RootStage } from "@/components/three/RootStage";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/layout/Preloader";
import { CustomCursor } from "@/components/cursor/CustomCursor";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <SmoothScrollProvider>
      <StageProvider>
        <TransitionProvider>
          <a className="skip-link" href="#main">
            Перейти к содержанию
          </a>
          <Preloader />
          <RootStage />
          <div className="page-noise" aria-hidden="true" />
          <Header />
          <main id="main" className="site-main">
            {children}
          </main>
          <Footer />
          <CustomCursor />
        </TransitionProvider>
      </StageProvider>
    </SmoothScrollProvider>
  );
}
