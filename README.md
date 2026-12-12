# Site Gampel

Site institucional da Gampel. Tecnologia, criatividade e soluções.

Publicado em: https://gampelsociedade.github.io/Site-Gampel/

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | A página do site |
| `assets/css/estilo.css` | Estilos do site |
| `assets/js/gampel.js` | Contatos (WhatsApp, Instagram, e-mail) e comportamentos da página |
| `assets/img/` | Logo, ícones e artes do mascote |

## Configurar os contatos

Abra `assets/js/gampel.js` e preencha:

```js
whatsapp: '5511950442052',  // 55 + DDD + número, só dígitos
instagram: 'seu_usuario',   // sem @ (vazio = esconde os links)
email: 'contato@...',       // vazio = esconde
```

## Atualizou o CSS, o JS ou uma imagem e o navegador não mostrou?

Os arquivos são chamados com `?v=` no final (ex.: `estilo.css?v=6`). Ao trocar algum deles, aumente esse número no `index.html` para o navegador baixar a versão nova. Ou aperte Ctrl+F5.

## Publicar no GitHub Pages

1. Envie os arquivos para o branch `main` do repositório.
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
4. Em alguns minutos o site fica disponível no endereço acima. Cada novo envio para o `main` atualiza o site.
