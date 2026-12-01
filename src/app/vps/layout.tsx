import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'VPS & Dedicated Servers - Himorix | Custom Server Solutions',
  description: 'High-performance VPS hosting, managed VPS, Windows VPS, dedicated servers and custom server builds by Himorix. Share your requirements at info@himorix.com for a tailored quote.',
};

export default function VpsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
