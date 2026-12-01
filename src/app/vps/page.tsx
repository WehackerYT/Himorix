"use client";

import { Server, HardDrive, Shield, Zap, ArrowRight, CheckCircle2, Mail, Settings, Globe, Wrench, Monitor } from 'lucide-react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function VpsOverview() {
  const offerings = [
    {
      title: 'VPS Hosting',
      icon: Server,
      badge: null,
      description: 'For more power and control',
      longDescription: 'KVM-based Linux VPS with NVMe SSD storage, full root access and instant scalability. Perfect for websites, apps and APIs that have outgrown shared hosting.',
      href: '/vps/vps-hosting',
      features: ['Full root access', 'NVMe SSD storage', 'Scalable in minutes', 'Linux distributions'],
    },
    {
      title: 'Managed VPS Hosting',
      icon: Wrench,
      badge: 'POPULAR',
      description: 'We manage your VPS for you',
      longDescription: 'All the power of a VPS without the sysadmin work. Our team handles setup, security patches, monitoring, backups and optimization — you focus on your business.',
      href: '/vps/managed-vps',
      features: ['24/7 monitoring', 'Security hardening', 'Automatic backups', 'Performance tuning'],
    },
    {
      title: 'Windows VPS',
      icon: Monitor,
      badge: null,
      description: 'Ideal for ASP.NET and Windows apps',
      longDescription: 'Windows Server VPS with RDP access — built for ASP.NET applications, MSSQL databases, Windows-specific software and remote desktop workflows.',
      href: '/vps/windows-vps',
      features: ['Windows Server OS', 'Full RDP access', 'ASP.NET & MSSQL ready', 'Admin privileges'],
    },
    {
      title: 'Dedicated Server',
      icon: HardDrive,
      badge: null,
      description: 'Built for large-scale projects',
      longDescription: 'Bare-metal servers with dedicated CPU, RAM and storage. No noisy neighbors — maximum performance for high-traffic platforms, databases and enterprise workloads.',
      href: '/vps/dedicated-server',
      features: ['100% dedicated resources', 'Enterprise hardware', 'Custom RAID options', 'Priority support'],
    },
    {
      title: 'Custom Server Build',
      icon: Settings,
      badge: 'CUSTOM',
      description: 'Servers built exactly to your requirements',
      longDescription: 'Need something specific? We build custom server configurations tailored to your workload — tell us your CPU, RAM, storage, bandwidth and compliance needs, and we will architect the right solution.',
      href: '/vps/custom-server-build',
      features: ['Tailored hardware spec', 'Any OS / control panel', 'GPU & high-memory options', 'Requirement-based quote'],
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
              <Server className="w-20 h-20 text-pink-400 mx-auto mb-6" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                VPS & <span className="text-pink-400">Dedicated Servers</span>
              </h1>
              <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-8">
                From powerful VPS hosting to fully custom-built servers — Himorix designs, deploys and manages server infrastructure tailored to your exact requirements
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/vps/custom-server-build" className="bg-pink-600 hover:bg-pink-700 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center gap-2">
                  <Settings className="w-5 h-5" />
                  Build a Custom Server
                </Link>
                <a href="mailto:info@himorix.com?subject=VPS%20%2F%20Dedicated%20Server%20Requirement" className="border-2 border-white text-white font-bold py-4 px-8 rounded-lg hover:bg-white hover:text-purple-900 transition-colors inline-flex items-center justify-center gap-2">
                  <Mail className="w-5 h-5" />
                  Share Requirements
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Offerings Grid */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Server Solutions for Every Scale
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Whether you need a single VPS or a fleet of custom-built dedicated machines — we have you covered
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {offerings.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className={`bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all border group ${
                    item.badge === 'CUSTOM' ? 'border-pink-300 ring-2 ring-pink-100 lg:col-span-1' : 'border-gray-100'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <item.icon className="w-12 h-12 text-pink-600" />
                    {item.badge && (
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                        item.badge === 'CUSTOM' ? 'bg-pink-100 text-pink-700' : 'bg-green-100 text-green-700'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-pink-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-pink-600 font-medium mb-3">{item.description}</p>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {item.longDescription}
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600 mb-4">
                    {item.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <span className="inline-flex items-center gap-1 text-pink-600 font-semibold text-sm group-hover:gap-2 transition-all">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              ))}

              {/* Requirement CTA Card */}
              <div className="bg-gradient-to-br from-pink-600 to-purple-700 rounded-xl shadow-lg p-8 text-white flex flex-col justify-between">
                <div>
                  <Mail className="w-12 h-12 text-white/90 mb-4" />
                  <h3 className="text-xl font-bold mb-3">Not sure what you need?</h3>
                  <p className="text-white/90 mb-4 text-sm leading-relaxed">
                    Share your project details — expected traffic, application stack, storage needs and budget — and our infrastructure team will recommend the right server configuration.
                  </p>
                </div>
                <a
                  href="mailto:info@himorix.com?subject=Server%20Requirement%20-%20Need%20Recommendation&body=Hi%20Himorix%20Team%2C%0A%0AHere%20are%20my%20requirements%3A%0A%0A-%20Project%20type%3A%0A-%20Expected%20traffic%3A%0A-%20Application%20stack%3A%0A-%20Storage%20needed%3A%0A-%20Budget%20range%3A%0A%0AThanks!"
                  className="bg-white text-pink-700 font-bold py-3 px-6 rounded-lg hover:bg-pink-50 transition-colors inline-flex items-center justify-center gap-2 text-sm"
                >
                  <Mail className="w-4 h-4" />
                  Email info@himorix.com
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Why Himorix Infrastructure */}
        <section className="py-20 bg-white">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Why Himorix Server Infrastructure
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Enterprise-grade infrastructure with the flexibility of a custom build
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">NVMe Performance</h3>
                <p className="text-gray-600">Lightning-fast NVMe SSD storage on all server tiers as standard</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Security First</h3>
                <p className="text-gray-600">DDoS protection, firewalls and hardening baked into every deployment</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Global Locations</h3>
                <p className="text-gray-600">Deploy close to your users with multiple datacenter region options</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Settings className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Custom Builds</h3>
                <p className="text-gray-600">Exact CPU, RAM, storage and network specs — built for your workload</p>
              </div>
            </div>
          </div>
        </section>

        {/* Comparison strip */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Which Server is Right for You?
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                A quick guide to choosing the right infrastructure
              </p>
            </div>

            <div className="overflow-x-auto bg-white rounded-xl shadow-lg border border-gray-100">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="p-4 font-bold text-gray-900">Solution</th>
                    <th className="p-4 font-bold text-gray-900">Best For</th>
                    <th className="p-4 font-bold text-gray-900">Control Level</th>
                    <th className="p-4 font-bold text-gray-900">Management</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr className="hover:bg-pink-50/50 transition-colors">
                    <td className="p-4 font-semibold text-pink-600"><Link href="/vps/vps-hosting">VPS Hosting</Link></td>
                    <td className="p-4 text-gray-600">Websites, apps, APIs, small databases</td>
                    <td className="p-4 text-gray-600">Full root access</td>
                    <td className="p-4 text-gray-600">Self-managed</td>
                  </tr>
                  <tr className="hover:bg-pink-50/50 transition-colors">
                    <td className="p-4 font-semibold text-pink-600"><Link href="/vps/managed-vps">Managed VPS</Link></td>
                    <td className="p-4 text-gray-600">Businesses without a sysadmin team</td>
                    <td className="p-4 text-gray-600">Full root access</td>
                    <td className="p-4 text-gray-600">Fully managed by Himorix</td>
                  </tr>
                  <tr className="hover:bg-pink-50/50 transition-colors">
                    <td className="p-4 font-semibold text-pink-600"><Link href="/vps/windows-vps">Windows VPS</Link></td>
                    <td className="p-4 text-gray-600">ASP.NET apps, MSSQL, Windows software</td>
                    <td className="p-4 text-gray-600">Administrator access</td>
                    <td className="p-4 text-gray-600">Self or managed</td>
                  </tr>
                  <tr className="hover:bg-pink-50/50 transition-colors">
                    <td className="p-4 font-semibold text-pink-600"><Link href="/vps/dedicated-server">Dedicated Server</Link></td>
                    <td className="p-4 text-gray-600">High-traffic platforms, big databases</td>
                    <td className="p-4 text-gray-600">Complete hardware control</td>
                    <td className="p-4 text-gray-600">Self or managed</td>
                  </tr>
                  <tr className="hover:bg-pink-50/50 transition-colors">
                    <td className="p-4 font-semibold text-pink-600"><Link href="/vps/custom-server-build">Custom Build</Link></td>
                    <td className="p-4 text-gray-600">Unique or compliance-heavy workloads</td>
                    <td className="p-4 text-gray-600">You define everything</td>
                    <td className="p-4 text-gray-600">Your choice</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-pink-600 to-purple-700">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Ready to Get Your Server?
            </h2>
            <p className="text-xl text-pink-100 mb-8 max-w-3xl mx-auto">
              Share your VPS or dedicated server requirements with our team — we will get back with a tailored configuration and quote
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:info@himorix.com?subject=VPS%20%2F%20Dedicated%20Server%20Requirement" className="bg-white text-pink-600 font-bold py-4 px-8 rounded-lg hover:bg-pink-50 transition-colors inline-flex items-center justify-center gap-2">
                <Mail className="w-5 h-5" />
                info@himorix.com
              </a>
              <Link href="/contact" className="border-2 border-white text-white font-bold py-4 px-8 rounded-lg hover:bg-white hover:text-pink-600 transition-colors">
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
