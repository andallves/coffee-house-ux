<h1 align="center" >Coffee House</h1>

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Bootstrap](https://img.shields.io/badge/bootstrap-%238511FA.svg?style=for-the-badge&logo=bootstrap&logoColor=white)


**Descrição:** Uma breve introdução ao projeto, o propósito e as principais funcionalidades. 

> "Este é um projeto de um menu de uma cafeteteria onde os usuários podem visualizar produtos, adicionar itens ao carrinho e finalizar pedidos. Utilizamos React com TypeScript para a interface, Easy-Peasy para gerenciar o estado global e Axios para requisições à API."

## 📎 Índice
2. [Tecnologias Utilizadas](#tecnologias-utilizadas)
3. [Pré-requisitos](#pré-requisitos)
4. [Instalação](#instalacao)
5. [Uso](#uso)
6. [Estrutura do Projeto](#estrutura-do-projeto)
7. [Funcionalidades](#funcinalidades)
8. [Licença](#licenca)

## 💻 Tecnologias Utilizadas
- **React**: Biblioteca para construção de interfaces de usuário.
- **TypeScript:** Superset de JavaScript que adiciona tipagem estática.
- **SweetAlert2:** Biblioteca para tratamento de respostas ao usuário.
- **Easy-Peasy:** Biblioteca para gerenciamento de estado global, simplificando a estrutura e ações.
- **Axios:** Cliente HTTP para realizar requisições à API.
## 📃 Pré-requisitos
Antes de começar, você vai precisar ter as seguintes ferramentas instaladas:

- Node.js (versão mínima recomendada: 20.x)
- npm ou yarn (gerenciador de pacotes)
## 🔧 Instalação
1. Clone o repositório:

```bash
  git clone https://github.com/andallves/coffee-house-ux.git
  cd coffee-house-ux
```
2. Instale as dependências do projeto:

```bash
  npm install
```
ou, se estiver usando yarn: 

```bash
  yarn install
```
## Uso
1. Executar o projeto em desenvolvimento:

```bash
npm run dev
```
O projeto estará disponível em http://localhost:5173.

2. Rodar os testes unitários (Vitest + Testing Library):

```bash
npm test
```

3. Build para produção:

```bash
npm run build
```
Os arquivos de build ficam na pasta `dist`.

### Enviando pedidos para uma API
Por padrão o envio do pedido é simulado. Para enviar a uma API real, crie um arquivo `.env` (veja o `.env.example`)
com a URL base; o pedido é enviado com `POST /orders`:

```bash
VITE_API_URL=https://sua-api.com
```

## 💠 Estrutura do Projeto
Aqui está uma visão geral da estrutura do projeto, com uma breve descrição das pastas e arquivos principais.

```bash
.
├── public              # Recursos
│   ├── img             # Imagens
├── src                 # Código-fonte principal
│   ├── assets          # Imagens e recursos estáticos
│   ├── components      # Componentes React reutilizáveis
│   ├── data            # Dados mocados do projeto
│   ├── services        # Chamadas HTTP (envio do pedido)
│   ├── store           # Configuração do Easy-Peasy para gerenciamento de estado
│   ├── template        # Componentes relacionado ao template da tela
│   ├── test            # Configuração e utilitários dos testes
│   ├── types           # Contem os types
│   ├── utils           # Regras do pedido (quantidade, totais, formatação) e avisos
│   └── App.tsx         # Componente raiz do aplicativo
├── README.md           # Documentação do projeto
└── package.json        # Configurações do projeto e dependências
```

### Principais Pastas
- **components:** Contém todos os componentes da interface, organizados por funcionalidade.
- **store:** Contém a configuração da biblioteca Easy-Peasy, onde são definidas as ações e o estado global.
- **services:** Configuração de chamadas de API com Axios, incluindo interceptors se necessários.
- **models:** Definição dos tipos TypeScript para objetos usados no projeto.

### Funcionalidades
- **Listagem de Produtos:** Mostra o cardápio com preços em reais.
- **Carrinho de Compras:** Adiciona produtos (até 10 unidades por item), altera quantidades, remove itens e calcula o total. O carrinho continua salvo se a página for recarregada.
- **Finalização de Pedido:** Pede confirmação, envia o pedido e só esvazia o carrinho se o envio der certo.
- **Gerenciamento de Estado com Easy-Peasy:** Controle centralizado do estado global.
- **Chamadas de API com Axios:** Conexão com backend usando HTTP requests.


## 🪪 Licença
Este projeto é licenciado sob a licença MIT. Para mais detalhes, consulte o arquivo LICENSE.

## 👨🏽‍💻 Author
<table>
  <tr>
    <td align="center">
      <a href="#">
        <img src="https://avatars.githubusercontent.com/u/37510133?v=4" width="100px;" alt="Andre Alves Profile Picture"/><br>
        <sub>
          <b>Andre Alves Pereira</b>
        </sub>
      </a>
    </td>
</table>
