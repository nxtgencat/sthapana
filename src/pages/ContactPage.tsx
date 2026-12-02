import { useState } from 'react'
import { Link } from 'react-router'
import { Mail, MessageCircle, Clock, MapPin, ArrowRight, Send } from 'lucide-react'
import { toast } from 'sonner'
import { brand } from '@/data/brand'
import { Button } from '@/ui/Button'
import { Input, Textarea } from '@/ui/Field'

const topics = [
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    line: brand.support.responseLine,
    action: { label: 'Open WhatsApp', href: brand.whatsappHref },
  },
  {
    icon: Mail,
    title: 'Email',
    line: 'For orders, invoices and anything with a photograph.',
    action: { label: brand.email, href: `mailto:${brand.email}` },
  },
  {
    icon: Clock,
    title: 'Hours',
    line: brand.support.hours,
    action: null,
  },
]

export default function ContactPage() {
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [message, setMessage] = useState('')

  function send() {
    if (!name.trim() || !contact.trim() || !message.trim()) {
      toast('Add your name, a way to reach you, and a message')
      return
    }
    toast('Message noted', {
      description: 'This build does not send mail. Write to us on WhatsApp for a real reply.',
    })
    setName('')
    setContact('')
    setMessage('')
  }

  return (
    <>
      <header className="border-b border-hairline-light bg-white">
        <div className="container-page pb-10 pt-12 md:pb-14 md:pt-16">
          <p className="text-[12px] font-medium text-kumkum-500">Contact</p>
          <h1 className="mt-2 max-w-[22ch] font-display text-[clamp(32px,4.4vw,52px)] leading-[1.06] text-clay-800">
            Write to a person.
          </h1>
          <p className="mt-4 max-w-[52ch] text-[14.5px] leading-relaxed text-clay-600">
            Questions about a piece, a finish, or an order already on its way. We answer from the
            studio, not from a queue.
          </p>
        </div>
      </header>

      <section className="bg-white py-12 md:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div>
            <div className="grid gap-4 sm:grid-cols-3">
              {topics.map((topic) => (
                <div key={topic.title} className="rounded-[12px] border border-hairline-light bg-sandal-50 p-5">
                  <topic.icon size={18} strokeWidth={1.7} className="text-kumkum-500" />
                  <p className="mt-3 font-display text-[16px] text-clay-800">{topic.title}</p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-clay-600">{topic.line}</p>
                  {topic.action ? (
                    <a
                      href={topic.action.href}
                      target={topic.action.href.startsWith('http') ? '_blank' : undefined}
                      rel={topic.action.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-kumkum-500 transition-colors hover:text-kumkum-700"
                    >
                      {topic.action.label}
                      <ArrowRight size={12} strokeWidth={2} />
                    </a>
                  ) : null}
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-[12px] border border-hairline-light p-5">
              <p className="flex items-center gap-2 font-display text-[17px] text-clay-800">
                <MapPin size={15} strokeWidth={1.7} className="text-kumkum-500" />
                The studio
              </p>
              <p className="mt-2 max-w-[42ch] text-[13px] leading-relaxed text-clay-600">
                Visits are by appointment. Tell us what you would like to see and we will find a
                time.
              </p>
            </div>
          </div>

          <div className="rounded-[14px] border border-hairline-light bg-white p-6 shadow-lit md:p-7">
            <p className="font-display text-[19px] text-clay-800">Send a note</p>
            <p className="mt-1.5 text-[12.5px] text-clay-600">
              Include an order id if you have one, and a photograph if something arrived damaged.
            </p>

            <div className="mt-5 flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-[12.5px] font-medium text-clay-800">Your name</span>
                <Input
                  tone="light"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  placeholder="Name"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[12.5px] font-medium text-clay-800">Phone or email</span>
                <Input
                  tone="light"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="How we reach you"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[12.5px] font-medium text-clay-800">Message</span>
                <Textarea
                  tone="light"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  placeholder="What can we help with?"
                />
              </label>
              <Button variant="light" className="self-start" onClick={send}>
                <Send size={14} strokeWidth={1.9} />
                Send message
              </Button>
            </div>

            <p className="mt-4 border-t border-hairline-light pt-4 text-[12px] leading-relaxed text-clay-600">
              Prefer a faster reply?{' '}
              <a
                href={brand.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-kumkum-500 underline decoration-kumkum-500/30 underline-offset-2 hover:decoration-kumkum-500"
              >
                Message the studio on WhatsApp
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-hairline-light bg-sandal-50 py-12">
        <div className="container-page flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-display text-[clamp(20px,2.4vw,26px)] text-clay-800">
              Still deciding on a piece?
            </p>
            <p className="mt-1.5 max-w-[46ch] text-[13px] leading-relaxed text-clay-600">
              Tell us the room, the shelf or the person it is for, and we will point you at two or
              three.
            </p>
          </div>
          <Link
            to="/shop"
            className="group inline-flex items-center gap-2 text-[13px] font-medium text-kumkum-500 transition-colors hover:text-kumkum-700"
          >
            Browse the catalogue
            <ArrowRight size={14} strokeWidth={2} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </>
  )
}
