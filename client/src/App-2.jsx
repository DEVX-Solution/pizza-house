import React, { useEffect, useMemo, useState } from "react";
import {
  Pizza,
  Bike,
  Clock3,
  Star,
  Trophy,
  PartyPopper,
  Flame,
  Zap,
  Plus,
  Check,
  Smartphone,
  ShoppingCart,
  ChefHat,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ArrowRight,
  Drumstick,
  Leaf,
  Beef,
  Cherry,
  CupSoda,
  Cookie,
  Package,
} from "lucide-react";

const whatsappNumber = "5511999999999";
const email = "pedidos@pizzahouse.com.br";
const sections = ["cardapio", "como-funciona", "depoimentos"];

const categories = ["Pizzas", "Bordas", "Bebidas", "Combos"];

const menuItems = [
  {
    category: "Pizzas",
    name: "Margherita Clássica",
    description: "Molho de tomate artesanal, mussarela de búfala e manjericão fresco",
    price: 42,
    isNew: true,
    Icon: Pizza,
    gradient: "linear-gradient(135deg,#FEF3C7,#FFF7ED)",
  },
  {
    category: "Pizzas",
    name: "Calabresa Picante",
    description: "Calabresa artesanal, cebola roxa, pimenta biquinho e azeitonas pretas",
    price: 46,
    Icon: Flame,
    gradient: "linear-gradient(135deg,#FFF3E0,#FFE0B2)",
  },
  {
    category: "Pizzas",
    name: "4 Queijos Premium",
    description: "Mussarela, parmesão, gorgonzola e provolone. Pura indulgência.",
    price: 52,
    Icon: Leaf,
    gradient: "linear-gradient(135deg,#F3E5F5,#EDE7F6)",
  },
  {
    category: "Pizzas",
    name: "Frango c/ Catupiry",
    description: "Frango desfiado temperado, catupiry original e milho verde",
    price: 48,
    Icon: Drumstick,
    gradient: "linear-gradient(135deg,#FFF8E1,#FFFDE7)",
  },
  {
    category: "Pizzas",
    name: "Pepperoni Americano",
    description: "Molho especial, pepperoni importado, mussarela e orégano",
    price: 55,
    Icon: Beef,
    gradient: "linear-gradient(135deg,#E8F5E9,#F1F8E9)",
  },
  {
    category: "Pizzas",
    name: "Nutella com Morango",
    description: "Nutella, morangos frescos e leite condensado. Para adoçar a vida.",
    price: 44,
    Icon: Cherry,
    gradient: "linear-gradient(135deg,#FCE4EC,#FFF8F8)",
  },
  {
    category: "Bordas",
    name: "Borda Catupiry",
    description: "Borda recheada com catupiry cremoso original",
    price: 10,
    Icon: Cookie,
    gradient: "linear-gradient(135deg,#FFF8E1,#FFE0B2)",
  },
  {
    category: "Bordas",
    name: "Borda Cheddar",
    description: "Recheio de cheddar cremoso com toque defumado",
    price: 12,
    Icon: Cookie,
    gradient: "linear-gradient(135deg,#FEF3C7,#FCD34D)",
  },
  {
    category: "Bebidas",
    name: "Refrigerante 2L",
    description: "Coca-Cola, Guaraná ou Fanta bem gelado",
    price: 14,
    Icon: CupSoda,
    gradient: "linear-gradient(135deg,#E0F2FE,#CFFAFE)",
  },
  {
    category: "Bebidas",
    name: "Suco Natural",
    description: "Laranja, limão ou maracujá feito na hora",
    price: 11,
    Icon: CupSoda,
    gradient: "linear-gradient(135deg,#FFEDD5,#FEF3C7)",
  },
  {
    category: "Combos",
    name: "Combo Família",
    description: "2 pizzas grandes + refrigerante 2L + borda recheada",
    price: 99,
    Icon: Package,
    gradient: "linear-gradient(135deg,#FEE2E2,#FFEDD5)",
  },
  {
    category: "Combos",
    name: "Combo Casal",
    description: "1 pizza grande + bebida + pizza doce pequena",
    price: 72,
    Icon: Package,
    gradient: "linear-gradient(135deg,#FFE4E6,#FEF3C7)",
  },
];

const steps = [
  [Smartphone, "Passo 01", "Escolha sua pizza", "Navegue pelo cardápio e monte seu pedido como quiser"],
  [ShoppingCart, "Passo 02", "Confirme o pedido", "Revise os itens e escolha a forma de pagamento"],
  [ChefHat, "Passo 03", "Preparamos com amor", "Nossos pizzaiolos fazem sua pizza na hora com ingredientes frescos"],
  [Bike, "Passo 04", "Entrega expressa", "Nossos entregadores levam até você em no máximo 30 minutos"],
];

