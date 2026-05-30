# Lorran Software Lab

Portfólio profissional de **Lorran Henrique da Silva e Silva**, desenvolvido com React, Vite, TypeScript, TailwindCSS, Framer Motion e Lucide React.

O projeto apresenta uma experiência premium, responsiva e pronta para publicação no GitHub Pages, Vercel ou Netlify.

## Preview do site

![Preview do portfolio](src/assets/hero-lorran-software-lab.png)

## Tecnologias usadas

- React
- Vite
- TypeScript
- TailwindCSS
- Framer Motion
- Lucide React
- HTML semântico
- SEO básico
- Design responsivo

## Estrutura de pastas

```txt
src/
  assets/
  components/
    Header.tsx
    Hero.tsx
    About.tsx
    Skills.tsx
    Projects.tsx
    Experience.tsx
    Education.tsx
    Architecture.tsx
    Teaching.tsx
    Contact.tsx
    Footer.tsx
    ProjectCard.tsx
    SkillCard.tsx
  data/
    projects.ts
    skills.ts
    experiences.ts
  styles/
    globals.css
  App.tsx
  main.tsx
```

## Como instalar

```bash
npm install
```

## Como rodar localmente

```bash
npm run dev
```

Depois acesse o endereço exibido no terminal, normalmente:

```bash
http://localhost:5173
```

## Como fazer build

```bash
npm run build
```

O resultado final ficará na pasta `dist/`.

## Como publicar

### GitHub Pages

1. Suba o projeto para um repositório no GitHub.
2. Instale o pacote de deploy:

```bash
npm install -D gh-pages
```

3. Adicione os scripts abaixo no `package.json`:

```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

4. Rode:

```bash
npm run deploy
```

### Vercel

1. Importe o repositório na Vercel.
2. Framework: `Vite`.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Publique.

### Netlify

1. Importe o repositório na Netlify.
2. Build command: `npm run build`.
3. Publish directory: `dist`.
4. Publique.

## Personalização

Atualize os placeholders em:

- `src/data/projects.ts`
- `src/components/Contact.tsx`
- `src/components/Footer.tsx`
- `src/components/Hero.tsx`

Substitua links de GitHub, LinkedIn, e-mail, WhatsApp e demonstrações pelos dados reais.

## Autor

**Lorran Henrique da Silva e Silva**

Software Engineer | Full Stack Developer | Android Developer | IT Infrastructure Specialist

## Contato

- GitHub: `https://github.com/placeholder`
- LinkedIn: `https://linkedin.com/in/placeholder`
- E-mail: `email@placeholder.com`
- WhatsApp profissional: `+55 (00) 00000-0000`
- Localização: Brasil

## Licença

Este projeto está disponível sob a licença MIT. Ajuste o arquivo de licença conforme a necessidade do repositório.
