// URL base da API (ajustar quando rodar no servidor)
const API_URL = '/sistema-cadastro-produtos/api/produtos';

// Elementos do DOM
const form = document.getElementById('form-produto');
const btnSalvar = document.getElementById('btn-salvar');
const btnCancelar = document.getElementById('btn-cancelar');
const tbody = document.getElementById('tbody-produtos');
const filtroCategoria = document.getElementById('filtro-categoria');
const busca = document.getElementById('busca');

// Variável para armazenar produtos
let produtos = [];
let editandoId = null;

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
    carregarProdutos();
    
    // Event Listeners
    form.addEventListener('submit', salvarProduto);
    btnCancelar.addEventListener('click', cancelarEdicao);
    filtroCategoria.addEventListener('change', filtrarProdutos);
    busca.addEventListener('input', filtrarProdutos);
});

// ===== CARREGAR PRODUTOS =====
async function carregarProdutos() {
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error('Erro ao carregar produtos');
        }
        
        produtos = await response.json();
        renderizarProdutos(produtos);
        atualizarEstatisticas();
        
    } catch (error) {
        console.error('Erro:', error);
        mostrarToast('Erro ao carregar produtos. Verifique se o servidor está rodando.', 'error');
        tbody.innerHTML = '<tr><td colspan="7" class="loading">❌ Erro ao carregar produtos</td></tr>';
    }
}

// ===== RENDERIZAR PRODUTOS =====
function renderizarProdutos(lista) {
    if (lista.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="loading">Nenhum produto cadastrado</td></tr>';
        return;
    }
    
    tbody.innerHTML = lista.map(produto => `
        <tr>
            <td>${produto.id}</td>
            <td>${produto.nome}</td>
            <td>${produto.categoria}</td>
            <td>R$ ${produto.preco.toFixed(2)}</td>
            <td>${produto.quantidade}</td>
            <td>R$ ${(produto.preco * produto.quantidade).toFixed(2)}</td>
            <td class="actions">
                <button class="btn btn-success" onclick="editarProduto(${produto.id})">
                    <i class="fas fa-edit"></i> Editar
                </button>
                <button class="btn btn-danger" onclick="deletarProduto(${produto.id})">
                    <i class="fas fa-trash"></i> Deletar
                </button>
            </td>
        </tr>
    `).join('');
}

// ===== SALVAR PRODUTO =====
async function salvarProduto(e) {
    e.preventDefault();
    
    const produto = {
        nome: document.getElementById('nome').value,
        categoria: document.getElementById('categoria').value,
        preco: parseFloat(document.getElementById('preco').value),
        quantidade: parseInt(document.getElementById('quantidade').value)
    };
    
    try {
        let response;
        
        if (editandoId) {
            // Atualizar produto existente
            produto.id = editandoId;
            response = await fetch(API_URL, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(produto)
            });
            
            mostrarToast('Produto atualizado com sucesso!', 'success');
        } else {
            // Criar novo produto
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(produto)
            });
            
            mostrarToast('Produto cadastrado com sucesso!', 'success');
        }
        
        if (!response.ok) {
            throw new Error('Erro ao salvar produto');
        }
        
        form.reset();
        cancelarEdicao();
        carregarProdutos();
        
    } catch (error) {
        console.error('Erro:', error);
        mostrarToast('Erro ao salvar produto', 'error');
    }
}

// ===== EDITAR PRODUTO =====
function editarProduto(id) {
    const produto = produtos.find(p => p.id === id);
    
    if (!produto) return;
    
    document.getElementById('nome').value = produto.nome;
    document.getElementById('categoria').value = produto.categoria;
    document.getElementById('preco').value = produto.preco;
    document.getElementById('quantidade').value = produto.quantidade;
    
    editandoId = id;
    btnSalvar.innerHTML = '<i class="fas fa-save"></i> Atualizar Produto';
    btnCancelar.style.display = 'inline-flex';
    
    // Scroll para o formulário
    document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
}

// ===== CANCELAR EDIÇÃO =====
function cancelarEdicao() {
    form.reset();
    editandoId = null;
    btnSalvar.innerHTML = '<i class="fas fa-save"></i> Salvar Produto';
    btnCancelar.style.display = 'none';
}

// ===== DELETAR PRODUTO =====
async function deletarProduto(id) {
    if (!confirm('Tem certeza que deseja deletar este produto?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error('Erro ao deletar produto');
        }
        
        mostrarToast('Produto deletado com sucesso!', 'success');
        carregarProdutos();
        
    } catch (error) {
        console.error('Erro:', error);
        mostrarToast('Erro ao deletar produto', 'error');
    }
}

// ===== FILTRAR PRODUTOS =====
function filtrarProdutos() {
    const categoriaFiltro = filtroCategoria.value.toLowerCase();
    const textoBusca = busca.value.toLowerCase();
    
    const produtosFiltrados = produtos.filter(produto => {
        const matchCategoria = !categoriaFiltro || produto.categoria.toLowerCase() === categoriaFiltro;
        const matchBusca = !textoBusca || produto.nome.toLowerCase().includes(textoBusca);
        
        return matchCategoria && matchBusca;
    });
    
    renderizarProdutos(produtosFiltrados);
}

// ===== ATUALIZAR ESTATÍSTICAS =====
function atualizarEstatisticas() {
    const totalProdutos = produtos.length;
    const valorEstoque = produtos.reduce((total, p) => total + (p.preco * p.quantidade), 0);
    
    document.getElementById('total-produtos').textContent = totalProdutos;
    document.getElementById('valor-estoque').textContent = `R$ ${valorEstoque.toFixed(2)}`;
}

// ===== TOAST DE NOTIFICAÇÃO =====
function mostrarToast(mensagem, tipo = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = mensagem;
    toast.className = `toast ${tipo}`;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ===== CONSOLE LOG =====
console.log('🚀 Sistema de Cadastro de Produtos iniciado!');
console.log('📡 API URL:', API_URL);