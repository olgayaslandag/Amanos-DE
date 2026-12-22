import ContactPage from '@/components/ContactPage';

export default function ContactTrRoute() {
  return <ContactPage />;
}

export function generateStaticParams() {
  return [{ lang: 'tr' }];
}
