# React + Vite

## Integração com a API de usuários

O formulário de cadastro envia `name`, `email`, `password`, `profilePicture`,
`stateId` e `userType` para `POST /api/Users`. A foto selecionada é enviada como
Data URL (Base64). A API atual não salva data de nascimento.

O login envia e-mail e senha para `POST /api/Auth/login`. Em caso de sucesso,
o frontend guarda o token Bearer e os dados básicos da sessão em `sessionStorage`
até o encerramento da aba ou a expiração do token (60 minutos). A senha não é
armazenada. O menu exibe o nome da pessoa autenticada e oferece a opção de sair.

Para desenvolvimento local, inicie o backend com:

```bash
dotnet run --project src/FnBook.API
```

O perfil local usa `https://localhost:62230`. Execute o frontend com `npm run dev`;
o Vite encaminha `/api` para essa URL sem exigir CORS.
Para usar o backend via Docker Compose, defina `VITE_API_PROXY_TARGET=http://localhost:5000`
em `.env.local` antes de iniciar o Vite. Em outro ambiente, defina `VITE_API_URL`
com a URL base da API, sem a barra final; a API precisa permitir CORS quando
frontend e backend estiverem em origens diferentes.
