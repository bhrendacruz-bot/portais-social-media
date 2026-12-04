# Portais de aprovação · Social Media

Cada pasta é um site publicado na Vercel (`<pasta>.vercel.app`).

- `*-portalsm`: portais de aprovação de social media (pautas, copies, artes e vídeos do mês).
- `*-portalcopy`: portais de aprovação de copy.
- `portais-notifica`: função que avisa no Google Chat quando o cliente mexe no portal.

## Como usar

- **Link do cliente:** `https://<pasta>.vercel.app`. O cliente aprova, pede ajuste ou comenta em cada post.
- **Link adm (só equipe):** o mesmo endereço com `?adm=<token>`. Nunca enviar ao cliente.
  - Aprovação interna de pautas, copies e artes antes de o cliente ver.
  - **⇪ Subir em massa:** cole o link de uma pasta do Drive (compartilhada com quem tem o link) com a data do post no nome do arquivo ou da pasta. O portal pega a versão mais recente de cada arte. Os criativos ficam na barra azul "🔒 aprovação interna" e, ao aprovar, vão automaticamente para o portal do cliente.
- Status, comentários e posts novos ficam no Supabase, então não precisam de novo deploy.

## Publicar uma alteração

Dentro da pasta do portal: `vercel deploy --prod --yes`. Antes, confira se o endereço `<pasta>.vercel.app` pertence ao projeto de mesmo nome.

⚠️ Repositório público: não coloque senhas, chaves privadas nem dados pessoais de clientes aqui.
