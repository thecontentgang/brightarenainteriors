"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import JsonLd from "./JsonLd";

const Breadcrumb = () => {
  // The 404 page is prerendered once at Next.js's internal "/_not-found" path. Show it as "/404", which is
  // what the Vite build prerendered for its 404.html, so the server HTML and BreadcrumbList match.
  const rawPathname = usePathname();
  const pathname = /^\/_not-found\/?$/.test(rawPathname) ? "/404" : rawPathname;
  const [isTop, setIsTop] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsTop(window.scrollY < 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const pathnames = pathname.split("/").filter((x) => x);

  // Hide on homepage
  if (pathnames.length === 0) {
    return null; 
  }

  // Build JSON-LD Schema for Breadcrumbs
  const itemListElement = [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.brightarenainteriors.com/"
    }
  ];

  pathnames.forEach((value, index) => {
    const to = `/${pathnames.slice(0, index + 1).join("/")}`;
    const label = value.replace(/-/g, " ");
    itemListElement.push({
      "@type": "ListItem",
      "position": index + 2,
      "name": label.charAt(0).toUpperCase() + label.slice(1),
      "item": `https://www.brightarenainteriors.com${to}/`
    });
  });

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": itemListElement
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      
      <motion.nav
        initial={{ opacity: 1, y: 0 }}
        animate={{ 
          opacity: isTop ? 1 : 0, 
          y: isTop ? 0 : -10 
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        aria-label="Breadcrumb"
        // From lg it hangs off the navbar's bottom edge (Navbar.tsx: 24px top + 52px height), above the navbar's z-50
        // so its links stay clickable. The service, local area and top designer pages do not show it, but keep its data for search engines.
        className={`fixed top-24 md:top-28 right-4 md:right-12 lg:top-[76px] lg:right-14 z-40 lg:z-[51] pointer-events-none max-w-[calc(100vw-2rem)] md:max-w-none ${/^(services$|interior-designer-|top-interior-designer-)/.test(pathnames[0]) ? "hidden" : ""}`}
      >
        <ol 
          className={`flex flex-nowrap md:flex-wrap items-center gap-2 px-3 py-1.5 md:px-5 md:py-2.5 bg-white/80 backdrop-blur-md border border-[#4a1c13]/10 shadow-sm rounded-full text-[9px] md:text-[11px] uppercase tracking-[0.15em] md:tracking-[0.25em] lg:px-4 lg:pt-1 lg:pb-2 lg:text-[10px] lg:tracking-[0.12em] lg:rounded-xl lg:rounded-tr-none lg:[body:has([data-nav-open=true])_&]:rounded-tl-none lg:border-0 lg:bg-white lg:shadow-md font-bold text-[#8A7570] ${
            isTop ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <motion.li whileHover={{ x: -2 }} className="hidden md:block">
            <Link href="/" className="hover:text-[#ff7043] transition-colors">
              Home
            </Link>
          </motion.li>

          {pathnames.map((value, index) => {
            const last = index === pathnames.length - 1;
            const to = `/${pathnames.slice(0, index + 1).join("/")}`;
            const label = value.replace(/-/g, " ");

            return (
              <React.Fragment key={to}>
                <li aria-hidden="true" className="hidden md:block opacity-40">/</li>
                <motion.li
                  whileHover={!last ? { x: 2 } : {}}
                  className={
                    last
                      ? "text-[#4a1c13] cursor-default min-w-0 truncate"
                      : "hidden md:block hover:text-[#ff7043] transition-colors"
                  }
                >
                  {last ? (
                    <span aria-current="page" className="capitalize">{label}</span>
                  ) : (
                    <Link href={`${to}/`} className="capitalize">
                      {label}
                    </Link>
                  )}
                </motion.li>
              </React.Fragment>
            );
          })}
        </ol>
      </motion.nav>
    </>
  );
};

export default Breadcrumb;