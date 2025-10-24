# LeetCode TypeScript Workspace

Este repositório contém problemas do LeetCode organizados por pastas (easy, medium, hard).

Como usar

- Instale dependências dev:

```
npm install
```

- Rodar um arquivo TypeScript direto (ex.: `easy/twonumbers.ts`):

```
npx ts-node easy/twonumbers.ts
```

- Rodar o arquivo atual pelo VS Code: abra o arquivo `.ts` e use a Task `Run current TypeScript file` ou o Launch config `Debug Current TypeScript File`.

Notas

- Uso o `ts-node` para execução rápida sem compilar. Para produção, rode `npm run build` e execute os arquivos em `dist/`.
