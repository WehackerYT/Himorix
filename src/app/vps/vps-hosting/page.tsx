"use client";

import { Server, HardDrive, Shield, Globe, CheckCircle2, Mail, Terminal, RefreshCw, Lock } from 'lucide-react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function VpsHosting() {
  const buildSpecs = (cpu: string, ram: string, storage: string, bandwidth: string) => [
    { label: 'CPU', value: cpu },
    { label: 'RAM', value: ram },
    { label: 'Storage', value: storage },
    { label: 'Bandwidth', value: bandwidth },
    { label: 'Operating System', value: 'Your choice' },
    { label: 'VPS Control Panel', value: 'Enhance Panel' },
    { label: 'SSH Root Access', value: 'Yes' },
    { label: 'Dedicated IP', value: '1' },
    { label: 'High Priority Support', value: 'Yes' },
  ];

  const tiers = [
    {
      name: 'VPS Start',
      specs: buildSpecs('2 Core AMD EPYC 7543', '4 GB', '80 GB NVMe SSD', '4 TB'),
      bestFor: 'Small websites, dev environments, personal projects',
    },
    {
      name: 'VPS Business',
      specs: buildSpecs('4 Core AMD EPYC 7543', '8 GB', '160 GB NVMe SSD', '8 TB'),
      bestFor: 'Business websites, e-commerce, APIs',
      popular: true,
    },
    {
      name: 'VPS Pro',
      specs: buildSpecs('8 Core AMD EPYC 7543', '16 GB', '320 GB NVMe SSD', '16 TB'),
      bestFor: 'High-traffic applications, SaaS platforms',
    },
    {
      name: 'VPS Enterprise',
      specs: buildSpecs('16 Core AMD EPYC 7543', '32 GB', '640 GB NVMe SSD', '32 TB'),
      bestFor: 'Large-scale workloads, databases, microservices',
    },
  ];

  const distros = ['Ubuntu', 'Debian', 'AlmaLinux', 'Rocky Linux', 'CentOS Stream', 'Fedora'];

  return (
    <>
      <Header />
      <main className="min-h-screen pt-[80px]">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-pink-900 via-purple-900 to-indigo-900 py-20 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center">
              <Server className="w-20 h-20 text-pink-400 mx-auto mb-6" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                VPS <span className="text-pink-400">Hosting</span>
              </h1>
              <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-4">
                For more power and control
              </p>
              <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
                KVM-based virtual private servers with NVMe SSD storage, full root access and instant scalability — deployed on enterprise hardware
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="mailto:info@himorix.com?subject=VPS%20Hosting%20Requirement&body=Hi%20Himorix%20Team%2C%0A%0AI%20need%20a%20VPS%20with%20the%20following%20requirements%3A%0A%0A-%20vCPU%20cores%3A%0A-%20RAM%3A%0A-%20Storage%3A%0A-%20OS%3A%0A-%20Use%20case%3A%0A%0AThanks!" className="bg-pink-600 hover:bg-pink-700 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center gap-2">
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

        {/* Reference Spec Tiers */}
        <section id="specs" className="py-20 bg-gray-50">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Reference Configurations
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Popular VPS configurations — every server can be customized to your exact needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {tiers.map((tier, index) => (
                <div key={index} className={`bg-white rounded-xl shadow-lg p-8 border relative ${tier.popular ? 'border-pink-400 ring-2 ring-pink-100' : 'border-gray-100'} hover:shadow-xl transition-shadow`}>
                  {tier.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-pink-600 text-white text-xs font-bold px-4 py-1 rounded-full">
                      POPULAR
                    </span>
                  )}
                  <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">{tier.name}</h3>
                  <dl className="mb-6 divide-y divide-gray-100 border-y border-gray-100">
                    {tier.specs.map((spec, i) => (
                      <div key={i} className="flex items-center justify-between gap-3 py-1.5 text-xs">
                        <dt className="text-gray-500">{spec.label}</dt>
                        <dd className="text-gray-900 font-semibold text-right">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="text-xs text-gray-500 mb-6 text-center">{tier.bestFor}</p>
                  <a
                    href={`mailto:info@himorix.com?subject=VPS%20Quote%20-%20${encodeURIComponent(tier.name)}&body=Hi%20Himorix%20Team%2C%0A%0AI%20am%20interested%20in%20the%20${encodeURIComponent(tier.name)}%20configuration%20(${encodeURIComponent(tier.specs[0].value)}%2C%20${encodeURIComponent(tier.specs[1].value)}%20RAM%2C%20${encodeURIComponent(tier.specs[2].value)}).%0A%0AMy%20use%20case%3A%0A%0AThanks!`}
                    className="block w-full text-center bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 px-4 rounded-lg transition-colors text-sm"
                  >
                    Get a Quote
                  </a>
                </div>
              ))}
            </div>

            <p className="text-center text-gray-500 mt-10 text-sm max-w-2xl mx-auto">
              These are reference configurations. Need different specs? We build custom VPS configurations —
              <a href="mailto:info@himorix.com" className="text-pink-600 font-semibold hover:underline ml-1">share your requirements at info@himorix.com</a>
            </p>
          </div>
        </section>

        {/* What's Included */}
        <section className="py-20 bg-white">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Every VPS Includes
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Enterprise features as standard — no hidden extras
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                <Terminal className="w-12 h-12 text-pink-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Full Root Access</h3>
                <p className="text-gray-600 mb-4">
                  Complete control over your server — install any software, configure any service
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> SSH access</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Custom kernel modules</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Any control panel</li>
                </ul>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                <HardDrive className="w-12 h-12 text-pink-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">NVMe SSD Storage</h3>
                <p className="text-gray-600 mb-4">
                  Up to 10x faster than traditional SSD — faster databases, quicker page loads
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Enterprise NVMe drives</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> RAID redundancy</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Expandable storage</li>
                </ul>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                <Shield className="w-12 h-12 text-pink-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Built-in Security</h3>
                <p className="text-gray-600 mb-4">
                  Protection baked into every layer of your server infrastructure
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> DDoS protection</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Firewall configuration</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Isolated KVM virtualization</li>
                </ul>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                <RefreshCw className="w-12 h-12 text-pink-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Instant Scalability</h3>
                <p className="text-gray-600 mb-4">
                  Start small and scale up as your traffic grows — no migration needed
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Upgrade in minutes</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> No data loss</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Minimal downtime</li>
                </ul>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                <Globe className="w-12 h-12 text-pink-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Choice of OS</h3>
                <p className="text-gray-600 mb-4">
                  All major Linux distributions, ready in minutes
                </p>
                <div className="flex flex-wrap gap-2">
                  {distros.map((d) => (
                    <span key={d} className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full font-medium">{d}</span>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                <Lock className="w-12 h-12 text-pink-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Snapshots & Backups</h3>
                <p className="text-gray-600 mb-4">
                  Optional automated backups and on-demand snapshots for peace of mind
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Weekly backups</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Manual snapshots</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-green-500" /> Quick restore</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Perfect For
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Web Hosting</h3>
                <p className="text-gray-600">Host multiple websites with better performance than shared hosting</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Server className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Application Servers</h3>
                <p className="text-gray-600">Run Node.js, Python, Java or PHP applications with full control</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <HardDrive className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Databases</h3>
                <p className="text-gray-600">PostgreSQL, MySQL, MongoDB with fast NVMe-backed storage</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Terminal className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Dev & Staging</h3>
                <p className="text-gray-600">Isolated environments for development, testing and CI/CD</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-pink-600 to-purple-700">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Need a VPS Tailored to Your Workload?
            </h2>
            <p className="text-xl text-pink-100 mb-8 max-w-3xl mx-auto">
              Share your vCPU, RAM, storage and bandwidth requirements — we will configure the right VPS and send you a quote
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:info@himorix.com?subject=VPS%20Hosting%20Requirement&body=Hi%20Himorix%20Team%2C%0A%0AHere%20are%20my%20VPS%20requirements%3A%0A%0A-%20vCPU%20cores%3A%0A-%20RAM%3A%0A-%20Storage%20(type%2Fsize)%3A%0A-%20Bandwidth%3A%0A-%20OS%3A%0A-%20Control%20panel%20(if%20any)%3A%0A-%20Use%20case%3A%0A%0AThanks!" className="bg-white text-pink-600 font-bold py-4 px-8 rounded-lg hover:bg-pink-50 transition-colors inline-flex items-center justify-center gap-2">
                <Mail className="w-5 h-5" />
                info@himorix.com
              </a>
              <Link href="/vps/custom-server-build" className="border-2 border-white text-white font-bold py-4 px-8 rounded-lg hover:bg-white hover:text-pink-600 transition-colors">
                Need a Custom Build?
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
