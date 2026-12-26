# Sitemap — Beleza & Bolso

## Árvore de Navegação

```
/
├── home/                    ← Landing page principal
├── catalog/                 ← Catálogo de produtos
│   └── [category]/          ← Filtro por categoria
├── product/                 ← Detalhe do produto
│   └── [id]/
├── cart/                    ← Carrinho de compras
├── checkout/                ← Finalização da compra
├── about/                   ← Sobre a marca
├── blog/                    ← Blog de dicas
│   └── [post]/
├── contact/                 ← Contato e FAQ
└── account/                 ← Área do usuário
    ├── login/
    ├── register/
    └── orders/
```

## Entidades

| Entidade | Descrição | Campos Principais |
|----------|-----------|-------------------|
| **Product** | Produto cosmético | id, name, description, price, original_price, images[], category, rating, reviews_count, in_stock |
| **Category** | Categoria de produto | id, name, slug, description, image |
| **Cart** | Carrinho de compras | items[], total, shipping_estimated |
| **User** | Usuário/cliente | id, name, email, addresses[] |
| **Order** | Pedido | id, user_id, items[], status, total, created_at |
| **BlogPost** | Post do blog | id, title, content, image, author, published_at, tags[] |
| **Review** | Avaliação do produto | id, product_id, user_name, rating, comment, created_at |

## Navegação

### Header (todas as páginas)
- Logo (home)
- Catálogo (dropdown com categorias)
- Blog
- Sobre
- Contato
- Busca
- Carrinho (com badge de quantidade)
- Minha Conta

### Footer (todas as páginas)
- Sobre nós
- Categorias populares
- Ajuda (FAQ, Frete, Trocas)
- Redes sociais
- Newsletter signup
- Formas de pagamento
