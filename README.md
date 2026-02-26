# Museu de Futuros que Nunca Aconteceram

Um museu digital interativo que documenta previsões históricas que falharam, com foco em análise crítica e experiência imersiva.

## 🚀 Tecnologias

- **React 18** - Biblioteca UI
- **Vite** - Build tool e dev server
- **React Router** - Navegação
- **Framer Motion** - Animações
- **Tailwind CSS** - Estilização
- **JavaScript** - Linguagem

## 📦 Instalação

```bash
npm install
```

## 🏃 Executar

```bash
npm run dev
```

O projeto estará disponível em `http://localhost:5173`

## 🏗️ Estrutura do Projeto

```
/src
  /assets          # Recursos estáticos
  /components      
    /layout        # Header, Footer
    /ui            # Button, Card (componentes reutilizáveis)
    /sections      # Seções da landing page
  /pages           # Home, Exhibition
  /data            # exhibitions.js, timeline.js
  /hooks           # useScrollAnimation
  /utils           # Funções utilitárias
  App.jsx          # Componente principal
  main.jsx         # Entry point
  index.css        # Estilos globais
```

## ✨ Funcionalidades

### Landing Page
- **Hero Section** - Headline impactante com background animado
- **Previsões vs Realidade** - Cards interativos com flip animation
- **Linha do Tempo** - Scroll animado por décadas
- **Por Que Erramos** - Explicação de vieses cognitivos
- **Exposições em Destaque** - Grid de exposições completas
- **CTA Final** - Convite para explorar

### Página de Exposição
- Template dinâmico via React Router
- Modo de leitura sequencial
- Modo de comparação lado a lado
- Análise crítica detalhada
- Navegação fluida

## 🎨 Design

- Design escuro sofisticado
- Tipografia elegante (Playfair Display + Inter)
- Microinterações com Framer Motion
- Scroll animations progressivas
- Responsivo mobile-first

## ⚡ Performance

- Lazy loading de páginas
- Code splitting automático
- Componentes otimizados
- Sem re-renderizações desnecessárias

## ♿ Acessibilidade

- Contraste WCAG adequado
- Navegação por teclado
- Semantic HTML
- aria-labels apropriados

## 📱 Responsividade

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Layout fluido e adaptável

## 📝 Conteúdo

3 exposições completas incluídas:
1. O Ano 2000 Segundo os Anos 1950
2. Carros Voadores como Transporte Comum
3. A Extinção Prevista dos Livros Físicos

## 🔧 Build para Produção

```bash
npm run build
```

## 👀 Preview da Build

```bash
npm run preview
```

## 📄 Licença

Projeto educacional - Livre para uso e modificação
