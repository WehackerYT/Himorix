import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Custom Server Build - Himorix | Servers Built To Your Requirements',
  description: 'Himorix builds custom servers exactly to your specification — CPU, RAM, storage, GPU, bandwidth, OS and compliance needs. Share your requirements at info@himorix.com.',
};

export default function CustomServerBuildLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
