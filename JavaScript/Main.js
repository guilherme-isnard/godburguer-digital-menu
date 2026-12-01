const horario = document.querySelector('#Horario');

const agora = new Date();
const hora = agora.getHours();
const dia = agora.getDay();

const lojaAberta = hora >= 18 && hora <= 23 && dia >= 2 && dia <= 5;

if (lojaAberta) {
    horario.classList.remove('bg-red-700', 'shadow-lg', 'shadow-red-700/50');
    horario.classList.add('bg-green-700', 'shadow-lg', 'shadow-green-700/50');
}
else {
    horario.classList.remove('bg-green-700', 'shadow-lg', 'shadow-green-700/50');
    horario.classList.add('bg-red-700', 'shadow-lg', 'shadow-red-700/50');
}

const botoes = document.querySelectorAll("#cardapio [data-categoria]");
const produtos = document.querySelectorAll('#produtos [data-categoria]');

botoes.forEach(function (botao) {
    botao.addEventListener('click', function () {
        const categoria = botao.dataset.categoria;

        botoes.forEach(function (btn) {
            btn.classList.remove('border-dashed', 'border-[#e29e36]/60', 'bg-[#4a0d0d]', 'shadow-md', 'text-[#ffc849]', 'font-bold');
            btn.classList.add('border-transparent', 'text-[#ffc849]/70', 'font-semibold');
        });

        botao.classList.remove('border-transparent', 'text-[#ffc849]/70', 'font-semibold');
        botao.classList.add('border-dashed', 'border-[#e29e36]/60', 'bg-[#4a0d0d]', 'shadow-md', 'text-[#ffc849]', 'font-bold');

        produtos.forEach(function (produto) {
            produto.classList.remove('opacity-100');
            produto.classList.add('opacity-0');

            if (produto.dataset.categoria === categoria) {
                produto.classList.remove('hidden');
                setTimeout(() => {
                    produto.classList.remove('opacity-0');
                    produto.classList.add('opacity-100');
                }, 50);
            } else {
                produto.classList.remove('opacity-100');
                produto.classList.add('opacity-0');
                produto.classList.add('hidden');
            }
        });
    });
});

const sectionProdutos = document.querySelector('#produtos');
const abrirCarrinho = document.querySelector('#abrirCarrinho');
const footer = document.querySelector('#footer');
const contadorCarrinho = document.querySelector('#contadorCarrinho');
const fecharCarrinho = document.querySelector('#fecharCarrinho');
const popupCarrinho = document.querySelector('#popupCarrinho');
const caixaCarrinho = document.querySelector('#caixaCarrinho');
const botoesAdicionar = document.querySelectorAll('.btn-adicionar');
const itensCarrinho = document.querySelector('#itensCarrinho');
const totalCarrinho = document.querySelector('#totalCarrinho');

// Elementos da transição do Checkout
const etapaCarrinho = document.querySelector('#etapaCarrinho');
const etapaCheckout = document.querySelector('#etapaCheckout');
const btnIrParaCheckout = document.querySelector('#btnIrParaCheckout');
const btnVoltarCarrinho = document.querySelector('#btnVoltarCarrinho');
const formCheckout = document.querySelector('#formCheckout');
const clientePagamento = document.querySelector('#clientePagamento');
const boxTroco = document.querySelector('#boxTroco');

const carrinho = [];

