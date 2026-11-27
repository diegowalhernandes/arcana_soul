# Arcana Soul

Site institucional e comercial da Arcana Soul, em português e inglês. Esta versão é um MVP de apresentação: a interface está completa, e agenda, contato, pagamento e banco ainda não existem.

## Requisitos

- Node.js 22 ou superior
- npm 11

## Executar localmente

```bash
npm install
npm run dev
```

O Vite sobe em `http://localhost:5173`.

Outros comandos:

```bash
npm run build
npm run preview
npm run lint
```

## Configuração

Copie `.env.example` para `.env` apenas se quiser alterar os padrões. O projeto funciona sem esse arquivo.

| Variável | Função |
| --- | --- |
| `VITE_SITE_URL` | URL pública, usada no canonical |
| `VITE_DEFAULT_LOCALE` | `pt-BR` ou `en`, se não houver preferência salva |
| `VITE_PROFESSIONAL_NAME` | Nome público. Vazio até a definição editorial |
| `VITE_PORTRAIT_URL` | Retrato opcional. Vazio mostra o espaço reservado |
| `VITE_CONTACT_EMAIL` | E-mail do botão de contato |
| `VITE_WHATSAPP_E164` | Número com DDI, só dígitos |
| `VITE_INSTAGRAM_URL` | URL `https` do perfil |
| `VITE_PRICE_CURRENCIES` | Moedas exibidas, separadas por vírgula |
| `VITE_API_BASE_URL` | Base da API futura. Vazio usa os adaptadores locais |

Não coloque segredos, chaves ou tokens no frontend. Variáveis `VITE_` ficam visíveis no navegador.

Os preços de real e dólar são cadastrados separadamente em `src/data/services.ts`. O site não converte câmbio.

## Rotas

- `/` início
- `/sobre`
- `/servicos` e `/servicos/:slug`
- `/agendamento`
- `/contato`
- `/blog` e `/blog/:slug`
- `/politicas/privacidade`, `/politicas/termos`, `/politicas/cancelamento`

O idioma não muda a URL. A preferência fica neste navegador.

## O que é real e o que é demonstração

- Catálogo, páginas, idioma, moeda, validação e navegação funcionam no navegador.
- Horários, protocolo de reserva e envio do formulário são simulados. Nada é gravado e nenhum pagamento ocorre.
- Biografia, depoimentos, preços e políticas estão marcados como provisórios. Não há depoimento, credencial ou garantia de resultado inventados.
- Blog e políticas usam `noindex` enquanto forem rascunho.

## Arquitetura

A interface fala com portas em `src/services` (`catalogService`, `bookingService`, `contactService`). Sem `VITE_API_BASE_URL`, elas leem `src/data` e devolvem `source: "simulated"`. Com a URL preenchida, passam a chamar:

- `GET /services`
- `GET /services/:slug`
- `GET /availability?serviceId=&date=`
- `POST /bookings`
- `POST /contact`

Os textos ficam em `src/i18n`. Os fatos do catálogo (duração, modalidade, preço, slug) ficam nos dados. Trocar o idioma não exige duplicar o catálogo.

## Antes de publicar

- Substituir a história da profissional, o retrato e os depoimentos autorizados.
- Confirmar preços, moedas, canais e o idioma falado nos atendimentos.
- Revisar juridicamente privacidade, termos e cancelamento.
- Ligar agenda e pagamento na API, sem implementar cobrança no frontend.
