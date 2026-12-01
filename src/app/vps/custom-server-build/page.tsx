"use client";

import { Settings, Cpu, Zap, HardDrive, Network, Shield, CheckCircle2, Mail, Server, Monitor, Layers, ClipboardList, ArrowRight, MessageSquare, FileText, Rocket } from 'lucide-react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function CustomServerBuild() {
  const requirementItems = [
    {
      icon: Cpu,
      title: 'CPU',
      hint: 'How many cores? High clock speed or high core count? Intel Xeon / AMD EPYC preference?',
      example: 'e.g. 16 dedicated cores, AMD EPYC preferred',
    },
    {
      icon: Zap,
      title: 'RAM',
      hint: 'Memory capacity and type — ECC recommended for production workloads.',
      example: 'e.g. 64 GB ECC, expandable to 128 GB',
    },
    {
      icon: HardDrive,
      title: 'Storage',
      hint: 'NVMe / SSD / HDD, capacity, and RAID preference for redundancy.',
      example: 'e.g. 2 × 2 TB NVMe in RAID 1',
    },
    {
      icon: Network,
      title: 'Bandwidth & Network',
      hint: 'Monthly transfer needs, port speed, datacenter region, DDoS protection.',
      example: 'e.g. 10 TB transfer, 1 Gbps port, India region',
    },
    {
      icon: Server,
      title: 'Operating System',
      hint: 'Linux distro, Windows Server version, virtualization layer, control panel.',
      example: 'e.g. Ubuntu 24.04 with cPanel, or Windows Server 2022',
    },
    {
      icon: Shield,
      title: 'Security & Compliance',
      hint: 'Firewall rules, VPN access, data-residency or compliance requirements.',
      example: 'e.g. Data must stay in India, IP-restricted access',
    },
  ];

  const processSteps = [
    {
      icon: MessageSquare,
      step: 'Step 1',
      title: 'Share Requirements',
      description: 'Email your workload details to info@himorix.com — even a rough description is enough to start.',
    },
    {
      icon: FileText,
      step: 'Step 2',
      title: 'Get a Tailored Proposal',
      description: 'Our infrastructure team designs the optimal configuration and sends you a detailed spec sheet with pricing.',
    },
    {
      icon: Settings,
      step: 'Step 3',
      title: 'We Build & Configure',
      description: 'Once approved, we provision, harden and configure your server exactly to the agreed specification.',
    },
    {
      icon: Rocket,
      step: 'Step 4',
      title: 'Handover & Support',
      description: 'You receive full access with documentation. Optional managed service keeps it optimized long-term.',
    },
  ];

  const useCases = [
    { title: 'GPU Servers', desc: 'AI/ML training, rendering and inference workloads with dedicated GPUs' },
    { title: 'High-Memory Builds', desc: 'In-memory databases, caching layers and analytics platforms' },
    { title: 'Storage Servers', desc: 'Massive capacity arrays for backups, media libraries and archives' },
    { title: 'Private Cloud', desc: 'Multi-node Proxmox / VMware clusters for your own private cloud' },
    { title: 'Compliance Builds', desc: 'Data-residency and isolation requirements for regulated industries' },
    { title: 'Hybrid Setups', desc: 'VPS + dedicated mixes, load-balanced multi-server architectures' },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen pt-[80px]">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-pink-900 via-purple-900 to-indigo-900 py-20 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center">
              <Settings className="w-20 h-20 text-pink-400 mx-auto mb-6" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Custom <span className="text-pink-400">Server Build</span>
              </h1>
              <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-4">
                We build servers exactly to your requirements
              </p>
              <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
                No fixed plans, no compromises. Tell us what your workload needs — CPU, RAM, storage, GPU, network, compliance — and Himorix will architect, build and deploy a server made precisely for you
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="mailto:info@himorix.com?subject=Custom%20Server%20Build%20Requirement&body=Hi%20Himorix%20Team%2C%0A%0AI%20need%20a%20custom%20server%20build.%20Here%20are%20my%20requirements%3A%0A%0A-%20CPU%3A%0A-%20RAM%3A%0A-%20Storage%20(type%2Fsize%2FRAID)%3A%0A-%20Bandwidth%20%2F%20port%20speed%3A%0A-%20Datacenter%20region%3A%0A-%20OS%20%2F%20control%20panel%3A%0A-%20Use%20case%20%2F%20workload%3A%0A-%20Security%20%2F%20compliance%20needs%3A%0A-%20Budget%20range%20(optional)%3A%0A%0AThanks!" className="bg-pink-600 hover:bg-pink-700 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center gap-2">
                  <Mail className="w-5 h-5" />
                  Share Your Requirements
                </a>
                <a href="#how-it-works" className="border-2 border-white text-white font-bold py-4 px-8 rounded-lg hover:bg-white hover:text-purple-900 transition-colors">
                  How It Works
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* What to Include */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                What to Include in Your Requirements
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                The more detail you share, the more precise your server build and quote will be
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {requirementItems.map((item, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                  <item.icon className="w-12 h-12 text-pink-600 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{item.hint}</p>
                  <p className="text-xs text-pink-600 bg-pink-50 rounded-lg px-3 py-2 font-medium">{item.example}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <a
                href="mailto:info@himorix.com?subject=Custom%20Server%20Build%20Requirement&body=Hi%20Himorix%20Team%2C%0A%0AI%20need%20a%20custom%20server%20build.%20Here%20are%20my%20requirements%3A%0A%0A-%20CPU%3A%0A-%20RAM%3A%0A-%20Storage%20(type%2Fsize%2FRAID)%3A%0A-%20Bandwidth%20%2F%20port%20speed%3A%0A-%20Datacenter%20region%3A%0A-%20OS%20%2F%20control%20panel%3A%0A-%20Use%20case%20%2F%20workload%3A%0A-%20Security%20%2F%20compliance%20needs%3A%0A-%20Budget%20range%20(optional)%3A%0A%0AThanks!"
                className="inline-flex items-center gap-2 bg-pink-600 hover:bg-pink-700 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                <ClipboardList className="w-5 h-5" />
                Start With This Template — Email Us
              </a>
              <p className="text-gray-500 text-sm mt-4">
                Opens your email client with a ready-to-fill requirement template for <span className="font-semibold text-gray-700">info@himorix.com</span>
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-20 bg-white">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                How It Works
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From requirement to running server — a simple, transparent process
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {processSteps.map((step, index) => (
                <div key={index} className="text-center relative">
                  <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <step.icon className="w-8 h-8 text-pink-600" />
                  </div>
                  <p className="text-xs font-bold text-pink-600 uppercase tracking-wide mb-1">{step.step}</p>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                  {index < processSteps.length - 1 && (
                    <ArrowRight className="hidden lg:block w-6 h-6 text-pink-300 absolute top-5 -right-3" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What We Build */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Custom Builds We Deliver
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                If standard hosting does not fit, we build what does
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {useCases.map((uc, i) => (
                <div key={i} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100 flex items-start gap-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-pink-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{uc.title}</h3>
                    <p className="text-gray-600 text-sm">{uc.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Custom */}
        <section className="py-20 bg-white">
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Why Build Custom With Himorix?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { icon: Layers, title: 'Exact-fit infrastructure', desc: 'You pay for what your workload actually needs — not a provider\'s nearest fixed plan.' },
                { icon: Server, title: 'VPS or bare-metal', desc: 'We advise honestly whether a custom VPS or dedicated hardware is the right fit.' },
                { icon: Monitor, title: 'Any OS, any panel', desc: 'Linux distros, Windows Server, Proxmox, cPanel, Plesk, Docker — your choice.' },
                { icon: Shield, title: 'Security by design', desc: 'Hardening, firewalls, VPN and access controls configured from day one.' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-pink-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-pink-600 to-purple-700">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Ready for a Server Built Around You?
            </h2>
            <p className="text-xl text-pink-100 mb-8 max-w-3xl mx-auto">
              Email your requirements to info@himorix.com — our infrastructure team will respond with a tailored configuration and quote
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:info@himorix.com?subject=Custom%20Server%20Build%20Requirement&body=Hi%20Himorix%20Team%2C%0A%0AI%20need%20a%20custom%20server%20build.%20Here%20are%20my%20requirements%3A%0A%0A-%20CPU%3A%0A-%20RAM%3A%0A-%20Storage%20(type%2Fsize%2FRAID)%3A%0A-%20Bandwidth%20%2F%20port%20speed%3A%0A-%20Datacenter%20region%3A%0A-%20OS%20%2F%20control%20panel%3A%0A-%20Use%20case%20%2F%20workload%3A%0A-%20Security%20%2F%20compliance%20needs%3A%0A-%20Budget%20range%20(optional)%3A%0A%0AThanks!" className="bg-white text-pink-600 font-bold py-4 px-8 rounded-lg hover:bg-pink-50 transition-colors inline-flex items-center justify-center gap-2">
                <Mail className="w-5 h-5" />
                info@himorix.com
              </a>
              <Link href="/contact" className="border-2 border-white text-white font-bold py-4 px-8 rounded-lg hover:bg-white hover:text-pink-600 transition-colors">
                Prefer the Contact Form?
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
