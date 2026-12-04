"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Header from "../header/header";
import { usePathname } from "next/navigation";
import Footer from "../footer/footer";
import axios from "axios";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [isScroll, setIsScroll] = useState(false);
  const [courses, setCourses] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const pathName = usePathname();

  const values = { isScroll, setIsScroll, courses, testimonials };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathName]);

  useEffect(() => {
    async function fetchCourse() {
      try {
        const response = await axios.get("/api/v1/courses");
        setCourses(response.data);
      } catch (error) {
        console.error("Unable to load courses", error);
      }
    }
    async function fetchTestimonials() {
      try {
        const response = await axios.get("/api/v1/testimonials");
        setTestimonials(response.data);
      } catch (error) {
        console.error("Unable to load testimonials", error);
      }
    }
    fetchCourse();
    fetchTestimonials();
  }, []);

  const standalonePage = pathName.includes("/login-register") || pathName.includes("/quiz-test/questions");

  return (
    <AppContext.Provider value={values}>
      <div className="min-h-screen w-full">
        {!standalonePage && <Header />}
        <main className="w-full">{children}</main>
        {!standalonePage && <Footer />}
      </div>
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
