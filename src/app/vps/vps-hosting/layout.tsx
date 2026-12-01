import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'VPS Hosting - Himorix | High-Performance Linux VPS Servers',
  description: 'KVM-based Linux VPS hosting with NVMe SSD storage, full root access and instant scalability. Share your VPS requirements at info@himorix.com for a tailored quote.',
};

export default function VpsHostingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
