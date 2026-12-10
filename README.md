# Suprimentos — Gestão Cultural (v0.1)

Primeira versão do módulo de suprimentos. Nesta versão funciona o **cadastro de produtos com geração de part number**; os demais módulos abrem o aviso "Em breve".

## Rodar

```bash
npm install
npm run dev
```

Abra http://localhost:3000

Logo: coloque o arquivo em `public/logo.png` (sem ele, aparece o nome em texto).

## Part number

`PREFIXO + GRUPO DE DESPESA + GRUPO DE ORÇAMENTO - SEQUENCIAL` → ex.: `GCM1103-1`

- Prefixo fixo `GC` (Gestão Cultural) — `lib/partNumber.ts`
- Sequencial contado por combinação de prefixo + despesa + orçamento
- O part number não muda depois de gerado; para mudar de grupo, inative e cadastre de novo
- Descrição duplicada (ignorando acento, caixa e espaços) é bloqueada

## Banco

- **Agora:** banco local no navegador (localStorage) — `lib/db.ts`. Os dados ficam só no navegador de quem usa. "Restaurar dados de exemplo" na lista de produtos zera tudo.
- **Depois:** `supabase/schema.sql` já tem as tabelas e a função `criar_produto` que gera o part number com trava no servidor. Na migração, troque o corpo das funções de `lib/db.ts` por chamadas ao Supabase; as telas não mudam.

Os grupos de orçamento e unidades em `lib/seed.ts` são exemplos — confirmar os códigos reais com o corporativo.

## Estrutura

```
app/page.tsx                       página inicial (template)
app/cadastros/page.tsx             hub de cadastros
app/cadastros/produtos/page.tsx    lista de produtos
app/cadastros/produtos/novo/...    formulário + geração do part number
components/Shell.tsx               topo + menu lateral
components/EmBreve.tsx             popup "Em breve"
lib/db.ts                          camada de dados (local → Supabase)
lib/partNumber.ts                  regra do part number
lib/seed.ts                        dados de exemplo
supabase/schema.sql                esquema para o Supabase
```
