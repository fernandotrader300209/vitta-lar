VITTALAR — PROJETO INICIAL

REQUISITOS
- Windows 10/11
- Node.js LTS (20.9 ou superior; prefira a versão LTS atual)
- Visual Studio Code

1) EXTRAIA O ZIP para uma pasta simples, por exemplo:
   C:\Projetos\vittalar

2) Abra essa pasta no Visual Studio Code.

3) No VS Code, abra Terminal > New Terminal.
 
4) Execute:
   npm install

5) Depois execute:
   npm run dev

6) Abra no navegador:
   http://localhost:3000

SUPABASE
1) Crie um projeto gratuito em https://supabase.com
2) Abra SQL Editor > New query.
3) Copie e execute o conteúdo de supabase/schema.sql.
4) Vá em Project Settings > API.
5) Copie Project URL e a chave publishable/anon pública.
6) Na raiz do projeto, copie .env.example para .env.local.
7) Preencha NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY.
8) Reinicie o servidor (Ctrl+C e npm run dev).

IMPORTANTE
- Nunca coloque a service_role/secret key em código do navegador ou em NEXT_PUBLIC_.
- Este pacote é um protótipo visual e uma base inicial. O formulário de busca ainda não consulta o banco.
- O cadastro de imóveis, autenticação, upload e aprovação administrativa precisam ser implementados e testados antes de uso real.
- Não cadastre documentos pessoais reais durante os testes.
- O SQL cria imóveis como pending por padrão; anúncios só ficam públicos quando aprovados e alterados para published por um administrador.

PUBLICAÇÃO
- Para publicar, envie o projeto a um repositório GitHub e conecte-o ao Netlify.
- Configure as mesmas variáveis NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY no painel do Netlify.
- O domínio gratuito será um subdomínio netlify.app. Domínio próprio normalmente é pago.
