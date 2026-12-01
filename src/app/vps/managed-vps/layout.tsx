import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Managed VPS Hosting - Himorix | Fully Managed VPS Servers',
  description: 'Fully managed VPS hosting — Himorix handles setup, security, monitoring, backups and optimization so you can focus on your business. Share requirements at info@himorix.com.',
};

export default function ManagedVpsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
