"use client";

import { Wrench, Shield, Clock, RefreshCw, Zap, CheckCircle2, Mail, Server, Activity, Lock, Database, Headphones } from 'lucide-react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function ManagedVps() {
  const managedTasks = [
    {
      icon: Server,
      title: 'Server Setup & Provisioning',
      description: 'We provision, configure and optimize your VPS from day one — OS, control panel, runtime environments, everything.',
    },
    {
      icon: Shield,
      title: 'Security Hardening',
      description: 'Firewall rules, SSH hardening, malware scanning, intrusion detection and regular security patches — handled for you.',
    },
    {
      icon: Activity,
      title: '24/7 Monitoring',
      description: 'Continuous uptime, resource and service monitoring. If something breaks at 3 AM, we are already fixing it.',
    },
    {
      icon: RefreshCw,
      title: 'Automated Backups',
      description: 'Scheduled backups with verified restore points. Your data is protected and recoverable at all times.',
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Web server tuning, database optimization, caching layers and resource right-sizing for peak performance.',
    },
    {
      icon: Headphones,
      title: 'Priority Support',
      description: 'Direct access to our infrastructure engineers — no ticket queues, no scripted responses.',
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
              <Wrench className="w-20 h-20 text-pink-400 mx-auto mb-6" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Managed <span className="text-pink-400">VPS Hosting</span>
              </h1>
              <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-4">
                We manage your VPS for you
              </p>
              <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
                All the power of a VPS — none of the sysadmin headaches. Himorix handles setup, security, monitoring, backups and optimization while you focus on growing your business
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="mailto:info@himorix.com?subject=Managed%20VPS%20Requirement&body=Hi%20Himorix%20Team%2C%0A%0AI%20need%20a%20fully%20managed%20VPS.%20Here%20are%20my%20requirements%3A%0A%0A-%20Application%2Fwebsite%20type%3A%0A-%20Expected%20traffic%3A%0A-%20Storage%20needed%3A%0A-%20Control%20panel%20preference%3A%0A%0AThanks!" className="bg-pink-600 hover:bg-pink-700 text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center gap-2">
                  <Mail className="w-5 h-5" />
                  Share Requirements
                </a>
                <a href="#what-we-manage" className="border-2 border-white text-white font-bold py-4 px-8 rounded-lg hover:bg-white hover:text-purple-900 transition-colors">
                  What We Manage
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* What We Handle */}
        <section id="what-we-manage" className="py-20 bg-gray-50">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Everything Handled For You
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                A complete managed service — not just a server with a support ticket system
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {managedTasks.map((task, index) => (
                <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow border border-gray-100">
                  <task.icon className="w-12 h-12 text-pink-600 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{task.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{task.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Managed vs Unmanaged */}
        <section className="py-20 bg-white">
          <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Managed vs Self-Managed
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                See exactly what you get with a Himorix managed VPS
              </p>
            </div>

            <div className="overflow-x-auto bg-white rounded-xl shadow-lg border border-gray-100">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="p-4 font-bold text-gray-900">Task</th>
                    <th className="p-4 font-bold text-gray-900 text-center">Self-Managed VPS</th>
                    <th className="p-4 font-bold text-pink-600 text-center">Managed VPS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    'Server setup & configuration',
                    'OS & security patches',
                    'Firewall & hardening',
                    'Uptime monitoring & incident response',
                    'Automated backups & restore',
                    'Performance optimization',
                    'Malware scanning & removal',
                    'Software installation on request',
                  ].map((task, i) => (
                    <tr key={i} className="hover:bg-pink-50/50 transition-colors">
                      <td className="p-4 text-gray-700 font-medium">{task}</td>
                      <td className="p-4 text-center text-gray-400">You handle it</td>
                      <td className="p-4 text-center">
                        <CheckCircle2 className="w-5 h-5 text-green-500 inline" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Who Is It For */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Who Is Managed VPS For?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Busy Founders</h3>
                <p className="text-gray-600">Focus on product and customers — not server administration</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Database className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">E-commerce Stores</h3>
                <p className="text-gray-600">Uptime and speed directly impact revenue — we keep you fast and online</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Server className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Agencies</h3>
                <p className="text-gray-600">Host client sites without hiring your own infrastructure team</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Compliance-Needy Teams</h3>
                <p className="text-gray-600">Hardened, patched and monitored infrastructure for sensitive workloads</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-pink-600 to-purple-700">
          <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Stop Managing Servers. Start Growing.
            </h2>
            <p className="text-xl text-pink-100 mb-8 max-w-3xl mx-auto">
              Tell us about your application and traffic — we will recommend the right managed VPS configuration
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:info@himorix.com?subject=Managed%20VPS%20Requirement&body=Hi%20Himorix%20Team%2C%0A%0AI%20need%20a%20fully%20managed%20VPS.%20Here%20are%20my%20requirements%3A%0A%0A-%20Application%2Fwebsite%20type%3A%0A-%20Expected%20traffic%3A%0A-%20Storage%20needed%3A%0A-%20Control%20panel%20preference%3A%0A%0AThanks!" className="bg-white text-pink-600 font-bold py-4 px-8 rounded-lg hover:bg-pink-50 transition-colors inline-flex items-center justify-center gap-2">
                <Mail className="w-5 h-5" />
                info@himorix.com
              </a>
              <Link href="/vps/vps-hosting" className="border-2 border-white text-white font-bold py-4 px-8 rounded-lg hover:bg-white hover:text-pink-600 transition-colors">
                Prefer Self-Managed VPS?
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
