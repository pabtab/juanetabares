import React from "react";
import Head from "next/head";

import { LanguageProvider } from "../app/context/LanguageContext";
import SeoHead from "../app/seo/SeoHead";
import Navbar from "../app/components/Navbar";
import Hero from "../app/sections/Hero";
import Services from "../app/sections/Services";
import About from "../app/sections/About";
import Gallery from "../app/sections/Gallery";
import Contact from "../app/sections/Contact";
import Footer from "../app/sections/Footer";
import "./globals.css";

const Home = () => (
  <LanguageProvider>
    <Head>
      <link rel="icon" href="/favicon.ico" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Montserrat:wght@600;700;800&display=swap"
        rel="stylesheet"
      />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
    </Head>
    <SeoHead />
    <Navbar />
    <main>
      <Hero />
      <Services />
      <About />
      <Gallery />
      <Contact />
    </main>
    <Footer />
  </LanguageProvider>
);

export default Home;
