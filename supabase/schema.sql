-- Esquema para a migração do banco local para o Supabase (Postgres).
-- Rode no SQL Editor do Supabase quando for sair do banco local.

create table grupo_despesa (
  codigo text primary key check (char_length(codigo) = 1),
  nome   text not null
);

create table grupo_orcamento (
  codigo         text primary key,
  descricao      text not null,
  grupo_despesa  text not null references grupo_despesa(codigo),
  ativo          boolean not null default true
);

create table unidade_medida (
  sigla     text primary key,
  descricao text not null
);

-- Classificação do produto; não entra no part number
create table grupo_produto (
  codigo text primary key,
  nome   text not null
);

create table produto (
  id              uuid primary key default gen_random_uuid(),
  part_number     text not null unique,
  prefixo         text not null default 'GC',
  grupo_despesa   text not null references grupo_despesa(codigo),
  grupo_orcamento text not null references grupo_orcamento(codigo),
  sequencial      integer not null,
  descricao       text not null,
  unidade         text not null references unidade_medida(sigla),
  grupo_produto   text references grupo_produto(codigo), -- obrigatório no app; nulo só em cadastros antigos
  imagem_url      text, -- caminho da foto no Supabase Storage (bucket "produtos")
  observacao      text,
  ativo           boolean not null default true,
  criado_em       timestamptz not null default now(),
  criado_por      uuid references auth.users(id),
  unique (prefixo, grupo_despesa, grupo_orcamento, sequencial)
);

-- Impede duas descrições iguais ativas (ignora caixa e espaços)
create unique index produto_descricao_ativa_uk
  on produto (lower(regexp_replace(trim(descricao), '\s+', ' ', 'g')))
  where ativo;

-- Gera o part number no servidor, com trava, para não repetir sequencial
create or replace function criar_produto(
  p_descricao text, p_unidade text, p_grupo_despesa text, p_grupo_orcamento text,
  p_observacao text default null, p_prefixo text default 'GC',
  p_grupo_produto text default null, p_imagem_url text default null
) returns produto
language plpgsql security definer as $$
declare
  v_seq int;
  v_novo produto;
begin
  perform pg_advisory_xact_lock(hashtext(p_prefixo || p_grupo_despesa || p_grupo_orcamento));

  select coalesce(max(sequencial), 0) + 1 into v_seq
    from produto
   where prefixo = p_prefixo and grupo_despesa = p_grupo_despesa and grupo_orcamento = p_grupo_orcamento;

  insert into produto (part_number, prefixo, grupo_despesa, grupo_orcamento, sequencial,
                       descricao, unidade, grupo_produto, imagem_url, observacao, criado_por)
  values (p_prefixo || p_grupo_despesa || p_grupo_orcamento || '-' || v_seq,
          p_prefixo, p_grupo_despesa, p_grupo_orcamento, v_seq,
          trim(p_descricao), p_unidade, p_grupo_produto, p_imagem_url, p_observacao, auth.uid())
  returning * into v_novo;

  return v_novo;
end $$;

-- Dados iniciais
insert into grupo_despesa values ('M', 'Material'), ('S', 'Serviço'), ('O', 'Outros');
insert into grupo_produto values
  ('ALI','Alimentação'),('COP','Copa & Cozinha'),('EPI','EPIs'),('ESC','Escritório e papelaria'),
  ('LIM','Limpeza e higiene'),('MAN','Manutenção e ferramentas'),('TEC','Informática e eletrônicos'),
  ('SRV','Serviços'),('OUT','Outros');
insert into unidade_medida values
  ('UN','Unidade'),('PCT','Pacote'),('CX','Caixa'),('RM','Resma'),('KG','Quilograma'),
  ('L','Litro'),('PAR','Par'),('GL','Galão'),('SV','Serviço');
insert into grupo_orcamento (codigo, descricao, grupo_despesa) values
  ('1101','Material de escritório','M'),('1102','Limpeza e higiene','M'),
  ('1103','Copa e cozinha','M'),('1104','EPI e segurança','M'),('1105','Manutenção predial','M'),
  ('2101','Manutenção e reparos','S'),('2102','Transporte e frete','S'),
  ('2103','Eventos e produção cultural','S'),('3101','Despesas diversas','O');

-- ---------- Usuários ----------
create table unidade (
  codigo text primary key,
  nome   text not null
);

create table usuario (
  id         uuid primary key default gen_random_uuid(),
  auth_id    uuid unique references auth.users(id),  -- vínculo com o login do Supabase
  nome       text not null,
  email      text not null unique,
  matricula  text,
  unidade    text not null references unidade(codigo),
  perfis     text[] not null check (
               array_length(perfis, 1) > 0 and
               perfis <@ array['SOLICITANTE','APROVADOR','COMPRADOR','RECEBEDOR','ADMIN']),
  ativo      boolean not null default true,
  criado_em  timestamptz not null default now()
);

insert into unidade values
  ('CORP','Corporativo'),('EC01','Equipamento cultural 01'),('EC02','Equipamento cultural 02'),
  ('EC03','Equipamento cultural 03'),('EC04','Equipamento cultural 04');
