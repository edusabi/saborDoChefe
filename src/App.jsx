import React, { useState, useMemo } from 'react';
import styles from './App.module.css';

// Banco de dados simulado com imagens representativas
const PIZZAS = [
  // Tradicionais
  { id: 1, nome: 'Calabresa', preco: 35.0, cat: 'tradicional', desc: 'Mussarela, calabresa fatiada e cebola.', img: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?w=500&auto=format&fit=crop' },
  { id: 2, nome: 'Mussarela', preco: 32.0, cat: 'tradicional', desc: 'Bastante mussarela, rodelas de tomate e orégano.', img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop' },
  { id: 3, nome: 'Portuguesa', preco: 38.0, cat: 'tradicional', desc: 'Presunto, ovos, cebola, ervilha e mussarela.', img: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=500&auto=format&fit=crop' },
  { id: 4, nome: 'Frango com Catupiry', preco: 38.0, cat: 'tradicional', desc: 'Frango desfiado com o legítimo Catupiry.', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop' },
  { id: 5, nome: 'Marguerita', preco: 35.0, cat: 'tradicional', desc: 'Mussarela, manjericão fresco e tomate.', img: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=500&auto=format&fit=crop' },
  
  // Premium
  { id: 6, nome: 'Carne de Sol Especial', preco: 48.0, cat: 'premium', desc: 'Carne de sol desfiada, queijo coalho e cebola roxa.', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop' },
  { id: 7, nome: 'Nordestina', preco: 45.0, cat: 'premium', desc: 'Charque, queijo coalho e toque de manteiga de garrafa.', img: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&auto=format&fit=crop' },
  { id: 8, nome: 'Quatro Queijos Premium', preco: 45.0, cat: 'premium', desc: 'Mussarela, Catupiry, Gorgonzola e Parmesão.', img: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=500&auto=format&fit=crop' },
  { id: 9, nome: 'Moda do Chef', preco: 50.0, cat: 'premium', desc: 'O segredo do Chef com os melhores ingredientes da casa.', img: 'https://images.unsplash.com/photo-1576458088443-04a19bb13da6?w=500&auto=format&fit=crop' },
  
  // Doces
  { id: 10, nome: 'Chocolate com Morango', preco: 40.0, cat: 'doce', desc: 'Chocolate ao leite com morangos frescos.', img: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500&auto=format&fit=crop' },
  { id: 11, nome: 'Romeu e Julieta', preco: 35.0, cat: 'doce', desc: 'Mussarela com a melhor goiabada cascão.', img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop' },
  { id: 12, nome: 'Prestígio', preco: 40.0, cat: 'doce', desc: 'Chocolate com coco ralado e leite condensado.', img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&auto=format&fit=crop' },
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [filter, setFilter] = useState('todos');

  const filteredPizzas = useMemo(() => {
    if (filter === 'todos') return PIZZAS;
    return PIZZAS.filter(p => p.cat === filter);
  }, [filter]);

  const addToCart = (pizza) => {
    setCart([...cart, { ...pizza, cartId: Math.random() }]);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const total = cart.reduce((acc, curr) => acc + curr.preco, 0);

  const sendWhatsApp = () => {
    const telefone = "5581996381985";
    const itens = cart.map(i => `* ${i.nome} (R$ ${i.preco.toFixed(2)})`).join('%0A');
    const msg = `Olá! Gostaria de fazer um pedido:%0A%0A${itens}%0A%0A*Total: R$ ${total.toFixed(2)}*%0A📍 Endereço para entrega: `;
    window.open(`https://wa.me/${telefone}?text=${msg}`, '_blank');
  };

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <header className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>Sabor do Chef</h1>
          <p className={styles.subtitle}>O Toque de um Chef em cada fatia ★★★★★</p>
          <a href="#catalogo" className={styles.ctaButton}>Ver Cardápio</a>
        </div>
      </header>

      {/* Sobre e MVV */}
      <section className={styles.section}>
        <div className={styles.aboutGrid}>
          <div>
            <h2 className={styles.sectionTitle}>Excelência em Surubim</h2>
            <p className={styles.text}>
              Localizada na Rua Frei Ibiapina, unimos tradição e técnica para entregar a melhor pizza da região. 
              Nossa massa é leve, crocante e nossos recheios são generosos.
            </p>
          </div>
          <div className={styles.mvvBox}>
            <div className={styles.mvvItem}><strong>Missão:</strong> Levar felicidade através do sabor.</div>
            <div className={styles.mvvItem}><strong>Visão:</strong> Ser a pizzaria nº 1 de Surubim e região.</div>
          </div>
        </div>
      </section>

      {/* Catálogo Interativo */}
      <section id="catalogo" className={styles.catalogSection}>
        <h2 className={styles.sectionTitle}>Nosso Cardápio</h2>
        
        <div className={styles.filterBar}>
          {['todos', 'tradicional', 'premium', 'doce'].map(cat => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              className={filter === cat ? styles.filterActive : styles.filterBtn}
            >
              {cat === 'todos' ? 'TODOS' : cat.toUpperCase()}
            </button>
          ))}
        </div>

        <div className={styles.productGrid}>
          {filteredPizzas.map(pizza => (
            <div key={pizza.id} className={styles.productCard}>
              <div className={styles.imageWrapper}>
                <img src={pizza.img} alt={`Pizza de ${pizza.nome}`} className={styles.productImage} />
              </div>
              <div className={styles.productContent}>
                <div className={styles.productInfo}>
                  <h3>{pizza.nome}</h3>
                  <p>{pizza.desc}</p>
                </div>
                <div className={styles.productFooter}>
                  <span className={styles.price}>R$ {pizza.preco.toFixed(2)}</span>
                  <button onClick={() => addToCart(pizza)} className={styles.addBtn}>
                    + Adicionar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sacola Flutuante / Resumo Pedido */}
      {cart.length > 0 && (
        <div className={styles.cartDrawer}>
          <div className={styles.cartHeader}>
            <h3>Sua Sacola ({cart.length})</h3>
          </div>
          <div className={styles.cartItems}>
            {cart.map(item => (
              <div key={item.cartId} className={styles.cartItem}>
                <span>{item.nome}</span>
                <div className={styles.cartItemActions}>
                  <span className={styles.cartItemPrice}>R$ {item.preco.toFixed(2)}</span>
                  <button onClick={() => removeFromCart(item.cartId)}>✕</button>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.cartFooter}>
            <p>Total: <strong>R$ {total.toFixed(2)}</strong></p>
            <button onClick={sendWhatsApp} className={styles.finishBtn}>
              Finalizar no WhatsApp
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className={styles.footer}>
        <p>📍 Rua Frei Ibiapina, Nº 5 – Surubim/PE</p>
        <p>📞 (81) 9.9638-1985 | 9.8209-2542</p>
        <small>© {new Date().getFullYear()} Pizzaria Sabor do Chef</small>
      </footer>
    </div>
  );
}