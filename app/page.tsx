"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, FileText, Zap, CheckCircle, Play } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer transition-transform duration-300 hover:scale-105">
            <div className="w-8 h-8 rounded-lg bg-white border border-black flex items-center justify-center shadow-lg">
              <FileText className="w-5 h-5 text-black" />
            </div>
            <span className="text-xl font-bold text-black">ResumeAI</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/waitlist">
              <Button variant="default">Get Started Free</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex items-center py-20 md:py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-slide-up">
              <div className="inline-block">
                <span className="badge-accent">
                  <Play className="w-3 h-3" />
                  Now with Auto-Apply
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight text-balance text-black">
                Land Your Dream Job
                <span className="block text-black">Faster</span>
              </h1>
              <p className="text-lg md:text-xl text-foreground leading-relaxed max-w-xl">
                Create stunning AI-powered resumes and apply to hundreds of jobs automatically. Built for freshers and
                early-career professionals in India.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/waitlist">
                  <Button variant="default" className="w-full sm:w-auto">
                    Get Started Free
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Button variant="default" className="w-full sm:w-auto">See How It Works</Button>
              </div>
              <div className="flex gap-4 text-sm text-foreground flex-wrap">
                <span className="flex items-center gap-1">
                  <span className="font-bold">✓</span> Free 3-day trial
                </span>
                <span className="flex items-center gap-1">
                  <span className="font-bold">✓</span> No credit card
                </span>
                <span className="flex items-center gap-1">
                  <span className="font-bold">✓</span> Instant access
                </span>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="hidden md:block animate-fade-in">
              <div className="relative">
                <div className="relative space-y-6">
                  {/* How It Works Title */}
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-black">How It Works</h3>
                    <p className="text-sm text-foreground">Three simple steps to landing your next opportunity</p>
                  </div>

                  {[
                    {
                      step: "1",
                      title: "Create Your Resume",
                      description:
                        "Build from scratch or upload your existing resume. Our AI helps optimize every section.",
                    },
                    {
                      step: "2",
                      title: "Customize for Jobs",
                      description: "Add job descriptions you want to apply for. AI automatically tailors your resume.",
                    },
                    {
                      step: "3",
                      title: "Auto-Apply or Manual",
                      description:
                        "Choose manual applications or let automation handle hundreds of applications daily.",
                    },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4 group">
                      <div
                        className={`w-10 h-10 rounded-full bg-white text-black flex items-center justify-center text-sm font-bold shadow-lg flex-shrink-0 group-hover:scale-110 transition-all duration-300 border border-black`}
                      >
                        {item.step}
                      </div>
                      <div className="flex-1 pb-2">
                        <h4 className="font-semibold text-sm mb-1 text-black">{item.title}</h4>
                        <p className="text-xs text-foreground leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-32 bg-white border-y border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-black">Why Choose ResumeAI?</h2>
            <p className="text-lg text-foreground max-w-2xl mx-auto">Save time and land more interviews</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: FileText,
                title: "AI-Powered Resumes",
                description: "Generate stunning resumes with AI suggestions tailored to specific job descriptions",
              },
              {
                icon: Zap,
                title: "Auto-Apply Automation",
                description: "Apply to hundreds of jobs instantly with customized answers automatically",
              },
              {
                icon: CheckCircle,
                title: "Instant Tailoring",
                description: "AI rewrites your resume for each job to maximize your interview chances",
              },
            ].map((benefit, i) => {
              const Icon = benefit.icon
              return (
                <div
                  key={i}
                  className={`group p-8 rounded-xl border-2 bg-white hover:shadow-xl hover:-translate-y-1 animate-fade-in transition-all duration-300 border-black hover:border-black`}
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div
                    className={`w-12 h-12 rounded-lg bg-white border border-black flex items-center justify-center mb-4 group-hover:bg-black group-hover:text-white transition-all duration-300`}
                  >
                    <Icon className={`w-6 h-6 text-black group-hover:text-white`} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-black">{benefit.title}</h3>
                  <p className="text-foreground leading-relaxed">{benefit.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-20 md:py-32 bg-white border-y border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-12 text-center text-black">Perfect For</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { text: "Freshers (0-2 yrs)" },
              { text: "Final-Year Students" },
              { text: "Internship Seekers" },
              { text: "Bulk Applicants" },
            ].map((audience, i) => (
              <div
                key={i}
                className={`p-6 rounded-xl bg-white border-2 border-black text-center font-semibold hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in text-black hover:bg-black hover:text-white`}
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {audience.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Comparison */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-black">Free vs Premium</h2>
            <p className="text-lg text-foreground">Choose the plan that fits your needs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                name: "Free (3-Day Trial)",
                description: "Perfect to get started",
                features: [
                  "Unlimited resume building",
                  "AI suggestions",
                  "Manual job applications",
                  "Basic PDF export",
                ],
                featured: false,
              },
              {
                name: "Premium",
                description: "For serious job seekers",
                features: ["Everything in Free", "Unlimited auto-apply", "Resume versioning", "Priority support"],
                featured: true,
              },
            ].map((plan, i) => (
              <div
                key={i}
                className={`relative p-8 rounded-xl border-2 transition-all duration-300 animate-fade-in ${
                  plan.featured
                    ? `border-black bg-black text-white hover:shadow-2xl scale-100 md:scale-105 origin-center`
                    : `border-black bg-white hover:shadow-lg`
                }`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {plan.featured && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span
                      className={`inline-block px-3 py-1 rounded-full bg-white text-black border border-black text-xs font-semibold`}
                    >
                      Most Popular
                    </span>
                  </div>
                )}

                <h3 className={`text-2xl font-bold mb-2 ${plan.featured ? "text-white" : "text-black"}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-6 ${plan.featured ? "text-gray-300" : "text-foreground"}`}>
                  {plan.description}
                </p>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3">
                      <CheckCircle className={`w-5 h-5 flex-shrink-0 ${plan.featured ? "text-white" : "text-black"}`} />
                      <span className={`text-sm md:text-base ${plan.featured ? "text-white" : "text-black"}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link href="/waitlist" className="block">
                  <Button
                    variant={plan.featured ? "outline" : "default"}
                    className={`w-full transition-all duration-200 ${
                      plan.featured ? "border-white text-black" : ""
                    }`}
                  >
                    {plan.featured ? "Get Premium" : "Start Free Trial"}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 md:py-32 bg-white border-y border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 animate-fade-in text-black">Trusted by Job Seekers</h2>
          <p className="text-lg text-foreground mb-12 animate-fade-in">
            Join hundreds of freshers successfully landing their dream jobs
          </p>

          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            {[
              { stat: "100+", label: "Users" },
              { stat: "500+", label: "Resumes" },
              { stat: "1000+", label: "Applications" },
            ].map((item, i) => (
              <div
                key={i}
                className="text-center animate-fade-in hover:scale-110 transition-transform duration-300"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <p className={`text-3xl md:text-4xl font-bold text-black`}>{item.stat}</p>
                <p className="text-sm md:text-base text-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 md:py-32 relative overflow-hidden bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance text-black">Ready to Land Your Dream Job?</h2>
          <p className="text-lg md:text-xl text-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Start your free 3-day trial today. No credit card required. Cancel anytime.
          </p>
          <Link href="/waitlist">
            <Button variant="default">
              Get Started Free
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h3 className="font-semibold mb-4 text-black">Product</h3>
              <ul className="space-y-2 text-sm text-foreground">
                <li>
                  <a href="#" className="hover:text-black transition-colors duration-200">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black transition-colors duration-200">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black transition-colors duration-200">
                    Security
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-black">Company</h3>
              <ul className="space-y-2 text-sm text-foreground">
                <li>
                  <a href="#" className="hover:text-black transition-colors duration-200">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black transition-colors duration-200">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black transition-colors duration-200">
                    Status
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-black">Legal</h3>
              <ul className="space-y-2 text-sm text-foreground">
                <li>
                  <a href="#" className="hover:text-black transition-colors duration-200">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black transition-colors duration-200">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-black">Support</h3>
              <ul className="space-y-2 text-sm text-foreground">
                <li>
                  <a href="mailto:support@resumeai.com" className="hover:text-black transition-colors duration-200">
                    Email Support
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black transition-colors duration-200">
                    Documentation
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-black pt-8 text-center text-sm text-foreground">
            <p>&copy; 2025 ResumeAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
