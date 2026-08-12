# Coopstar Express

Site institucional da **Coopstar Express**, empresa especializada em serviços de moto frete e delivery 24 horas em São Paulo e Grande São Paulo.

O projeto foi desenvolvido utilizando uma stack moderna e de alta performance no ecossistema do React.

## 🚀 Tecnologias Utilizadas

* **React 18** (com TypeScript)
* **Vite** (gerenciador de build ultra-rápido)
* **Tailwind CSS v4** (estilização utilitária de alta performance)
* **Framer Motion** (animações fluidas e interações modernas)
* **Lucide React** (biblioteca de ícones consistentes)
* **Web3Forms API** (integração serverless para envio e captura de leads)

## 🛠️ Configuração e Instalação

### Pré-requisitos
* Node.js instalado (versão 18 ou superior recomendada)
* Gerenciador de pacotes npm (ou similar)

### Instalação das dependências
Na pasta raiz do projeto, execute:
```bash
npm install
```

### Variáveis de Ambiente (`.env`)
O site utiliza o **Web3Forms** para processamento assíncrono dos formulários de contato de leads sem a necessidade de backend local. Para configurar sua chave pública de acesso:

1. Duplique o arquivo `.env.example` para `.env`:
   ```bash
   copy .env.example .env
   ```
2. Abra o arquivo `.env` gerado e insira sua chave pública de acesso do Web3Forms:
   ```env
   VITE_WEB3FORMS_ACCESS_KEY=sua_chave_do_web3forms_aqui
   ```

## 💻 Execução Local

Para iniciar o servidor de desenvolvimento local, execute:
```bash
npm run dev
```
O console exibirá o endereço de acesso, normalmente: [http://localhost:5173/](http://localhost:5173/).

## 📦 Produção e Build

Para gerar o build de produção compilado e otimizado na pasta `dist/`:
```bash
npm run build
```

Para visualizar localmente o build gerado para validação:
```bash
npm run preview
```

---
Desenvolvido com foco em velocidade, otimização de imagens, SEO estruturado (JSON-LD) e responsividade premium.
