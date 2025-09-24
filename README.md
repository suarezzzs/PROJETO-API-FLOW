 # Arquitetura do Projeto: API de Podcasts

 Este documento detalha a arquitetura da API de Podcasts, explicando a estrutura de pastas, o fluxo de uma requisição e as responsabilidades de cada camada da aplicação.

 ## Visão Geral

 A aplicação é uma API RESTful construída com Node.js e TypeScript, sem o uso de frameworks externos (como Express ou Fastify). Ela serve para listar e filtrar episódios de podcasts a partir de um arquivo JSON local.

 A arquitetura segue um padrão em camadas (Controllers, Services, Repositories) para separar as responsabilidades e facilitar a manutenção.

 ## Estrutura de Pastas

 ```
 src/
 ├── app.ts                 # Ponto de entrada da aplicação, roteamento principal.
 ├── server.ts              # Criação e inicialização do servidor HTTP.
 ├── controllers/           # Camada responsável por receber requisições e enviar respostas.
 │   └── podcasts-controller.ts
 ├── services/              # Camada de regras de negócio.
 │   ├── list-episodes-service.ts
 │   └── filter-episodes-service.ts
 ├── repositories/          # Camada de acesso a dados.
 │   ├── podcasts-repository.ts
 │   └── podcast.json       # "Banco de dados" em arquivo.
 ├── models/                # Definição dos tipos e interfaces.
 │   └── podcast-model.ts
 ├── routes/                # Enum com as rotas da API.
 │   └── routes.ts
 └── utils/                 # Utilitários como Enums de status HTTP e métodos.
     ├── content-type.ts
     ├── http-methods.ts
     └── status-code.ts
 ```

 ## Fluxo de uma Requisição

 1.  **`server.ts`**: O servidor HTTP é iniciado e escuta por requisições na porta definida. Cada requisição recebida é passada para a função `app`.
 2.  **`app.ts`**: Atua como um roteador simples. Ele analisa a URL e o método HTTP da requisição.
 3.  Com base na rota e no método, ele invoca a função correspondente no `podcasts-controller.ts` (ex: `getListEpisodes` ou `getFilterEpisodes`).
 4.  **`podcasts-controller.ts`**: A função do controller orquestra a operação. Ela chama o serviço apropriado para obter os dados.
 5.  **`*-service.ts`**: O serviço contém a lógica de negócio. No caso do `serviceFilterEpisodes`, ele extrai o parâmetro de busca da URL e chama o repositório com esse filtro.
 6.  **`podcasts-repository.ts`**: O repositório é a única camada que sabe como e onde os dados estão armazenados. Ele lê o arquivo `podcast.json`, filtra os dados (se um filtro for fornecido) e os retorna para o serviço.
 7.  O fluxo de retorno acontece: o serviço devolve os dados ao controller.
 8.  O controller formata a resposta HTTP (define o `status code` para 200, o `Content-Type` para `application/json`) e envia os dados como uma string JSON no corpo da resposta.
 9.  Em caso de erro em qualquer camada, o bloco `catch` no controller captura a exceção e envia uma resposta de erro com status 500.

 ## Camadas da Aplicação

 ### 1. Camada de Controller (`controllers`)

 -   **Responsabilidade**: Gerenciar o ciclo de vida da requisição HTTP.
 -   Recebe os objetos `request` e `response`.
 -   Chama os serviços para executar a lógica de negócio.
 -   Formata e envia a resposta HTTP (sucesso ou erro).
 -   Não contém regras de negócio.

 ### 2. Camada de Serviço (`services`)

 -   **Responsabilidade**: Orquestrar e executar as regras de negócio.
 -   É chamada pelos controllers.
 -   Pode chamar um ou mais repositórios para obter ou persistir dados.
 -   Processa os dados (ex: extrair parâmetros, validar).

 ### 3. Camada de Repositório (`repositories`)

 -   **Responsabilidade**: Abstrair o acesso aos dados.
 -   É a única camada que interage diretamente com a fonte de dados (neste caso, o `podcast.json`).
 -   Expõe métodos para ler e filtrar os dados (ex: `repositoryPodcast`).

 ## Pontos de Melhoria

 -   **Roteamento**: O roteador em `app.ts` é baseado em `if/else`. Para aplicações maiores, a adoção de um framework como **Express** ou **Fastify** simplificaria o roteamento e adicionaria mais funcionalidades, como middlewares.
 -   **Acesso a Dados Síncrono**: O `podcasts-repository.ts` usa `fs.readFileSync`, que é uma operação síncrona e bloqueante. Isso pode impactar a performance sob alta carga. O ideal seria usar a versão assíncrona `fs.promises.readFile`.
 -   **Validação de Entrada**: Não há validação para os parâmetros de consulta. Uma biblioteca como **Zod** ou **Joi** poderia ser usada para garantir que os dados de entrada (como o parâmetro `p`) estão no formato esperado.
