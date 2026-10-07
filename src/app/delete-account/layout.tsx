import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Delete Account — Mikana',
  description:
    'Submit an account deletion request for your Mikana account and associated business data.',
  alternates: {
    canonical: '/delete-account',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function DeleteAccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
