import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, MessageCircle } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

const contacts = [
  { label: 'GitHub', value: 'github.com/placeholder', href: 'https://github.com/placeholder', icon: Github },
  { label: 'LinkedIn', value: 'linkedin.com/in/placeholder', href: 'https://linkedin.com/in/placeholder', icon: Linkedin },
  { label: 'E-mail', value: 'email@placeholder.com', href: 'mailto:email@placeholder.com', icon: Mail },
  { label: 'WhatsApp profissional', value: '+55 (00) 00000-0000', href: 'https://wa.me/5500000000000', icon: MessageCircle },
  { label: 'Localização', value: 'Brasil', href: '#contato', icon: MapPin },
];

export function Contact() {
  return (
    <section id="contato" className="section pb-16">
      <div className="container">
        <SectionHeading
          eyebrow="Contato"
          title="Vamos construir algo extraordinário juntos?"
          description="Aberto para oportunidades, projetos, colaborações técnicas e conversas sobre engenharia de software com impacto real."
        />
        <motion.div className="mx-auto max-w-5xl" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <div className="grid gap-4 md:grid-cols-2">
            {contacts.map((contact) => {
              const Icon = contact.icon;
              return (
                <a key={contact.label} href={contact.href} className="rounded-lg border border-white/10 bg-white/[0.04] p-5 transition hover:border-cyan-300/40 hover:bg-cyan-300/10" target={contact.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                  <Icon className="text-cyanx" size={22} />
                  <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">{contact.label}</p>
                  <p className="mt-2 font-medium text-white">{contact.value}</p>
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
