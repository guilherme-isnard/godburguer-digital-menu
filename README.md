# Goodburger® - Cardápio Digital

Cardápio digital de uma hamburgueria fictícia, desenvolvido para apresentar produtos de forma organizada e responsiva, facilitando o processo de pedidos via WhatsApp.

---

## 1. Objetivo
Criar uma experiência digital combinando identidade visual da marca, navegação intuitiva por categorias e subcategorias, e agilidade na finalização de pedidos.

## 2. Funcionalidades
- **Preloader animado**: Tela de carregamento inicial com identidade visual da marca antes da exibição do cardápio.
- **Status de funcionamento em tempo real**: Verifica o dia e o horário atual, exibindo o indicador em verde quando aberto e vermelho quando fechado.
- **Navegação por categorias e subcategorias**: Filtragem dinâmica entre *Burguers* (Clássicos e Especiais), *Porções* (Fritas e Petiscos) e *Bebidas* (Refrigerantes e Especiais), exibindo apenas os itens da aba selecionada.
- **Cardápio dinâmico**: Apresenta foto, nome, descrição e preço de cada produto com layout responsivo.
- **Carrinho de compras dinâmico**: Modal interativo que permite adicionar, remover ou alterar quantidades, calculando o subtotal por item e o valor total em tempo real.
- **Botão flutuante inteligente**: Exibe a quantidade total de itens no carrinho e ajusta automaticamente sua posição durante a rolagem para não sobrepor o rodapé.
- **Checkout em 2 etapas integrado ao WhatsApp**: Formulário para preenchimento de nome, endereço e forma de pagamento (Pix, Cartão ou Dinheiro com campo condicional para troco), formatando e encaminhando o resumo completo do pedido diretamente para o WhatsApp do estabelecimento.

## 3. Stacks
- **HTML5**
- **JavaScript (ES6+)**
- **Tailwind CSS** (via CDN)

## 4. Arquitetura
A V1 utiliza uma estrutura simples e modularizada, sem necessidade de ferramentas de build:

```text
├── Criativos/
│   ├── Icones/       # Logo e favicon da marca
│   └── Imagens/      # Fotos dos produtos e imagem de capa
├── JavaScript/
│   └── Main.js       # Lógica do carrinho, filtros, horário, checkout e integração com WhatsApp
└── Index.html        # Estrutura da página, modais e estilização com Tailwind CSS 
```

## 5. Decisões ténicas

| **Decisão** | **Motivo** |
| :--- | :--- |
| **Navegação por categoria** | Facilitar a localização dos produtos e diminuir informações desnecessárias na tela. |
| **Carrinho e checkout em modal** | Manter o cliente na mesma página durante toda a jornada, tornando o pedido mais rápido e intuitivo. |
| **Integração com WhatsApp** | Simplificar o encaminhamento do pedido sem exigir backend ou plataforma própria de pagamento na V1. |
| **Estrutura inicial em JavaScript puro** | Consolidar os fundamentos de manipulação do DOM e controle de estado antes de introduzir um framework. |

## 6. Como Executar

* Clone o repositório:
        
    ```bash
             git clone https://github.com/guilherme-isnard/godburguer-digital-menu
    ```
* Abra o arquivo `Index.html` no navegador (ou utilize a extensão **Live Server** no VS Code).
* Explore as categorias, adicione produtos ao carrinho e teste o fluxo completo de pedido até o redirecionamento para o WhatsApp.

## 7. Evolução

### V1 — Vanilla JavaScript (Atual)
Primeira versão funcional, com foco na experiência do cardápio, navegação por categorias, carrinho dinâmico e envio de pedidos via WhatsApp.

### V2 — Next.js (Planejada)
Evolução planejada para melhorar a separação de responsabilidades, componentização, organização modular, manutenção e escalabilidade do projeto.