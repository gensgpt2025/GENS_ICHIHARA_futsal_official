import ContactForm from './ContactForm'

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>
}) {
  const { category } = await searchParams
  const initialCategory = category === 'practice' || category === 'match' ? category : 'general'

  return <ContactForm key={initialCategory} initialCategory={initialCategory} />
}
