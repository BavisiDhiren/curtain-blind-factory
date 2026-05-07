"use client";
import { useState, FormEvent } from "react";
import Link from "next/link";

const projectTypes = [
  "Hotel / Resort",
  "Office / Commercial",
  "Hospital / Clinic",
  "Condominium / Property Development",
  "Restaurant / F&B",
  "School / Education",
  "Residential (Home)",
  "Other",
];

const productInterests = [
  "Blackout Curtains",
  "Sheer Curtains",
  "Dimout Curtains",
  "Roller Blinds",
  "Venetian Blinds",
  "Zebra Blinds",
  "Motorized Solutions",
  "Not sure — need advice",
];

export default function QuotePage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    projectType: "",
    products: [] as string[],
    quantity: "",
    timeline: "",
    budget: "",
    name: "",
    email: "",
    phone: "",
    company: "",
    location: "",
    details: "",
  });

  const toggleProduct = (p: string) => {
    setForm((f) => ({
      ...f,
      products: f.products.includes(p) ? f.products.filter((x) => x !== p) : [...f.products, p],
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Quote request:", form);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <svg className="w-20 h-20 text-green-500 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Quote Request Received!</h1>
        <p className="text-lg text-gray-600 mb-8">
          Thank you, {form.name}. Our team will review your requirements and get back to you within 24 hours with a detailed quote.
        </p>
        <p className="text-gray-500 mb-8">
          For faster response, WhatsApp us at{" "}
          <a href="https://wa.me/60123456789" className="text-[#1B5E7B] font-medium hover:underline" target="_blank" rel="noopener noreferrer">
            +60 12-345 6789
          </a>
        </p>
        <Link href="/" className="bg-[#1B5E7B] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#0F3A4D] transition-colors">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <>
      <section className="bg-gradient-to-r from-[#0F3A4D] to-[#1B5E7B] text-white py-12">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="text-3xl lg:text-4xl font-bold mb-4">Get a Free Quote</h1>
          <p className="text-lg text-blue-100">
            Tell us about your project and we&apos;ll provide a detailed quote within 24 hours. Free measurement included.
          </p>
        </div>
      </section>

      {/* Progress */}
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center justify-center gap-4 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${step >= s ? "bg-[#1B5E7B] text-white" : "bg-gray-200 text-gray-500"}`}>
                {s}
              </div>
              <span className={`text-sm hidden sm:inline ${step >= s ? "text-[#1B5E7B] font-medium" : "text-gray-400"}`}>
                {s === 1 ? "Project" : s === 2 ? "Products" : "Contact"}
              </span>
              {s < 3 && <div className={`w-12 h-0.5 ${step > s ? "bg-[#1B5E7B]" : "bg-gray-200"}`} />}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          {/* Step 1: Project Type */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900">What type of project is this?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {projectTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setForm({ ...form, projectType: type })}
                    className={`p-4 rounded-xl border-2 text-left font-medium transition-all ${form.projectType === type ? "border-[#1B5E7B] bg-[#E8F4F8] text-[#1B5E7B]" : "border-gray-200 hover:border-gray-300"}`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Estimated quantity (rooms/windows)</label>
                <input
                  type="text"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1B5E7B] focus:border-transparent outline-none"
                  placeholder="e.g., 50 rooms, 120 windows"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Timeline</label>
                  <select
                    value={form.timeline}
                    onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1B5E7B] focus:border-transparent outline-none bg-white"
                  >
                    <option value="">Select...</option>
                    <option value="urgent">Urgent (within 2 weeks)</option>
                    <option value="1month">Within 1 month</option>
                    <option value="3months">Within 3 months</option>
                    <option value="planning">Just planning</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Budget range</label>
                  <select
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1B5E7B] focus:border-transparent outline-none bg-white"
                  >
                    <option value="">Select...</option>
                    <option value="under5k">Under RM 5,000</option>
                    <option value="5k-20k">RM 5,000 – 20,000</option>
                    <option value="20k-100k">RM 20,000 – 100,000</option>
                    <option value="over100k">Over RM 100,000</option>
                    <option value="unsure">Not sure yet</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                disabled={!form.projectType}
                className="w-full bg-[#1B5E7B] text-white py-3.5 rounded-lg font-semibold hover:bg-[#0F3A4D] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Next: Select Products
              </button>
            </div>
          )}

          {/* Step 2: Products */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900">What products are you interested in?</h2>
              <p className="text-gray-500">Select all that apply</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {productInterests.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => toggleProduct(p)}
                    className={`p-4 rounded-xl border-2 text-left font-medium transition-all ${form.products.includes(p) ? "border-[#1B5E7B] bg-[#E8F4F8] text-[#1B5E7B]" : "border-gray-200 hover:border-gray-300"}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(1)} className="flex-1 border-2 border-gray-300 py-3.5 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                  Back
                </button>
                <button type="button" onClick={() => setStep(3)} className="flex-1 bg-[#1B5E7B] text-white py-3.5 rounded-lg font-semibold hover:bg-[#0F3A4D] transition-colors">
                  Next: Your Details
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Contact */}
          {step === 3 && (
            <div className="space-y-5">
              <h2 className="text-xl font-bold text-gray-900">Your Contact Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                  <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1B5E7B] focus:border-transparent outline-none" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company / Hotel Name</label>
                  <input type="text" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1B5E7B] focus:border-transparent outline-none" placeholder="Optional" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone / WhatsApp *</label>
                  <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1B5E7B] focus:border-transparent outline-none" placeholder="+60 12-345 6789" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                  <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1B5E7B] focus:border-transparent outline-none" placeholder="you@company.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Project Location *</label>
                <input type="text" required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1B5E7B] focus:border-transparent outline-none" placeholder="e.g., Kuala Lumpur, Penang, Johor Bahru" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Additional Details or SKU Codes</label>
                <textarea rows={4} value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1B5E7B] focus:border-transparent outline-none resize-y"
                  placeholder="Any specific requirements, SKU codes, fabric preferences, or other details..." />
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(2)} className="flex-1 border-2 border-gray-300 py-3.5 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                  Back
                </button>
                <button type="submit" className="flex-1 bg-[#C8A951] text-[#0F3A4D] py-3.5 rounded-lg font-bold hover:bg-[#D4B96A] transition-colors text-lg">
                  Submit Quote Request
                </button>
              </div>
              <p className="text-xs text-gray-500 text-center">
                Or skip the form and{" "}
                <a href="https://wa.me/60123456789?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20curtains%20and%20blinds" className="text-[#1B5E7B] underline" target="_blank" rel="noopener noreferrer">
                  WhatsApp us directly
                </a>
              </p>
            </div>
          )}
        </form>
      </div>
    </>
  );
}
