import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Windows VPS - Himorix | Windows Server VPS Hosting',
  description: 'Windows VPS hosting with full RDP access — ideal for ASP.NET, MSSQL and Windows applications. Share your requirements at info@himorix.com for a tailored quote.',
};

export default function WindowsVpsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
