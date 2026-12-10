# Suprimentos — Gestão Cultural (v0.1)

Primeira versão do módulo de suprimentos. Nesta versão funcionam o **cadastro de produtos com geração de part number** e o **cadastro de usuários e perfis**; os demais módulos abrem o aviso "Em breve".

## Rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000

Logo: `public/logo.webp` (logo oficial do Grupo Energisa).

## Part number

`PREFIXO + GRUPO DE DESPESA + GRUPO DE ORÇAMENTO - SEQUENCIAL` → ex.: `GCM1103-1`

- Prefixo fixo `GC` (Gestão Cultural) — `lib/partNumber.ts`
- Sequencial contado por combinação de prefixo + despesa + orçamento
- O part number não muda depois de gerado; para mudar de grupo, inative e cadastre de novo
- Descrição duplicada (ignorando acento, caixa e espaços) é bloqueada
- **Grupo de produto** (EPIs, Alimentação, Copa & Cozinha…) é obrigatório, mas só detalha o cadastro: não entra no part number

## Foto do produto

- Inserida/removida no cadastro novo e na ficha do produto (clique na foto ou no part number na lista)
- A imagem é reduzida para no máx. 480 px e salva como JPEG; no banco local ocupa espaço do navegador (poucos MB no total)
- Fotos dos produtos de exemplo: `public/produtos/` (Wikimedia Commons, créditos em `public/produtos/CREDITOS.md`)
- No Supabase, a coluna `imagem_url` deve apontar para o Storage (bucket `produtos`)

## Banco

- **Agora:** banco local no navegador (localStorage) — `lib/db.ts`. Os dados ficam só no navegador de quem usa. "Restaurar dados de exemplo" na lista de produtos zera tudo.
- **Depois:** `supabase/schema.sql` já tem as tabelas e a função `criar_produto` que gera o part number com trava no servidor. Na migração, troque o corpo das funções de `lib/db.ts` por chamadas ao Supabase; as telas não mudam.

Os grupos de orçamento, grupos de produto e unidades em `lib/seed.ts` são exemplos — confirmar os códigos reais com o corporativo.

## Estrutura

```
app/page.tsx                       página inicial (template)
app/cadastros/page.tsx             hub de cadastros
app/cadastros/produtos/page.tsx    lista de produtos
app/cadastros/produtos/novo/...    formulário + geração do part number
app/cadastros/produtos/[id]/...    ficha do produto (foto, status)
components/FotoProduto.tsx         foto com Inserir/Remover
app/cadastros/usuarios/...          lista e cadastro de usuários e perfis
components/Shell.tsx               topo + menu lateral
components/EmBreve.tsx             popup "Em breve"
lib/db.ts                          camada de dados (local → Supabase)
lib/partNumber.ts                  regra do part number
lib/seed.ts                        dados de exemplo
supabase/schema.sql                esquema para o Supabase
```