const testimonials = [
  ["RF", "Rodrigo Ferreira", "Vila Madalena, SP", "A melhor pizza que já comi em SP. Massa fininha, ingredientes generosos e chegou em 25 minutos. Virei cliente fiel!"],
  ["CS", "Carolina Souza", "Pinheiros, SP", "Pedi para uma festa e todos ficaram impressionados. O catupiry do frango é de outro mundo! Recomendo muito."],
  ["LM", "Lucas Mendes", "Moema, SP", "Entrega sempre dentro do prazo e a pizza chega quente. Nunca precisei acionar a garantia dos 30 minutos!"],
];

function getWhatsappLink(items = [], total = 0) {
  if (!items.length) {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Olá, Pizza House! Quero fazer um pedido.")}`;
  }

  const lines = items
    .map((item) => `• ${item.qty}x ${item.name} - R$ ${(item.price * item.qty).toFixed(2)}`)
    .join("\n");

  const message = `Olá, Pizza House! Quero fazer este pedido:\n\n${lines}\n\nTotal: R$ ${total.toFixed(2)}`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function Logo({ footer = false }) {
  return (
    <a href="#" className="logo" style={footer ? { color: "#F97316" } : undefined}>
      <Pizza className="logo-icon" fill="currentColor" strokeWidth={1.4} />
      Pizza House
    </a>
  );
}

function App() {
  const [activeCategory, setActiveCategory] = useState("Pizzas");
  const [activeSection, setActiveSection] = useState("cardapio");
  const [cart, setCart] = useState([]);
  const [addedItem, setAddedItem] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const visibleItems = menuItems.filter((item) => item.category === activeCategory);

  const cartItems = useMemo(() => {
    return cart.reduce((acc, name) => {
      const item = menuItems.find((menuItem) => menuItem.name === name);
      if (!item) return acc;

      const existing = acc.find((cartItem) => cartItem.name === name);
      if (existing) existing.qty += 1;
      else acc.push({ ...item, qty: 1 });

      return acc;
    }, []);
  }, [cart]);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  useEffect(() => {
    const onScroll = () => {
      let current = "cardapio";
      sections.forEach((id) => {
        const section = document.getElementById(id);
        if (section && window.scrollY + 160 >= section.offsetTop) current = id;
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function addToCart(name) {
    setCart((current) => [...current, name]);
    setAddedItem(name);
    setTimeout(() => setAddedItem(""), 1000);
  }

  function registerOrder() {
    fetch("/api/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: cartItems, total }),
    }).catch(() => {});
  }

  return (
    <>
      <nav>
        <Logo />

        <ul className="nav-links">
          <li><a className={activeSection === "cardapio" ? "active" : ""} href="#cardapio">Cardápio</a></li>
          <li><a className={activeSection === "como-funciona" ? "active" : ""} href="#como-funciona">Como Funciona</a></li>
          <li><a className={activeSection === "depoimentos" ? "active" : ""} href="#depoimentos">Avaliações</a></li>
        </ul>

        <a href={getWhatsappLink(cartItems, total)} target="_blank" rel="noopener noreferrer" onClick={registerOrder} className="nav-order">
          <Bike size={17} /> {cart.length ? `Pedir (${cart.length})` : "Pedir Agora"}
        </a>

        <button className="mobile-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <a href="#cardapio" onClick={() => setMenuOpen(false)}>Cardápio</a>
        <a href="#como-funciona" onClick={() => setMenuOpen(false)}>Como Funciona</a>
        <a href="#depoimentos" onClick={() => setMenuOpen(false)}>Avaliações</a>
      </div>

      <section className="hero">
        <div className="hero-glow"></div>
        <div className="hero-glow2"></div>

        <div className="hero-content">
          <div className="hero-tag">
            <span className="tag-dot"></span>
            Entregando agora em São Paulo
          </div>

          <h1>Pizza <span className="highlight">quente</span> na sua <span className="red">porta.</span></h1>
          <p>Ingredientes selecionados, massa artesanal e entrega em até 30 minutos. Porque pizza fria não existe aqui.</p>

          <div className="hero-btns">
            <a href="#cardapio" className="btn-fire"><Pizza size={20} fill="currentColor" /> Ver Cardápio</a>
            <a href="#como-funciona" className="btn-clear">Como funciona <ArrowRight size={18} /></a>
          </div>

          <div className="hero-badges">
            <div className="badge"><Clock3 size={17} /> 30 min ou grátis</div>
            <div className="badge"><Star size={17} fill="currentColor" /> 4.9/5 na Play Store</div>
            <div className="badge"><Trophy size={17} /> Melhor pizza de SP</div>
          </div>
        </div>

        <div className="hero-pizza">🍕</div>
      </section>

      <div className="offer-strip">
        <div className="offer-item"><PartyPopper size={20} /> Frete grátis acima de R$50</div>
        <div className="offer-item"><Flame size={20} /> Pizza do dia: Calabresa R$35</div>
        <div className="offer-item"><Zap size={20} /> Entrega em até 30 minutos</div>
        <div className="offer-item"><Pizza size={20} fill="currentColor" /> Borda recheada gratuita nas 3ªs</div>
      </div>

      <section className="menu" id="cardapio">
        <div className="menu-header">
          <h2>Nosso<br /><em>Cardápio</em></h2>

          <div className="menu-tabs">
            {categories.map((category) => (
              <button
                key={category}
                className={`tab ${activeCategory === category ? "active" : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="menu-grid">
          {visibleItems.map((item) => {
            const Icon = item.Icon;
            const added = addedItem === item.name;

            return (
              <div className="pizza-card" key={item.name}>
                <div className="pizza-img" style={{ background: item.gradient }}>
                  <Icon fill="currentColor" strokeWidth={1.3} />
                  {item.isNew && <span className="pizza-badge-new">NOVO</span>}
                </div>

                <div className="pizza-info">
                  <div className="pizza-name">{item.name}</div>
                  <div className="pizza-desc">{item.description}</div>

                  <div className="pizza-footer">
                    <div className="pizza-price">R$ {item.price}</div>
                    <button className={`add-btn ${added ? "added" : ""}`} onClick={() => addToCart(item.name)}>
                      {added ? <Check size={21} /> : <Plus size={21} />}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {cart.length > 0 && (
          <div className="cart-bar">
            <div>
              <strong>{cart.length} item(ns) no pedido</strong>
              <span>Total: R$ {total.toFixed(2)}</span>
            </div>

            <a href={getWhatsappLink(cartItems, total)} target="_blank" rel="noopener noreferrer" onClick={registerOrder} className="btn-fire">
              Finalizar no WhatsApp <ArrowRight size={17} />
            </a>
          </div>
        )}
      </section>

      <section className="how" id="como-funciona">
        <div className="how-header">
          <h2>Simples, rápido e <em>delicioso.</em></h2>
          <p>Da escolha à entrega em 4 passos fáceis</p>
        </div>

        <div className="how-steps">
          {steps.map(([Icon, num, title, description]) => (
            <div className="step-card" key={num}>
              <span className="step-emoji"><Icon size={42} /></span>
              <p className="step-num-label">{num}</p>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="testi" id="depoimentos">
        <div className="testi-header">
          <h2>O que nossos clientes<br /><em>amam falar</em></h2>
        </div>

        <div className="testi-grid">
          {testimonials.map(([initials, name, location, text]) => (
            <div className="testi-card" key={name}>
              <div className="testi-stars">
                {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={16} fill="currentColor" />)}
              </div>
              <p className="testi-text">"{text}"</p>

              <div className="testi-author">
                <div className="testi-av">{initials}</div>
                <div>
                  <p className="testi-name">{name}</p>
                  <p className="testi-loc">{location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="cta-banner">
        <div className="cta-text">
          <h2>Bora pedir? Sua pizza dos sonhos está a um clique.</h2>
          <p>Use o cupom CASA10 e ganhe 10% de desconto no primeiro pedido.</p>
        </div>

        <div className="cta-action">
          <a href={getWhatsappLink(cartItems, total)} target="_blank" rel="noopener noreferrer" onClick={registerOrder} className="btn-white">
            <Pizza size={20} fill="currentColor" /> Pedir Agora
          </a>
        </div>
      </div>

      <footer>
        <div className="footer-top">
          <div className="footer-brand">
            <Logo footer />
            <p>A melhor pizza delivery de São Paulo. Desde 2018 entregando felicidade.</p>

            <div className="footer-contact">
              <a href={getWhatsappLink(cartItems, total)} target="_blank" rel="noopener noreferrer"><Phone size={16} /> (11) 99999-9999</a>
              <a href={`mailto:${email}`}><Mail size={16} /> {email}</a>
              <span><MapPin size={16} /> São Paulo, SP</span>
            </div>
          </div>

          <div className="footer-col">
            <h4>Cardápio</h4>
            <ul>
              <li><a href="#cardapio">Pizzas Salgadas</a></li>
              <li><a href="#cardapio">Pizzas Doces</a></li>
              <li><a href="#cardapio">Bordas Recheadas</a></li>
              <li><a href="#cardapio">Combos Família</a></li>
              <li><a href="#cardapio">Bebidas</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Empresa</h4>
            <ul>
              <li><a href="#como-funciona">Sobre Nós</a></li>
              <li><a href="#cardapio">Franquias</a></li>
              <li><a href="#depoimentos">Trabalhe Conosco</a></li>
              <li><a href="#depoimentos">Blog</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Atendimento</h4>
            <ul>
              <li><a href={getWhatsappLink(cartItems, total)}>Rastrear Pedido</a></li>
              <li><a href="#como-funciona">Política de Entrega</a></li>
              <li><a href={`mailto:${email}`}>Fale Conosco</a></li>
              <li><a href="#depoimentos">FAQ</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024 Pizza House. Todos os direitos reservados.</p>
          <p>Feito em São Paulo</p>
        </div>
      </footer>
    </>
  );
}

export default App;
