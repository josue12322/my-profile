# Portfólio Josué Santos - Next.js

Este projeto foi migrado de um site estático (HTML/CSS puro) para uma aplicação Next.js (App Router). Mantém o mesmo layout e estilos, agora com uma base moderna em React/Next para facilitar manutenção, evolução e deploy.

## 🚀 Características

- **Design Moderno**: Interface limpa e profissional com gradientes e animações CSS
- **Responsivo**: Totalmente adaptado para desktop, tablet e mobile
- **Animações Suaves**: Efeitos de hover e transições CSS
- **Estrutura Simples**: Código organizado com App Router (apenas um arquivo de página) e CSS global reutilizado

## 📁 Estrutura do Projeto

```
josue-portfolio-html-css/
├── app/
│   ├── layout.js       # Layout raiz com metadados e links globais (Font Awesome)
│   ├── page.js         # Página principal (conteúdo do antigo index.html)
│   └── globals.css     # Importa style.css para estilos globais
├── style.css           # Estilos originais preservados
├── package.json        # Scripts e dependências do Next.js/React
├── next.config.js      # Configuração do Next.js
└── README.md           # Este arquivo
```

## 🛠️ Tecnologias Utilizadas

- **Next.js 14 (App Router)** - Framework React com renderização moderna
- **React 18** - Biblioteca UI
- **CSS3** - Estilização e responsividade (reuso do style.css)
- **Font Awesome (CDN)** - Ícones sociais e decorativos

## 🚀 Como Executar

### Pré-requisitos
- Um navegador web moderno (Chrome, Firefox, Edge, Safari, etc.)

### Instalação e Execução

1. **Clone ou baixe o projeto**
   ```bash
   git clone <URL_DO_REPOSITORIO>
   cd josue-portfolio-html-css
   ```

2. **Instale as dependências**
   ```bash
   npm install
   # ou
   pnpm install
   # ou
   yarn
   ```

3. **Ambiente de desenvolvimento**
   ```bash
   npm run dev
   ```
   Acesse: http://localhost:3000

4. **Build de produção**
   ```bash
   npm run build
   npm start
   ```

## 🎨 Personalização

### 1. Informações Pessoais

Edite o arquivo `app/page.js` para personalizar com suas informações:

**Header**
```html
<div class="logo">&lt;Seu Nome/&gt;</div>
<div class="subtitle">Sua Profissão</div>
```

**Seção Hero**
```html
<h1>Olá <span class="wave">👋</span>, meu nome é <span class="highlight">Seu Nome</span></h1>
<p class="tagline">e sua frase de impacto profissional.</p>
<p class="description">
    Sua descrição profissional detalhada. Fale sobre sua especialidade,
    experiência e principais tecnologias que domina.
</p>
```

### 2. Tech Stack

Edite os itens da seção `<section id="tech-stack">` no `app/page.js`: 

```html
<div class="tech-item">
    <span class="icon">☕</span>
    <h3>Java</h3>
    <p>Linguagem principal para desenvolvimento backend</p>
</div>
<!-- Adicione ou remova itens conforme suas tecnologias -->
```

### 3. Experiência Profissional

Modifique os blocos `.experience-item` na seção `<section class="experience">` no `app/page.js`: 

```html
<div class="experience-item">
    <h3>Seu Cargo</h3>
    <h4>Nome da Empresa</h4>
    <p class="details"><i class="far fa-calendar-alt"></i> Período <i class="fas fa-map-marker-alt"></i> Localização</p>
    <p class="description">
        Descreva suas principais responsabilidades e conquistas nesta posição.
    </p>
    <div class="technologies">
        <span>Tecnologia 1</span><span>Tecnologia 2</span>
    </div>
</div>
<!-- Adicione ou remova experiências -->
```

### 4. Projetos

Atualize os blocos `.project-item` na seção `<section class="projects">` no `app/page.js`: 

```html
<div class="project-item">
    <h3>Nome do Projeto</h3>
    <p class="description">
        Descrição detalhada do projeto. Explique o problema que resolve,
        as tecnologias utilizadas e os resultados obtidos.
    </p>
    <div class="technologies">
        <span>Tecnologia 1</span><span>Tecnologia 2</span>
    </div>
</div>
<!-- Adicione ou remova projetos -->
```

### 5. Links Sociais

Atualize os links nos elementos `<a>` do `header` e `footer` no `app/page.js`: 

```html
<a href="https://linkedin.com/in/seu-perfil" target="_blank"><i class="fab fa-linkedin"></i></a>
<a href="https://github.com/seu-usuario" target="_blank"><i class="fab fa-github"></i></a>
<a href="mailto:seu-email@email.com"><i class="fas fa-envelope"></i></a>
```

### 6. Cores e Estilos

As cores e estilos podem ser alterados no arquivo `style.css`. Procure por variáveis CSS ou classes específicas para modificá-las.

```css
/* Exemplo: Alterar cor de destaque */
.highlight {
    color: #ff6347; /* Tomato, por exemplo */
}

/* Exemplo: Alterar cor de fundo */
body {
    background-color: #2d3748;
}
```

## 📱 Responsividade

O projeto é totalmente responsivo com media queries definidas no `style.css` para garantir a adaptação em diferentes tamanhos de tela.

## 🚀 Deploy

Recomendado usar a Vercel para Next.js:

- **Vercel**: Importe o repositório e faça o deploy (zero config para Next.js).
- **Outros**: Docker ou qualquer host Node.js rodando `npm run start` após `npm run build`.

## 📄 Licença

Este projeto está sob a licença MIT. Sinta-se livre para usar e modificar conforme necessário.

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir melhorias
- Enviar pull requests

---

**Desenvolvido com ❤️ e HTML/CSS**


Dark mode
- Um botão de alternância de tema foi adicionado no header (ícone lua/sol).
- Preferência é persistida em localStorage e respeita prefers-color-scheme do sistema.
- As variáveis de tema mudam via atributo data-theme no elemento root.

Como funciona (HTML estático):
- index.html injeta um pequeno script que define o tema inicial e alterna ao clicar no botão.

Next.js (app/page.js):
- O botão agora funciona no Next.js também. page.js foi convertido para Client Component e inicializa o tema no carregamento, alternando via clique e persistindo em localStorage.
