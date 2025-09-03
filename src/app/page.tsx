"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Star, Users, Zap } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-yellow-50 text-yellow-950">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-yellow-100/80 backdrop-blur-sm border-b border-yellow-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-yellow-700">
              YellowKit
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="#features" className="text-sm font-medium hover:text-yellow-600 transition-colors">
                Features
              </Link>
              <Link href="#testimonials" className="text-sm font-medium hover:text-yellow-600 transition-colors">
                Testimonials
              </Link>
              <Link href="#pricing" className="text-sm font-medium hover:text-yellow-600 transition-colors">
                Pricing
              </Link>
            </nav>
            <Button className="bg-yellow-500 text-yellow-950 hover:bg-yellow-600">
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-yellow-800">
            Build Faster with
            <br />
            <span className="text-yellow-500">YellowKit</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-yellow-700">
            The all-in-one toolkit that supercharges your workflow and brings sunshine to your development process.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-yellow-500 text-yellow-950 hover:bg-yellow-600">
              Start Free Trial
            </Button>
            <Button size="lg" variant="outline" className="border-yellow-500 text-yellow-600 hover:bg-yellow-100">
              View Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 sm:py-24 bg-yellow-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-yellow-800">Everything You Need to Shine</h2>
            <p className="mt-4 text-yellow-700">Powerful features wrapped in a warm, yellow glow.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Lightning Fast", desc: "Optimized for speed and performance." },
              { icon: Users, title: "Team Friendly", desc: "Built for seamless collaboration." },
              { icon: Star, title: "Top Rated", desc: "Trusted by thousands of developers." },
            ].map((f) => (
              <Card key={f.title} className="bg-white border-yellow-200 shadow-yellow-200/20">
                <CardHeader>
                  <f.icon className="h-8 w-8 text-yellow-500" />
                  <CardTitle className="text-yellow-800">{f.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-yellow-700">{f.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-yellow-800">Loved by Builders</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { name: "Alex Chen", role: "Lead Engineer", quote: "YellowKit cut our build times in half. The UI feels like sunshine!" },
              { name: "Maria Lopez", role: "Product Designer", quote: "Finally, a tool that’s both powerful and beautiful. My team adores it." },
            ].map((t) => (
              <Card key={t.name} className="bg-white border-yellow-200 shadow-yellow-200/20">
                <CardContent className="pt-6">
                  <p className="italic text-yellow-800">“{t.quote}”</p>
                  <p className="mt-4 font-semibold text-yellow-700">{t.name}</p>
                  <p className="text-sm text-yellow-600">{t.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 sm:py-24 bg-yellow-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-yellow-800">Simple, Sunny Pricing</h2>
            <p className="mt-4 text-yellow-700">No hidden fees—just pure value.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { plan: "Starter", price: "$0", desc: "Perfect for side projects.", features: ["1 project", "Basic support", "Community access"] },
              { plan: "Pro", price: "$12", desc: "For growing teams.", features: ["Unlimited projects", "Priority support", "Advanced analytics"], popular: true },
              { plan: "Enterprise", price: "$49", desc: "Scale without limits.", features: ["SSO & SAML", "Dedicated success manager", "Custom contracts"] },
            ].map((p) => (
              <Card key={p.plan} className={`relative bg-white border-yellow-200 shadow-yellow-200/20 ${p.popular ? "ring-2 ring-yellow-500" : ""}`}>
                {p.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-yellow-950 text-xs font-semibold px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-yellow-800">{p.plan}</CardTitle>
                  <CardDescription className="text-yellow-700">{p.desc}</CardDescription>
                  <p className="text-3xl font-bold text-yellow-600">
                    {p.price}
                    <span className="text-sm font-normal text-yellow-700">/mo</span>
                  </p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-yellow-800">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-yellow-500" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button className="mt-6 w-full bg-yellow-500 text-yellow-950 hover:bg-yellow-600">
                    Choose {p.plan}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-yellow-200 border-t border-yellow-300">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-yellow-800">
          © {new Date().getFullYear()} YellowKit. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
