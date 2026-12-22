import ContactPage from '@/components/ContactPage';

export default function ContactDeRoute() {
  return <ContactPage />;
}

export function generateStaticParams() {
  return [{ lang: 'de' }];
}
