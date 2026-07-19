import toast from "react-hot-toast";
import { useState } from "react";
import React from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  projectDetails: "",
});

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost:5141/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();

    if (response.ok) {
      toast.success("Project submitted successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        budget: "",
        projectDetails: "",
      });
    } else {
      toast.error(result.message);
    }
  } catch (err) {
    console.log(err);
   toast.error("Unable to connect to server.");
  }
};
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0B0B0F] py-32"
    >
      {/* Background Glow */}

      <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[180px]" />

      <div className="relative mx-auto grid max-w-7xl gap-20 px-6 lg:grid-cols-2">

        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
        >

          <span className="text-cyan-400 uppercase tracking-[.4em] text-sm">
            Contact Us
          </span>

          <h2 className="mt-6 text-5xl lg:text-7xl font-black text-white leading-tight">
            Let's Build
            <span className="block bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Something Extraordinary.
            </span>
          </h2>

          <p className="mt-8 max-w-lg text-lg leading-8 text-gray-400">
            Whether you're building a startup, enterprise software,
            AI platform or mobile application, Nexacy is ready to
            engineer your next success story.
          </p>

          <div className="mt-16 space-y-8">

            <div>
              <p className="text-sm uppercase tracking-[.3em] text-cyan-400">
                Email
              </p>

              <h3 className="mt-2 text-2xl font-semibold text-white">
                hello@nexacy.com
              </h3>
            </div>

            <div>
              <p className="text-sm uppercase tracking-[.3em] text-cyan-400">
                Location
              </p>

              <h3 className="mt-2 text-2xl font-semibold text-white">
                Karachi, Pakistan
              </h3>
            </div>

            <div>
              <p className="text-sm uppercase tracking-[.3em] text-cyan-400">
                Availability
              </p>

              <h3 className="mt-2 text-2xl font-semibold text-white">
                Accepting New Projects
              </h3>
            </div>

          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="rounded-[40px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
        >

          <h3 className="text-3xl font-bold text-white">
            Start Your Project
          </h3>

          <p className="mt-4 text-gray-400">
            Fill out the form and we'll get back to you shortly.
          </p>

<form onSubmit={handleSubmit} className="mt-10 space-y-6">
            {/* Name */}

<div>
  <label className="mb-2 block text-sm text-gray-300">
    Full Name
  </label>

  <input
  type="text"
  name="name"
  value={formData.name}
  onChange={handleChange}
  placeholder="John Doe"
    className="w-full rounded-2xl border border-white/10 bg-[#111] px-5 py-4 text-white outline-none transition focus:border-cyan-400"
  />
</div>

{/* Email */}

<div>
  <label className="mb-2 block text-sm text-gray-300">
    Email Address
  </label>

  <input
    type="email"
    name="email"
    value={formData.email}
    onChange={handleChange}
    placeholder="john@example.com"
    className="w-full rounded-2xl border border-white/10 bg-[#111] px-5 py-4 text-white outline-none transition focus:border-cyan-400"
  />
</div>

{/* Phone */}

<div>
  <label className="mb-2 block text-sm text-gray-300">
    Phone Number
  </label>

  <input
  type="text"
  name="phone"
  value={formData.phone}
  onChange={handleChange}
  placeholder="+92 300 1234567"
    className="w-full rounded-2xl border border-white/10 bg-[#111] px-5 py-4 text-white outline-none transition focus:border-cyan-400"
  />
</div>

{/* Company */}

<div>
  <label className="mb-2 block text-sm text-gray-300">
    Company
  </label>

  <input
  type="text"
  name="company"
  value={formData.company}
  onChange={handleChange}
  placeholder="Your Company"    placeholder="Your Company"
    className="w-full rounded-2xl border border-white/10 bg-[#111] px-5 py-4 text-white outline-none transition focus:border-cyan-400"
  />
</div>

{/* Service */}

<div>
  <label className="mb-2 block text-sm text-gray-300">
    Required Service
  </label>

<select
  name="service"
  value={formData.service}
  onChange={handleChange}
    className="w-full rounded-2xl border border-white/10 bg-[#111] px-5 py-4 text-white outline-none transition focus:border-cyan-400"
  >
    <option>Custom Software Development</option>
    <option>Web Development</option>
    <option>Mobile App Development</option>
    <option>AI & Machine Learning</option>
    <option>Cloud Solutions</option>
    <option>UI / UX Design</option>
    <option>ERP & CRM</option>
    <option>DevOps & Automation</option>
    <option>Cybersecurity</option>
    <option>IT Consulting</option>
  </select>
</div>

{/* Budget */}

<div>
  <label className="mb-2 block text-sm text-gray-300">
    Estimated Budget
  </label>

  <select
  name="budget"
  value={formData.budget}
  onChange={handleChange}
    className="w-full rounded-2xl border border-white/10 bg-[#111] px-5 py-4 text-white outline-none transition focus:border-cyan-400"
  >
    <option>$500 - $2,000</option>
    <option>$2,000 - $5,000</option>
    <option>$5,000 - $10,000</option>
    <option>$10,000+</option>
  </select>
</div>

{/* Message */}

<div>
  <label className="mb-2 block text-sm text-gray-300">
    Project Details
  </label>

  <textarea
  name="projectDetails"
  value={formData.projectDetails}
  onChange={handleChange}
    rows={6}
    placeholder="Tell us about your project..."
    className="w-full rounded-2xl border border-white/10 bg-[#111] px-5 py-4 text-white outline-none transition focus:border-cyan-400 resize-none"
  />
</div>

{/* Button */}

<button
  type="submit"
  className="w-full rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#06B6D4] py-5 text-lg font-semibold text-white shadow-[0_0_40px_rgba(37,99,235,.35)] transition duration-300 hover:scale-[1.02]"
>
  Start Your Project →
</button>

</form>

</motion.div>

</div>

</section>
);
}