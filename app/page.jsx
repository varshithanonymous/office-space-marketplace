"use client";
import Navbar from "@/components/Navbar";
import { useEffect, useState } from "react";

export default function Home() {
  const [stats, setStats] = useState({ officesSold: 0, happyClients: 0 });

  useEffect(() => {
    let interval = setInterval(() => {
      setStats((prev) => ({
        officesSold: prev.officesSold < 500 ? prev.officesSold + 1 : 500,
        happyClients: prev.happyClients < 300 ? prev.happyClients + 1 : 300
      }));
    }, 10);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="hero bg-gradient-to-r from-blue-500 to-yellow-400 text-white text-center py-20">
          <h1 className="text-gradient">Find Your Perfect Office Space</h1>
          <p>Secure, scalable, and optimized office space solutions tailored to your needs.</p>
        </section>

        {/* Features Section */}
        <section className="features py-16 text-center">
          <h2>Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>Feature 1</div>
            <div>Feature 2</div>
            <div>Feature 3</div>
          </div>
        </section>

        {/* About Section */}
        <section className="about bg-gray-200 py-16">
          <div className="container mx-auto text-center">
            <h2>About Us</h2>
            <p>We specialize in connecting businesses with office spaces.</p>
          </div>
        </section>

        {/* Services Section */}
        <section className="services py-16 text-center">
          <h2>Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>Service 1</div>
            <div>Service 2</div>
            <div>Service 3</div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="testimonials bg-gray-100 py-16">
          <h2>What Our Clients Say</h2>
          <div className="carousel">
            <p>"Great service! Found my dream office space in days."</p>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="pricing py-16 text-center">
          <h2>Pricing Plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>Basic</div>
            <div>Pro</div>
            <div>Enterprise</div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="faq bg-gray-200 py-16">
          <h2>Frequently Asked Questions</h2>
          <div className="accordion">
            <div>Q: How do I get started?</div>
            <div>A: Contact us for a consultation!</div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="contact py-16 text-center">
          <h2>Contact Us</h2>
          <form className="flex flex-col space-y-4">
            <input type="text" placeholder="Name" />
            <input type="email" placeholder="Email" />
            <textarea placeholder="Message"></textarea>
            <button type="submit">Send</button>
          </form>
        </section>
      </main>
    </>
  );
}