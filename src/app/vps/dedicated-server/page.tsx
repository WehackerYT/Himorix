"use client";

import { HardDrive, Cpu, Zap, Shield, Mail, Server, Activity, Database, Network, Gauge } from 'lucide-react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function DedicatedServer() {
  const configs = [
    {
      name: 'DS Standard',
      cpu: '8 Dedicated Cores',
      ram: '32 GB ECC RAM',
      storage: '2 × 1 TB NVMe SSD',
      bandwidth: '1 Gbps Port',
      bestFor: 'Busy web platforms, game servers, CI/CD runners',
    },
    {
      name: 'DS Performance',
      cpu: '16 Dedicated Cores',
      ram: '64 GB ECC RAM',
      storage: '2 × 2 TB NVMe SSD',
      bandwidth: '1 Gbps Port',
      bestFor: 'Large databases, SaaS platforms, virtualization hosts',
      popular: true,
    },
    {
      name: 'DS Enterprise',
      cpu: '32 Dedicated Cores',
      ram: '128 GB ECC RAM',
      storage: '4 × 4 TB NVMe SSD',
      bandwidth: '10 Gbps Port',
      bestFor: 'Enterprise workloads, big data, high-traffic infrastructure',
    },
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
              <HardDrive className="w-20 h-20 text-pink-400 mx-auto mb-6" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Dedicated <span className="text-pink-400">Servers</span>
              </h1>
              <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-4">
                Built for large-scale projects
              </p>
              <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
                Bare-metal servers with 100% dedicated CPU, RAM and storage — maximum performance, complete isolation and total hardware control for demanding workloads
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="mailto:info@himorix.com?subject=Dedicated%20Server%20Requirement&body=Hi%20Himorix%20Team%2C%0A%0AI%20need%20a%20dedicated%20server.%20Here%20are%20my%20requirements%3A%0A%0A-%20CPU%20cores%3A%0A-%20RAM%3A%0A-%20Storage%20(size%2Ftype%2FRAID)%3A%0A-%20Bandwidth%2Fport%20speed%3A%0A-%20Use%20case%3A%0A%0AThanks!" className="bg-pink-600 hover:bg-pink-700 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center gap-2">
                  <Mail className="w-5 h-5" />
                  Share Requirements
                </a>
                <a href="#configs" className="border-2 border-white text-white font-bold py-4 px-8 rounded-lg hover:bg-white hover:text-purple-900 transition-colors">
                  View Configurations
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Reference Configs */}
        <section id="configs" className="py-20 bg-gray-50">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Reference Configurations
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Every dedicated server is built to order — these are popular starting points
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {configs.map((cfg, index) => (
                <div key={index} className={`bg-white rounded-xl shadow-lg p-8 border relative ${cfg.popular ? 'border-pink-400 ring-2 ring-pink-100' : 'border-gray-100'} hover:shadow-xl transition-shadow`}>
                  {cfg.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-pink-600 text-white text-xs font-bold px-4 py-1 rounded-full">
                      POPULAR
                    </span>
                  )}
                  <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">{cfg.name}</h3>
                  <ul className="space-y-4 mb-6">
                    <li className="flex items-center gap-3 text-sm">
                      <Cpu className="w-5 h-5 text-pink-600 flex-shrink-0" />
                      <span className="text-gray-700 font-medium">{cfg.cpu}</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm">
                      <Zap className="w-5 h-5 text-pink-600 flex-shrink-0" />
                      <span className="text-gray-700 font-medium">{cfg.ram}</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm">
                      <HardDrive className="w-5 h-5 text-pink-600 flex-shrink-0" />
                      <span className="text-gray-700 font-medium">{cfg.storage}</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm">
                      <Network className="w-5 h-5 text-pink-600 flex-shrink-0" />
                      <span className="text-gray-700 font-medium">{cfg.bandwidth}</span>
                    </li>
                  </ul>
                  <p className="text-xs text-gray-500 mb-6 text-center">{cfg.bestFor}</p>
                  <a
                    href={`mailto:info@himorix.com?subject=Dedicated%20Server%20Quote%20-%20${encodeURIComponent(cfg.name)}`}
                    className="block w-full text-center bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-4 rounded-lg transition-colors text-sm"
                  >
                    Get a Quote
                  </a>
                </div>
              ))}
            </div>

            <p className="text-center text-gray-500 mt-10 text-sm max-w-2xl mx-auto">
              Need a different CPU, more RAM, specific RAID layout or GPU? We build dedicated servers to your exact specification —
              <Link href="/vps/custom-server-build" className="text-pink-600 font-semibold hover:underline ml-1">explore custom server builds</Link>
            </p>
          </div>
        </section>

        {/* Why Dedicated */}
        <section className="py-20 bg-white">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Why Bare-Metal Dedicated?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                When virtualized resources are not enough
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                <Gauge className="w-12 h-12 text-pink-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">100% Dedicated Resources</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  No hypervisor overhead, no noisy neighbors. Every CPU cycle, every GB of RAM and every IOPS is exclusively yours.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                <Server className="w-12 h-12 text-pink-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Enterprise Hardware</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Latest-generation Intel Xeon / AMD EPYC processors, ECC memory and datacenter-grade NVMe drives in redundant RAID arrays.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                <Shield className="w-12 h-12 text-pink-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Complete Isolation</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Physical isolation for compliance-sensitive workloads — ideal for finance, healthcare and government-adjacent projects.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                <HardDrive className="w-12 h-12 text-pink-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Custom RAID & Storage</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  RAID 0/1/5/10 configurations, mixed NVMe + HDD layouts, or high-capacity storage arrays — architected for your data pattern.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                <Network className="w-12 h-12 text-pink-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">High-Speed Network</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  1 Gbps standard with 10 Gbps options, generous bandwidth allocations and DDoS-protected connectivity.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                <Activity className="w-12 h-12 text-pink-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Managed or Self-Managed</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Take full control with IPMI/KVM access, or let our team manage the OS, security and monitoring for you.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Built For Workloads Like
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Database, title: 'Large Databases', desc: 'PostgreSQL, MySQL, MongoDB clusters with heavy I/O demands' },
                { icon: Server, title: 'High-Traffic Platforms', desc: 'E-commerce, SaaS and media platforms serving millions' },
                { icon: Cpu, title: 'Virtualization Hosts', desc: 'Run your own VM fleet with Proxmox, VMware or Hyper-V' },
                { icon: Zap, title: 'Big Data & Analytics', desc: 'Data pipelines, warehousing and compute-heavy processing' },
              ].map((uc, i) => (
                <div key={i} className="text-center">
                  <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <uc.icon className="w-8 h-8 text-pink-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{uc.title}</h3>
                  <p className="text-gray-600 text-sm">{uc.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-pink-600 to-purple-700">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Need Serious Hardware?
            </h2>
            <p className="text-xl text-pink-100 mb-8 max-w-3xl mx-auto">
              Share your dedicated server requirements — CPU, RAM, storage, RAID, bandwidth — and we will build the right machine for you
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:info@himorix.com?subject=Dedicated%20Server%20Requirement&body=Hi%20Himorix%20Team%2C%0A%0AI%20need%20a%20dedicated%20server.%20Here%20are%20my%20requirements%3A%0A%0A-%20CPU%20cores%3A%0A-%20RAM%3A%0A-%20Storage%20(size%2Ftype%2FRAID)%3A%0A-%20Bandwidth%2Fport%20speed%3A%0A-%20Use%20case%3A%0A%0AThanks!" className="bg-white text-pink-600 font-bold py-4 px-8 rounded-lg hover:bg-pink-50 transition-colors inline-flex items-center justify-center gap-2">
                <Mail className="w-5 h-5" />
                info@himorix.com
              </a>
              <Link href="/vps/custom-server-build" className="border-2 border-white text-white font-bold py-4 px-8 rounded-lg hover:bg-white hover:text-pink-600 transition-colors">
                Fully Custom Build?
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
