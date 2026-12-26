# Design System — Beleza & Bolso

## Visão Geral

Site e-commerce de cosméticos para mulheres jovens (20-25 anos) com orçamento limitado. Design suave, feminino, intuitivo e detalhado — inspirado na estética "Peony Glow".

---

## Paleta de Cores

### Rosas (Primárias)
| Nome | Hex | Uso |
|------|-----|-----|
| Rosa Bebê | `#FFD6E8` | Fundo de seções, badges suaves |
| Rosa Claro | `#FFB3D1` | Hovers, estados secundários |
| Rosa Peony | `#E8A0BF` | Botões principais, links, destaques |
| Rosa Chá | `#D4789E` | Hover de botões, acentos fortes |
| Rosa Profundo | `#C0507D` | CTAs importantes, destaques especiais |
| Rosa Vinho | `#A04060` | Texto em fundo claro (alternativo) |

### Lavandas e Acentos
| Nome | Hex | Uso |
|------|-----|-----|
| Lavanda Suave | `#D4B8E0` | Cards, hovers leves |
| Dourado Pêssego | `#F5D0A9` | Badges de promoção |
| Verde Menta | `#A8D5BA` | Estoque, frete grátis, sucesso |

### Fundos
| Nome | Hex | Uso |
|------|-----|-----|
| Branco Leite | `#FFF8F5` | Fundo geral |
| Branco Rosa | `#FFF0F5` | Fundo alternativo, seções destacadas |
| Rosa Névoa | `#FFE4EE` | Fundo de hero, banners |

### Neutros
| Nome | Hex | Uso |
|------|-----|-----|
| Branco | `#FFFFFF` | Cards, fundo de modais |
| Cinza Pétala | `#6B5B73` | Texto principal |
| Cinza Claro | `#F5F5F2` | Bordas, divisores |
| Cinza Médio | `#9B9990` | Texto secundário |

---

## Tipografia

### Fontes
- **Display/Headings:** Playfair Display (Bold, 700)
- **UI/Botões:** Poppins (SemiBold, 600)
- **Body:** Inter (Regular, 400)

### Escala
| Elemento | Tamanho | Peso | Line-height |
|----------|---------|------|-------------|
| Hero Headline | 3rem (48px) | Bold | 1.2 |
| Section Headline | 2rem (32px) | Bold | 1.3 |
| Card Title | 1.25rem (20px) | SemiBold | 1.4 |
| Body | 1rem (16px) | Regular | 1.6 |
| Small/Caption | 0.875rem (14px) | Regular | 1.5 |
| Price | 1.5rem (24px) | Bold | 1.2 |

---

## Espaçamento

| Token | Tamanho | Uso |
|-------|---------|-----|
| --space-1 | 4px | Gap mínimo |
| --space-2 | 8px | Padding interno small |
| --space-3 | 12px | Padding interno médio |
| --space-4 | 16px | Padding padrão |
| --space-6 | 24px | Gap entre cards |
| --space-8 | 32px | Seção interna |
| --space-12 | 48px | Seção |
| --space-16 | 64px | Seção grande |
| --space-24 | 96px | Hero/ Footer |

---

## Bordas e Sombras

### Bordas
| Token | Tamanho | Uso |
|-------|---------|-----|
| --radius-sm | 6px | Botões pequenos, inputs |
| --radius-md | 8px | Cards |
| --radius-lg | 12px | Cards grandes, modais |
| --radius-xl | 16px | Hero sections |
| --radius-full | 9999px | Badges, avatares |

### Sombras
| Token | Efeito | Uso |
|-------|--------|-----|
| --shadow-sm | 0 1px 3px rgba(107,91,115,0.1) | Cards em repouso |
| --shadow-md | 0 4px 6px rgba(107,91,115,0.07) | Cards em hover |
| --shadow-lg | 0 10px 15px rgba(107,91,115,0.1) | Dropdowns, modais |
| --shadow-glow | 0 0 20px rgba(232,160,191,0.3) | Destaque especial |

---

## Componentes

### Botões

**Primário**
- Background: `--color-primary`
- Text: `#FFFFFF`
- Border-radius: `--radius-sm`
- Padding: `12px 24px`
- Hover: `--color-primary-hover`
- Shadow: `--shadow-sm`

**Secundário**
- Background: transparente
- Border: 2px solid `--color-primary`
- Text: `--color-primary`
- Hover: background `--color-primary-light`

**Fantasma**
- Background: transparente
- Text: `--color-primary`
- Hover: background `--color-primary-light`

### Cards

- Background: `#FFFFFF`
- Border: 1px solid `--color-border-light`
- Border-radius: `--radius-md`
- Padding: `--space-6`
- Shadow: `--shadow-sm`
- Hover: shadow `--shadow-md`, transform `translateY(-2px)`

### Inputs

- Background: `#FFFFFF`
- Border: 1px solid `--color-border`
- Border-radius: `--radius-sm`
- Padding: `12px 16px`
- Focus: border-color `--color-primary`, shadow `0 0 0 3px rgba(232,160,191,0.2)`

### Badges

- Background: `--color-accent`
- Text: `--color-gray-700`
- Border-radius: `--radius-full`
- Padding: `4px 12px`
- Font-size: `--text-xs`

---

## Layout

### Breakpoints
| Nome | Tamanho | Uso |
|------|---------|-----|
| mobile | < 640px | Smartphones |
| tablet | 640px - 1024px | Tablets |
| desktop | > 1024px | Desktop |

### Container
- Max-width: `1200px`
- Padding: `0 24px` (mobile: `0 16px`)

### Grid
- Gap: `--space-6` (24px)
- Mobile: 1 coluna
- Tablet: 2 colunas
- Desktop: 3-4 colunas

---

## Navegação

### Header
- Altura: `72px`
- Background: `#FFFFFF` com `backdrop-filter: blur(10px)`
- Shadow: `--shadow-sm`
- Logo à esquerda, nav ao centro, ações à direita

### Footer
- Background: `--color-gray-700`
- Text: `--color-gray-200`
- Links: `--color-primary`
- Padding: `--space-16` top, `--space-8` bottom

---

## Animações

| Tipo | Duração | Easing | Uso |
|------|---------|--------|-----|
| Hover | 150ms | ease | Botões, cards |
| Transição | 250ms | ease | Mudanças de estado |
| Entrada | 350ms | ease-out | Modais, dropdowns |

---

## Acessibilidade

- Contraste mínimo: 4.5:1 para texto
- Focus ring: `0 0 0 3px rgba(232,160,191,0.5)`
- Tamanho mínimo de toque: 44x44px
- Alt text obrigatório para imagens
- Labels visíveis em todos os inputs
