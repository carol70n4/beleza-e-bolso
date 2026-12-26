# Beleza & Bolso

**Beleza que cabe no seu bolso.**

Projeto de uma loja virtual de cosméticos desenvolvido com HTML, CSS e JavaScript. A proposta é apresentar uma experiência de navegação simples, intuitiva e responsiva, reunindo catálogo de produtos, páginas de detalhes, carrinho de compras e conteúdo editorial.

---

## Sobre o projeto

A **Beleza & Bolso** é um projeto de interface web inspirado no comércio eletrônico de produtos de beleza e cuidados pessoais.

Sua proposta é representar uma loja virtual com identidade visual delicada, navegação intuitiva e apresentação organizada dos produtos, priorizando a experiência do usuário e a adaptação a diferentes dispositivos.

O projeto contempla diferentes páginas e elementos comuns a uma plataforma de e-commerce, servindo como base para futuras melhorias e implementações.

## Funcionalidades e páginas

O projeto possui as seguintes páginas:

| Página | Descrição |
|---|---|
| Início | Apresentação da loja, produtos em destaque e conteúdo editorial. |
| Catálogo | Exibição dos produtos e opções de filtragem visual. |
| Produto | Página de detalhes de um produto. |
| Carrinho | Interface de visualização e gerenciamento visual dos itens. |
| Checkout | Apresentação das etapas de finalização de compra. |
| Sobre | Apresentação da proposta e identidade da marca. |
| Blog | Área de conteúdo com dicas, tutoriais e novidades. |
| Contato | Formulário de contato e perguntas frequentes. |

### Recursos de interface

- Navegação entre páginas.
- Layout responsivo para diferentes tamanhos de tela.
- Menu de navegação adaptado para dispositivos móveis.
- Cards de produtos.
- Elementos visuais de favoritos.
- Indicadores e notificações de interação.
- Animações e efeitos de transição.
- Elementos de interface para carrinho e checkout.

> **Nota:** o projeto está em estágio de protótipo front-end. Algumas interações são demonstrativas e não representam operações comerciais reais. Ainda não há integração com backend, banco de dados, sistema de pagamento ou processamento efetivo de pedidos.

---

## Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| HTML5 | Estrutura e organização das páginas. |
| CSS3 | Estilização, identidade visual e responsividade. |
| JavaScript | Interações e comportamentos da interface. |
| Python | Servidor HTTP local para execução do projeto. |
| Playwright | Automação de testes de interface. |

### Tipografia

O projeto utiliza as fontes:

- **Playfair Display:** títulos e elementos de destaque.
- **Poppins:** botões e elementos de interface.
- **Inter:** textos e conteúdos gerais.

As fontes são disponibilizadas pelo Google Fonts.

---

## Identidade visual

A identidade visual foi desenvolvida com inspiração na estética *Peony Glow*, utilizando cores suaves e elementos que remetem ao universo da beleza.

A paleta contempla:

- Tons de rosa como cores principais.
- Lavanda e pêssego como cores complementares.
- Verde menta para elementos de destaque.
- Tons neutros para fundos, textos e divisores.

O projeto também utiliza um sistema de design documentado, com tokens de cores, tipografia, espaçamentos, bordas, sombras e componentes.

---

## Estrutura do projeto

```text
beleza-e-bolso/
│
├── index.html
├── catalog.html
├── product.html
├── cart.html
├── checkout.html
├── about.html
├── blog.html
├── contact.html
│
├── assets/
│   ├── css/
│   │   ├── design-tokens.css
│   │   └── style.css
│   │
│   └── js/
│       └── main.js
│
├── docs/
│   ├── copy.md
│   ├── design-system.md
│   └── sitemap.md
│
├── screenshots/
│
├── test_site.py
└── iniciar-site.bat
```

---

## Como executar o projeto

Não é necessário instalar dependências de front-end para visualizar o site.

### Pré-requisitos

- Python 3 instalado.
- Navegador atualizado.

### Opção 1 — Windows

1. Baixe ou clone o repositório.
2. Abra a pasta do projeto.
3. Execute o arquivo `iniciar-site.bat`.
4. O navegador será aberto no endereço:

```text
http://localhost:8000
```

### Opção 2 — Terminal

Na pasta raiz do projeto, execute:

```bash
python -m http.server 8000
```

Em seguida, acesse:

```text
http://localhost:8000
```

Para encerrar o servidor, pressione `Ctrl + C` no terminal.

---

## Testes

O projeto possui um arquivo de testes automatizados:

```text
test_site.py
```

Os testes utilizam Playwright e contemplam verificações de:

- Carregamento das páginas.
- Elementos da página inicial.
- Navegação.
- Catálogo e produtos.
- Carrinho e checkout.
- Página institucional e blog.
- Página de contato.
- Responsividade em dispositivos móveis.
- Elementos do rodapé.

### Preparação do ambiente de testes

Instale o Playwright:

```bash
pip install playwright
```

Instale o navegador Chromium:

```bash
playwright install chromium
```

Execute os testes:

```bash
python test_site.py
```

**Observação:** a existência do arquivo de testes não significa que todos os comportamentos da aplicação estejam validados. As verificações devem ser executadas no ambiente local.

---

## Documentação

O diretório `docs/` reúne materiais complementares do projeto:

- `copy.md`: conteúdo textual e comunicação das páginas.
- `design-system.md`: especificações da identidade visual e dos componentes.
- `sitemap.md`: estrutura de navegação e organização das páginas.

---

## Melhorias futuras

Entre as possibilidades de evolução do projeto estão:

- [ ] Implementar backend e banco de dados.
- [ ] Criar gerenciamento real de produtos e categorias.
- [ ] Implementar carrinho com persistência de dados.
- [ ] Desenvolver autenticação e cadastro de usuários.
- [ ] Implementar filtros funcionais no catálogo.
- [ ] Integrar um sistema de pagamento.
- [ ] Implementar processamento e acompanhamento de pedidos.
- [ ] Integrar formulários a serviços reais.
- [ ] Aprimorar os testes automatizados.
- [ ] Publicar uma versão funcional da aplicação.

---

## Status do projeto

**Em desenvolvimento — Protótipo Front-end.**

O projeto apresenta a estrutura visual e as principais interfaces de uma loja virtual de cosméticos. Sua evolução poderá incorporar funcionalidades de comércio eletrônico e integrações com serviços externos.

---

## Licença

Nenhuma licença foi especificada até o momento.
