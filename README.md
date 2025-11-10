# ☕ Sistema de Cadastro de Produtos - Java

Sistema web completo para gerenciamento de produtos com CRUD (Create, Read, Update, Delete).

## 🎯 Funcionalidades

- ✅ Cadastro de produtos (nome, preço, quantidade, categoria)
- ✅ Listagem de produtos com filtros
- ✅ Edição de produtos
- ✅ Exclusão de produtos
- ✅ Estatísticas em tempo real
- ✅ Interface responsiva e moderna

## 🛠️ Tecnologias

### Backend
- Java 17
- Servlet API 4.0
- Maven
- GSON (JSON)

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla)
- Font Awesome

## 📦 Como Executar

### Requisitos
- JDK 17+
- Maven 3.6+
- Apache Tomcat 9+

### Instalação
```bash
# Clonar repositório
git clone https://github.com/EngSamir/sistema-cadastro-produtos.git

# Compilar projeto
mvn clean package

# Deploy no Tomcat
# Copiar o arquivo .war gerado para a pasta webapps do Tomcat
```

## 🏗️ Arquitetura
```
MVC Pattern:
- Model: Produto.java
- DAO: ProdutoDAO.java (persistência em memória)
- Controller: ProdutoServlet.java (API REST)
- View: HTML/CSS/JS
```

## 📡 API Endpoints

- `GET /api/produtos` - Listar todos os produtos
- `GET /api/produtos/{id}` - Buscar produto por ID
- `POST /api/produtos` - Criar novo produto
- `PUT /api/produtos` - Atualizar produto
- `DELETE /api/produtos/{id}` - Deletar produto

## 💡 Próximas Melhorias

- [ ] Integração com banco de dados real (MySQL/PostgreSQL)
- [ ] Autenticação de usuários
- [ ] Paginação de resultados
- [ ] Exportação de relatórios (PDF/Excel)

## 📧 Contato

Desenvolvido por **Samir** | [GitHub](https://github.com/EngSamir) | [LinkedIn](https://www.linkedin.com/in/samir-rosario/)