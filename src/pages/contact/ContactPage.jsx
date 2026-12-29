import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useState } from 'react'
import {
  Button,
  Card,
  Container,
  FormField,
  IconBox,
  Input,
  PageHeader,
  Select,
  Textarea,
} from '@/components/ui'
import { SITE } from '@/config/site'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useForm } from '@/hooks/useForm'
import { EMAIL_RULE, minLength, required } from '@/utils/validators'

const INFO = [
  { icon: MapPin, label: 'Address', value: SITE.address },
  { icon: Phone, label: 'Phone', value: SITE.phone },
  { icon: Mail, label: 'Email', value: SITE.email },
  { icon: Clock, label: 'Opening hours', value: SITE.hours },
]

const TOPICS = [
  { value: 'borrowing', label: 'Borrowing and returns' },
  { value: 'fines', label: 'Fines and payment' },
  { value: 'ebooks', label: 'E-books' },
  { value: 'other', label: 'Something else' },
]

const RULES = {
  name: [required('Name')],
  email: [required('Email'), EMAIL_RULE],
  topic: [required('Topic')],
  message: [required('Message'), minLength(10, 'Message')],
}

export default function ContactPage() {
  useDocumentTitle('Contact Us')
  const [sent, setSent] = useState(false)

  // Demo only: there is no server yet, so a valid form just shows the success message.
  const form = useForm(
    { name: '', email: '', topic: '', message: '' },
    RULES,
    (_values, { reset }) => {
      setSent(true)
      reset()
    },
  )

  return (
    <>
      <PageHeader
        title="Contact Us"
        description="We are happy to help"
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <Container className="grid gap-8 py-12 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
        <div className="space-y-4">
          {INFO.map(({ icon, label, value }) => (
            <Card key={label} className="flex items-start gap-4">
              <IconBox icon={icon} size="sm" />
              <div>
                <p className="text-muted text-sm">{label}</p>
                <p className="font-medium">{value}</p>
              </div>
            </Card>
          ))}
        </div>

        <Card>
          <h2 className="text-xl font-bold">Send us a message</h2>
          <p className="text-muted mt-1">We usually reply within one working day.</p>

          {sent && (
            <p
              role="status"
              className="text-success mt-5 flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm font-medium"
            >
              <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" />
              Thank you! Your message was received (demo).
            </p>
          )}

          <form onSubmit={form.handleSubmit} noValidate className="mt-6 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="Your name" required error={form.errors.name}>
                {(p) => (
                  <Input
                    {...p}
                    name="name"
                    value={form.values.name}
                    onChange={form.handleChange}
                    placeholder="Full name"
                  />
                )}
              </FormField>
              <FormField label="Email" required error={form.errors.email}>
                {(p) => (
                  <Input
                    {...p}
                    name="email"
                    type="email"
                    icon={Mail}
                    value={form.values.email}
                    onChange={form.handleChange}
                    placeholder="you@seu.edu.bd"
                  />
                )}
              </FormField>
            </div>
            <FormField label="Topic" required error={form.errors.topic}>
              {(p) => (
                <Select
                  {...p}
                  name="topic"
                  options={TOPICS}
                  placeholder="Choose a topic"
                  value={form.values.topic}
                  onChange={form.handleChange}
                />
              )}
            </FormField>
            <FormField label="Message" required error={form.errors.message}>
              {(p) => (
                <Textarea
                  {...p}
                  name="message"
                  value={form.values.message}
                  onChange={form.handleChange}
                  placeholder="How can we help?"
                />
              )}
            </FormField>
            <Button type="submit" size="lg" icon={Send}>
              Send message
            </Button>
          </form>
        </Card>
      </Container>
    </>
  )
}
