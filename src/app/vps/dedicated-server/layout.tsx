import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dedicated Servers - Himorix | Bare-Metal Server Hosting',
  description: 'Enterprise dedicated servers with 100% dedicated resources for large-scale projects. Custom configurations available — share requirements at info@himorix.com.',
};

export default function DedicatedServerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