function formatarDinheiro(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

caixaCarrinho.addEventListener('click', function (evento) {
    evento.stopPropagation();
});

abrirCarrinho.addEventListener('click', function () {
    popupCarrinho.classList.remove('hidden');
    
    // Sempre reseta para a Etapa 1 ao abrir
    if (etapaCarrinho && etapaCheckout) {
        etapaCarrinho.classList.remove('hidden');
        etapaCheckout.classList.add('hidden');
    }
    
    atualizarCarrinho();
});

fecharCarrinho.addEventListener('click', function () {
    popupCarrinho.classList.add('hidden');
});

popupCarrinho.addEventListener('click', function () {
    popupCarrinho.classList.add('hidden');
});

function ajustarPosicaoBotaoCarrinho() {
    if (!abrirCarrinho || !footer) return;

    const footerRect = footer.getBoundingClientRect();
    const alturaJanela = window.innerHeight;

    const limiteBottom = alturaJanela - footerRect.top + 24;

    if (footerRect.top < alturaJanela - 24) {
        abrirCarrinho.style.bottom = `${limiteBottom}px`;
    } else {
        abrirCarrinho.style.bottom = '1.5rem';
    }
}

window.addEventListener('scroll', ajustarPosicaoBotaoCarrinho);
window.addEventListener('resize', ajustarPosicaoBotaoCarrinho);

sectionProdutos.addEventListener('click', function (event) {
    const btn = event.target.closest('.btn-adicionar');
    if (btn) {
        const id = String(btn.dataset.id);
        const nome = btn.dataset.nome;
        const preco = Number(btn.dataset.preco);

        const produtoExistente = carrinho.find(item => item.id === id);
        if (produtoExistente) {
            produtoExistente.quantidade++;
        } else {
            carrinho.push({ 
                id: id, 
                nome: nome, 
                preco: preco, 
                quantidade: 1
            });
        }
        atualizarCarrinho();
    }
});

window.alterarQuantidade = function(id, variacao) {
    const idString = String(id);
    const produto = carrinho.find(item => String(item.id) === idString);

    if (!produto) return;

    produto.quantidade += variacao;

    if (produto.quantidade <= 0) {
        const indice = carrinho.findIndex(item => String(item.id) === idString);
        if (indice !== -1) {
            carrinho.splice(indice, 1);
        }
    }
    atualizarCarrinho();
}

function atualizarCarrinho() {
    itensCarrinho.innerHTML = '';
    let total = 0;
    let totalItens = 0;

    carrinho.forEach(item => {
        total += item.preco * item.quantidade;
        totalItens += item.quantidade;

        const div = document.createElement('div');
        div.className = "flex justify-between items-center mb-2 p-2 bg-[#260505]/60 rounded-lg border border-dashed border-[#e29e36]/30 shadow-[inset_0_1px_4px_rgba(0,0,0,0.6)]";
        div.innerHTML = `
            <div>
                <p class="font-bold text-[#ffc849] drop-shadow-sm text-sm">${item.nome}</p>
                <p class="text-xs text-[#fce3b3]/80 font-semibold">${formatarDinheiro(item.preco * item.quantidade)}</p>
            </div>
            <div class="flex items-center gap-2">
                <button type="button" onclick="window.alterarQuantidade('${item.id}', -1)" 
                        class="bg-red-800 hover:bg-red-700 text-[#fffffc] font-black text-xs w-7 h-7 rounded-md border border-red-500/40 shadow-sm flex items-center justify-center transition-all cursor-pointer">
                    -
                </button>
                <span class="font-black text-[#fffffc] text-sm px-1">${item.quantidade}</span>
                <button type="button" onclick="window.alterarQuantidade('${item.id}', 1)" 
                        class="bg-emerald-800 hover:bg-emerald-700 text-[#fffffc] font-black text-xs w-7 h-7 rounded-md border border-emerald-500/40 shadow-sm flex items-center justify-center transition-all cursor-pointer">
                    +
                </button>
            </div>
        `;
        itensCarrinho.appendChild(div);
    });

    if (carrinho.length === 0) {
        itensCarrinho.innerHTML = '<p class="text-center font-bold text-[#ffc849]/50 py-4 italic">Carrinho vazio</p>';
    }

    totalCarrinho.textContent = total.toFixed(2).replace('.', ',');
    contadorCarrinho.textContent = totalItens;
}

/* ==========================================================================
   LÓGICA DO CHECKOUT EM 2 ETAPAS (SUBSTITUINDO OS PROMPTS)
   ========================================================================== */

// Exibe/oculta o campo de troco conforme a opção selecionada
if (clientePagamento) {
    clientePagamento.addEventListener('change', function () {
        if (clientePagamento.value === 'Dinheiro') {
            boxTroco.classList.remove('hidden');
        } else {
            boxTroco.classList.add('hidden');
        }
    });
}

// Avançar para a Etapa 2 (Formulário de Entrega)
if (btnIrParaCheckout) {
    btnIrParaCheckout.addEventListener('click', function () {
        if (carrinho.length === 0) {
            alert('Seu carrinho está vazio!');
            return;
        }
        etapaCarrinho.classList.add('hidden');
        etapaCheckout.classList.remove('hidden');
    });
}

// Voltar para a Etapa 1 (Lista de Produtos)
if (btnVoltarCarrinho) {
    btnVoltarCarrinho.addEventListener('click', function () {
        etapaCheckout.classList.add('hidden');
        etapaCarrinho.classList.remove('hidden');
    });
}

// Envio final do pedido para o WhatsApp
if (formCheckout) {
    formCheckout.addEventListener('submit', function (evento) {
        evento.preventDefault();

        const nome = document.querySelector('#clienteNome').value;
        const endereco = document.querySelector('#clienteEndereco').value;
        const pagamento = clientePagamento.value;
        const troco = document.querySelector('#clienteTroco').value;

        let mensagem = '*Novo Pedido - Goodburger®*\n\n';
        mensagem += `*Cliente:* ${nome}\n`;
        mensagem += `*Endereço:* ${endereco}\n`;
        mensagem += `*Pagamento:* ${pagamento}`;
        
        if (pagamento === 'Dinheiro' && troco.trim() !== '') {
            mensagem += ` (Troco para: ${troco})`;
        }
        
        mensagem += '\n\n*Itens do Pedido:*\n';

        let total = 0;
        carrinho.forEach(item => {
            const subtotal = item.preco * item.quantidade;
            total += subtotal;
            mensagem += `• ${item.quantidade}x ${item.nome} - ${formatarDinheiro(subtotal)}\n`;
        });

        mensagem += `\n*Total:* ${formatarDinheiro(total)}`;

        const numeroTelefone = '5511911930073';
        const mensagemFormatada = encodeURIComponent(mensagem);
        const linkWhatsapp = `https://wa.me/${numeroTelefone}?text=${mensagemFormatada}`;

        window.open(linkWhatsapp, '_blank');
    });
}

/* ==========================================================================
   PRELOADER (COM POINTER-EVENTS E CORREÇÃO DE CLASSE)
   ========================================================================== */
const preloader = document.querySelector('#preloader');

window.addEventListener('load', function () {
    if (!preloader) return;
    
    setTimeout(() => {
        preloader.style.pointerEvents = 'none';
        preloader.classList.add('opacity-0');
        
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 700);
    }, 1500);
});