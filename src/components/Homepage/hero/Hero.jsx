"use client";



import { useEffect, useRef, useState } from "react";

import Image from "next/image";

import "./Hero.css";



function Counter({ end, suffix = "" }) {

  const [count, setCount] = useState(0);

  const [start, setStart] = useState(false);

  const ref = useRef(null);



  useEffect(() => {

    const node = ref.current;

    if (!node) return;



    const observer = new IntersectionObserver(

      ([entry]) => {

        if (entry.isIntersecting) {

          setStart(true);

          observer.disconnect();

        }

      },

      {

        threshold: 0.3,

      }

    );



    observer.observe(node);



    return () => observer.disconnect();

  }, []);



  useEffect(() => {

    if (!start) return;



    let frame;

    let startTime = null;

    const duration = 1500;



    const animate = (time) => {

      if (!startTime) startTime = time;



      const progress = Math.min((time - startTime) / duration, 1);



      setCount(Math.floor(progress * end));



      if (progress < 1) {

        frame = requestAnimationFrame(animate);

      } else {

        setCount(end);

      }

    };



    frame = requestAnimationFrame(animate);



    return () => cancelAnimationFrame(frame);

  }, [start, end]);



  return (

    <span ref={ref} className="stat-number">

      {count}

      {suffix}

    </span>

  );

}



export default function Hero() {

  const openPartnerPage = () => {

    window.open(

      "https://www.senzmate.com/device-pulse/partnership/",

      "_blank",

      "noopener,noreferrer"

    );

  };



  return (

    <section className="hero" aria-label="Hero Section">

      <div className="hero-left">

        <div className="brand-row">

          <h2 className="brand-title">DevicePulse.AI</h2>



          <a

            href="https://marketplace.microsoft.com/en-us/product/SaaS/senzmate.00-111-1910"

            target="_blank"

            rel="noopener noreferrer"

            aria-label="View DevicePulse AI on Microsoft Azure Marketplace"

          >

            <Image

              src="/images/Home/microsoft_logo.svg"

              alt="Microsoft Azure Marketplace"

              width={160}

              height={60}

            />

          </a>

        </div>



        <h1 className="hero-headline">

          When was the last time you knew instantly a

          <br className="desktop-only" />

          device had failed?

        </h1>



        <p className="hero-description">

          Your team shouldn't have to guess which devices are online,

          offline, or about to fail. Get real-time visibility into every

          connected device from{" "}

          <strong className="highlight-text">

            one dashboard.

          </strong>

        </p>



        <div className="hero-buttons">

         <button

          type="button"

          className="primary-btn"

          aria-label="See how DevicePulse AI works"

          onClick={() => {

            document.getElementById("HowItWork")?.scrollIntoView({

              behavior: "smooth",

            });

          }}

        >

          See How It Works

        </button>



          <button

            type="button"

            className="secondary-btn"

            aria-label="Become a DevicePulse AI Partner"

            onClick={openPartnerPage}

          >

            Become a Partner

          </button>

        </div>



        <div className="stats">

          <div className="stat-item">

            <Counter end={500} suffix="+" />

            <span className="stat-label">

              Devices Deployed

            </span>

          </div>



          <div

            className="divider"

            role="separator"

            aria-hidden="true"

          />



          <div className="stat-item">

            <Counter end={10} suffix="+" />

            <span className="stat-label">

              Countries Reached

            </span>

          </div>

        </div>

      </div>



      <div className="hero-video">

        <iframe

          src="https://www.youtube.com/embed/ljcMSKMA8bQ?autoplay=1&mute=1&loop=1&playlist=ljcMSKMA8bQ&controls=0&modestbranding=1&rel=0"

          title="DevicePulse AI Introduction Video"

          loading="eager"

          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"

          allowFullScreen

          referrerPolicy="strict-origin-when-cross-origin"

        />

      </div>

    </section>

  );

}