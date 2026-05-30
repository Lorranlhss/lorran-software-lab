import { Github, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 py-10">
      <div className="container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold text-white">Lorran Software Lab</p>
          <p className="mt-2 text-sm text-slate-400">Código limpo, arquitetura sólida e visão real de produto.</p>
          <p className="mt-2 text-sm text-slate-500">© {year} Lorran Henrique da Silva e Silva. Todos os direitos reservados.</p>
        </div>
        <div className="flex gap-3">
          {[
            { label: 'GitHub', href: 'https://github.com/placeholder', icon: Github },
            { label: 'LinkedIn', href: 'https://linkedin.com/in/placeholder', icon: Linkedin },
            { label: 'E-mail', href: 'mailto:email@placeholder.com', icon: Mail },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <a key={item.label} href={item.href} className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200 transition hover:border-cyan-300/40 hover:text-cyanx" aria-label={item.label} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <Icon size={19} />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
