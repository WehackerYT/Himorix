"use client";

import { Monitor, Cpu, HardDrive, Zap, Globe, CheckCircle2, Mail, Database, Shield, Key, AppWindow, RefreshCw } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function WindowsVps() {
  const tiers = [
    {
      name: 'Win VPS Basic',
      cpu: '2 vCPU Cores',
      ram: '4 GB RAM',
      storage: '100 GB NVMe SSD',
      bestFor: 'Light Windows apps, remote desktop use',
    },
    {
      name: 'Win VPS Business',
      cpu: '4 vCPU Cores',
      ram: '8 GB RAM',
      storage: '200 GB NVMe SSD',
      bestFor: 'ASP.NET websites, small MSSQL databases',
      popular: true,
    },
    {
      name: 'Win VPS Pro',
      cpu: '8 vCPU Cores',
      ram: '16 GB RAM',
      storage: '400 GB NVMe SSD',
      bestFor: 'Production .NET apps, busy MSSQL servers',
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
              <Monitor className="w-20 h-20 text-pink-400 mx-auto mb-6" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Windows <span className="text-pink-400">VPS</span>
              </h1>
              <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-4">
                Ideal for ASP.NET and Windows apps
              </p>
              <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
                Windows Server VPS with full administrator RDP access — purpose-built for ASP.NET applications, MSSQL databases and Windows-specific software
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="mailto:info@himorix.com?subject=Windows%20VPS%20Requirement&body=Hi%20Himorix%20Team%2C%0A%0AI%20need%20a%20Windows%20VPS.%20Here%20are%20my%20requirements%3A%0A%0A-%20vCPU%2FRAM%20needed%3A%0A-%20Windows%20Server%20version%3A%0A-%20Application%20type%20(ASP.NET%2C%20MSSQL%2C%20other)%3A%0A-%20Storage%20needed%3A%0A%0AThanks!" className="bg-pink-600 hover:bg-pink-700 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center gap-2">
                  <Mail className="w-5 h-5" />
                  Share Requirements
                </a>
                <a href="#specs" className="border-2 border-white text-white font-bold py-4 px-8 rounded-lg hover:bg-white hover:text-purple-900 transition-colors">
                  View Specifications
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Specs */}
        <section id="specs" className="py-20 bg-gray-50">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Reference Configurations
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Windows Server licenses included — configurations fully customizable
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {tiers.map((tier, index) => (
                <div key={index} className={`bg-white rounded-xl shadow-lg p-8 border relative ${tier.popular ? 'border-pink-400 ring-2 ring-pink-100' : 'border-gray-100'} hover:shadow-xl transition-shadow`}>
                  {tier.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-pink-600 text-white text-xs font-bold px-4 py-1 rounded-full">
                      POPULAR
                    </span>
                  )}
                  <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">{tier.name}</h3>
                  <ul className="space-y-4 mb-6">
                    <li className="flex items-center gap-3 text-sm">
                      <Cpu className="w-5 h-5 text-pink-600 flex-shrink-0" />
                      <span className="text-gray-700 font-medium">{tier.cpu}</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm">
                      <Zap className="w-5 h-5 text-pink-600 flex-shrink-0" />
                      <span className="text-gray-700 font-medium">{tier.ram}</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm">
                      <HardDrive className="w-5 h-5 text-pink-600 flex-shrink-0" />
                      <span className="text-gray-700 font-medium">{tier.storage}</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm">
                      <Monitor className="w-5 h-5 text-pink-600 flex-shrink-0" />
                      <span className="text-gray-700 font-medium">Windows Server + RDP</span>
                    </li>
                  </ul>
                  <p className="text-xs text-gray-500 mb-6 text-center">{tier.bestFor}</p>
                  <a
                    href={`mailto:info@himorix.com?subject=Windows%20VPS%20Quote%20-%20${encodeURIComponent(tier.name)}`}
                    className="block w-full text-center bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-4 rounded-lg transition-colors text-sm"
                  >
                    Get a Quote
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 bg-white">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Built for Windows Workloads
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                <Key className="w-12 h-12 text-pink-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Full Administrator Access</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Complete RDP access with administrator privileges — install any Windows software, configure IIS, manage services and registry as needed.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                <AppWindow className="w-12 h-12 text-pink-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">ASP.NET & IIS Ready</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Pre-configured for ASP.NET Core and classic .NET Framework apps. IIS, .NET runtimes and Windows features set up on request.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                <Database className="w-12 h-12 text-pink-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">MSSQL Support</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Run SQL Server Express or Standard editions with NVMe-backed storage for fast query performance and reliable transactions.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                <Shield className="w-12 h-12 text-pink-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Windows Security</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Windows Firewall configuration, RDP hardening, automatic security updates and optional endpoint protection.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                <RefreshCw className="w-12 h-12 text-pink-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Managed Option Available</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Don&apos;t want to manage Windows updates and patching yourself? Add our managed service and we handle it all.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                <Globe className="w-12 h-12 text-pink-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Low-Latency RDP</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Premium network connectivity for smooth remote desktop experience — deploy in the region closest to your team.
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
                Common Use Cases
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: 'ASP.NET Hosting', desc: 'Production hosting for .NET web applications and APIs' },
                { title: 'MSSQL Databases', desc: 'Dedicated SQL Server instances with fast NVMe storage' },
                { title: 'Windows Software', desc: 'Host Windows-only business applications and services' },
                { title: 'Remote Desktop', desc: 'Always-on Windows workstations accessible from anywhere' },
              ].map((uc, i) => (
                <div key={i} className="text-center">
                  <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-pink-600" />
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
              Need a Windows Server?
            </h2>
            <p className="text-xl text-pink-100 mb-8 max-w-3xl mx-auto">
              Share your Windows VPS requirements — Server version, specs and software stack — and get a tailored quote
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:info@himorix.com?subject=Windows%20VPS%20Requirement&body=Hi%20Himorix%20Team%2C%0A%0AI%20need%20a%20Windows%20VPS.%20Here%20are%20my%20requirements%3A%0A%0A-%20vCPU%2FRAM%20needed%3A%0A-%20Windows%20Server%20version%3A%0A-%20Application%20type%20(ASP.NET%2C%20MSSQL%2C%20other)%3A%0A-%20Storage%20needed%3A%0A%0AThanks!" className="bg-white text-pink-600 font-bold py-4 px-8 rounded-lg hover:bg-pink-50 transition-colors inline-flex items-center justify-center gap-2">
                <Mail className="w-5 h-5" />
                info@himorix.com
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
