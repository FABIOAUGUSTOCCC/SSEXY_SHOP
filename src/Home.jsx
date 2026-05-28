import React, { useState } from "react";
import vibrador from "./assets/vibrador.jpg";
import gel from "./assets/gel.jpg";
import lingerie from "./assets/lingerie.jpg";

const products = [
  {
    id: 1,
    name: "Vibrador Discreto",
    price: "R$ 89,90",
    image: vibrador,
    category: "Vibradores",
    description: "Pequeno, silencioso e perfeito para momentos discretos.",
  },
  {
    id: 2,
    name: "Gel Excitante",
    price: "R$ 39,90",
    image: gel,
    category: "Gel / Lubrificante",
    description: "Sensação quente e intensa para apimentar o momento.",
  },
  {
    id: 3,
    name: "Lingerie Sensual",
    price: "R$ 79,90",
    image: lingerie,
    category: "Lingerie",
    description: "Realce sua beleza e surpreenda com muito estilo.",
  },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [isFormOpen, setIsFormOpen] = useState(false);

  const [formData, setFormData] = useState({
    nome: "",
    cidade: "",
    endereco: "",
    numero: "",
    cep: "",
    telefone: "",
  });

  const categories = ["Todos", "Gel / Lubrificante", "Lingerie", "Vibradores"];

  const filteredProducts =
    selectedCategory === "Todos"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const handleBuy = (productName) => {
    const phone = "5511988269084";

    const message = `Olá! Tenho interesse no produto:\n\n${productName}\n\nPode me passar mais informações?`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  // REMOVER ITEM
  const removeFromCart = (indexToRemove) => {
    setCart((prevCart) =>
      prevCart.filter((_, index) => index !== indexToRemove),
    );
  };

  const getTotal = () => {
    return cart.reduce((total, item) => {
      const price = Number(item.price.replace("R$", "").replace(",", "."));
      return total + price;
    }, 0);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSendData = () => {
    const phone = "5511988269084";

    const produtos = cart
      .map((item) => `- ${item.name} (${item.price})`)
      .join("\n");

    const message = `NOVO PEDIDO

Nome: ${formData.nome}
Telefone: ${formData.telefone}

Endereco:
Cidade: ${formData.cidade}
Rua: ${formData.endereco}, ${formData.numero}
CEP: ${formData.cep}

Produtos:
${produtos}

Total: R$ ${getTotal().toFixed(2)}
`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  return (
    <div
      style={{
        background: "#0a0a0a",
        color: "#fff",
        minHeight: "100vh",
        fontFamily: "Arial",
      }}
    >
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "20px 40px",
          borderBottom: "1px solid #222",
        }}
      >
        <h1
          onClick={() => setIsCartOpen(!isCartOpen)}
          style={{
            color: "#ff2e88",
            fontSize: "24px",
            cursor: "pointer",
          }}
        >
          SS Sexy Shop 🛒 ({cart.length})
        </h1>

        <button
          onClick={() => handleBuy("Atendimento")}
          style={{
            background: "#ff2e88",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          WhatsApp
        </button>
      </header>

      <section
        style={{
          textAlign: "center",
          padding: "80px 20px",
        }}
      >
        <h2
          style={{
            fontSize: "36px",
            marginBottom: "10px",
          }}
        >
          Descubra novas sensações 🔥
        </h2>

        <p
          style={{
            color: "#aaa",
            marginBottom: "20px",
          }}
        >
          Produtos selecionados para elevar sua autoestima
        </p>

        <button
          onClick={() => handleBuy("Quero conhecer os produtos")}
          style={{
            background: "#ff2e88",
            padding: "12px 30px",
            borderRadius: "10px",
            border: "none",
            color: "#fff",
          }}
        >
          Ver produtos
        </button>
      </section>

      <section style={{ padding: "40px" }}>
        <h3>Mais vendidos</h3>

        {/* CATEGORIAS */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "20px",
            flexWrap: "wrap",
          }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              style={{
                padding: "10px 15px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                background: selectedCategory === category ? "#ff2e88" : "#222",
                color: "#fff",
              }}
            >
              {category}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              style={{
                background: "#111",
                padding: "20px",
                borderRadius: "12px",
              }}
            >
              <img src={product.image} style={{ width: "100%" }} />

              <h4>{product.name}</h4>

              <p
                style={{
                  color: "#ff2e88",
                  fontSize: "14px",
                  marginBottom: "10px",
                }}
              >
                Categoria: {product.category}
              </p>

              <p style={{ color: "#aaa" }}>{product.description}</p>

              <p style={{ color: "#ff2e88" }}>{product.price}</p>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product);
                }}
                style={{
                  marginTop: "10px",
                  width: "100%",
                  background: "#333",
                  padding: "10px",
                  color: "#fff",
                }}
              >
                Adicionar ao carrinho
              </button>

              <button
                onClick={() => handleBuy(product.name)}
                style={{
                  marginTop: "10px",
                  width: "100%",
                  background: "#ff2e88",
                  padding: "10px",
                  color: "#fff",
                }}
              >
                Comprar no WhatsApp
              </button>
            </div>
          ))}
        </div>
      </section>

      {isCartOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            right: 0,
            width: "300px",
            height: "100%",
            background: "#111",
            padding: "20px",
          }}
        >
          <h3>Carrinho</h3>

          {cart.length === 0 && (
            <p style={{ color: "#aaa" }}>Seu carrinho está vazio.</p>
          )}

          {cart.map((item, index) => (
            <div
              key={index}
              style={{
                marginBottom: "15px",
                borderBottom: "1px solid #222",
                paddingBottom: "10px",
              }}
            >
              <p>{item.name}</p>

              <p
                style={{
                  color: "#aaa",
                  fontSize: "13px",
                }}
              >
                {item.category}
              </p>

              <p style={{ color: "#ff2e88" }}>{item.price}</p>

              <button
                onClick={() => removeFromCart(index)}
                style={{
                  marginTop: "5px",
                  background: "#ff4d4d",
                  border: "none",
                  padding: "6px 10px",
                  color: "#fff",
                  cursor: "pointer",
                  borderRadius: "6px",
                }}
              >
                Excluir item
              </button>
            </div>
          ))}

          <h4>Total: R$ {getTotal().toFixed(2)}</h4>

          {/* MOSTRA SOMENTE SE TIVER ITENS */}
          {cart.length > 0 && (
            <button
              onClick={() => {
                setIsCartOpen(false);
                setIsFormOpen(true);
              }}
              style={{
                marginTop: "20px",
                width: "100%",
                padding: "10px",
                background: "#ff2e88",
                color: "#fff",
              }}
            >
              Realizar Pedido
            </button>
          )}

          <button
            onClick={() => setIsCartOpen(false)}
            style={{
              marginTop: "10px",
              width: "100%",
              padding: "10px",
              background: "#333",
              color: "#fff",
              border: "none",
              cursor: "pointer",
              borderRadius: "6px",
            }}
          >
            Voltar para loja
          </button>
        </div>
      )}

      {isFormOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.8)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "#111",
              padding: "20px",
              borderRadius: "10px",
              width: "90%",
              maxWidth: "400px",
            }}
          >
            <h3>Dados para entrega</h3>

            {["nome", "telefone", "cidade", "endereco", "numero", "cep"].map(
              (field) => (
                <input
                  key={field}
                  name={field}
                  placeholder={field}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    marginBottom: "10px",
                    padding: "10px",
                  }}
                />
              ),
            )}

            <button
              onClick={handleSendData}
              style={{
                width: "100%",
                padding: "12px",
                background: "#ff2e88",
                color: "#fff",
              }}
            >
              Enviar dados
            </button>

            <button
              onClick={() => setIsFormOpen(false)}
              style={{
                width: "100%",
                marginTop: "10px",
                padding: "10px",
                background: "#333",
                color: "#fff",
              }}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      <footer
        style={{
          textAlign: "center",
          padding: "20px",
          color: "#666",
        }}
      >
        © 2026 SS Sexy Shop
      </footer>
    </div>
  );
}
