import ContactPage from '@/components/ContactPage';

export default function ContactEnRoute() {
  return <ContactPage />;
}

export function generateStaticParams() {
  return [{ lang: 'en' }];
}
