import React from "react";

function Nav() {
  return (
    <header className="bg-blue-600 text-white p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center font-bold">HF</div>
        <h1 className="text-lg font-semibold">Hope Foundation Trust</h1>
      </div>
      <nav className="hidden md:flex gap-6 text-sm">
        <a href="#home" className="hover:underline">Home</a>
        <a href="#about" className="hover:underline">About</a>
        <a href="#projects" className="hover:underline">Projects</a>
        <a href="#donate" className="hover:underline">Donate</a>
        <a href="#contact" className="hover:underline">Contact</a>
      </nav>
      <button className="md:hidden text-2xl" aria-label="menu">☰</button>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative bg-cover bg-center text-white py-20" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1509099836639-18ba1795216d1?auto=format&fit=crop&w=1400&q=60')" }}>
      <div className="bg-black/55 px-6 py-12 max-w-3xl mx-auto text-center rounded-lg">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Empowering Communities, Changing Lives</h2>
        <p className="mb-6 text-sm md:text-base">Join hands to support education, health, and livelihood initiatives in underprivileged areas.</p>
        <a href="#donate" className="inline-block bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold">Donate Now</a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="p-6 md:p-12 bg-gray-100">
      <h3 className="text-2xl font-bold mb-4 text-center">About Us</h3>
      <p className="max-w-3xl mx-auto text-center text-sm md:text-base">
        Hope Foundation Trust works to uplift underprivileged communities by providing education, healthcare camps, women empowerment programs, and sustainable livelihood training.
      </p>
    </section>
  );
}

function Projects() {
  const projects = [
    { title: "Education Drive", desc: "School supplies & tuition support for children." },
    { title: "Women Empowerment", desc: "Skill training and microloan support." },
    { title: "Clean Water Initiative", desc: "Wells and water-purification systems." }
  ];
  return (
    <section id="projects" className="p-6 md:p-12">
      <h3 className="text-2xl font-bold mb-6 text-center">Our Projects</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <div key={i} className="bg-white shadow rounded-lg overflow-hidden">
            <img src={`https://picsum.photos/seed/ngo${i}/600/400`} alt={p.title} className="w-full h-40 object-cover" />
            <div className="p-4">
              <h4 className="font-semibold mb-2">{p.title}</h4>
              <p className="text-sm">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Donate() {
  return (
    <section id="donate" className="p-6 md:p-12 bg-blue-50 text-center">
      <h3 className="text-2xl font-bold mb-4">Support Our Mission</h3>
      <p className="mb-4 max-w-2xl mx-auto">Your contribution helps us reach more people. You can add UPI details, PayPal link or integrate a payment gateway here.</p>
      <div className="flex flex-col md:flex-row gap-4 justify-center">
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">Donate via UPI</button>
        <button className="bg-gray-800 text-white px-6 py-3 rounded-lg">Donate via PayPal</button>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="p-6 md:p-12 bg-gray-100">
      <h3 className="text-2xl font-bold mb-4 text-center">Contact</h3>
      <div className="max-w-2xl mx-auto text-center space-y-2">
        <p>Email: contact@hopefoundation.org</p>
        <p>Phone: +91 98765 43210</p>
        <p className="text-sm text-gray-600">To add a contact form that sends email, I can provide EmailJS code next.</p>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="font-sans text-gray-900 min-h-screen">
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Donate />
        <Contact />
      </main>
      <footer className="bg-blue-700 text-white text-center py-4">
        © {new Date().getFullYear()} Hope Foundation Trust. All Rights Reserved.
      </footer>
    </div>
  );
}
