import { useState, useEffect } from "react";

// ═══════════════════════════════════════════════
//  THEME & CONSTANTS
// ═══════════════════════════════════════════════
const T = {
  bg:        "#0D0D0D",
  surface:   "#161616",
  card:      "#1E1E1E",
  cardHov:   "#242424",
  border:    "#2A2A2A",
  gold:      "#C9963A",
  goldLight: "#E8B84B",
  goldDim:   "#8B6520",
  goldBg:    "rgba(201,150,58,0.10)",
  red:       "#C0392B",
  green:     "#27AE60",
  greenBg:   "rgba(39,174,96,0.12)",
  text:      "#F5F0E8",
  muted:     "#888880",
  subtle:    "#555550",
  white:     "#FFFFFF",
};

const GRAD = `linear-gradient(135deg, ${T.goldLight} 0%, ${T.gold} 60%, #A0722A 100%)`;

// ═══════════════════════════════════════════════
//  MENU DATA  (Bangladeshi / Indian)
// ═══════════════════════════════════════════════
const MENU = {
  "🌟 Specials": [
    { id:1,  name:"King Prawn Masala",      price:14.99, desc:"Juicy king prawns in rich spiced masala sauce",    tag:"Chef's Pick",  spice:3, veg:false },
    { id:2,  name:"Lamb Shank Nihari",       price:15.99, desc:"Slow-cooked lamb shank in aromatic nihari gravy",  tag:"Bestseller",   spice:2, veg:false },
    { id:3,  name:"Mixed Grill Platter",     price:18.99, desc:"Chicken tikka, seekh kebab & lamb chops",          tag:"Sharing",      spice:2, veg:false },
  ],
  "🍗 Starters": [
    { id:4,  name:"Chicken Tikka",           price:6.99,  desc:"Tandoor-marinated chicken, mint chutney",          tag:"",             spice:2, veg:false },
    { id:5,  name:"Seekh Kebab",             price:6.49,  desc:"Spiced minced lamb, grilled on skewer",            tag:"",             spice:2, veg:false },
    { id:6,  name:"Onion Bhaji",             price:4.99,  desc:"Crispy golden onion fritters",                     tag:"Vegan",        spice:1, veg:true  },
    { id:7,  name:"Samosa (2pcs)",           price:4.49,  desc:"Crispy pastry filled with spiced veg",             tag:"Vegan",        spice:1, veg:true  },
    { id:8,  name:"Prawn Puri",              price:7.49,  desc:"Spiced prawns on fluffy fried bread",              tag:"",             spice:2, veg:false },
  ],
  "🍛 Curry Mains": [
    { id:9,  name:"Chicken Tikka Masala",    price:11.99, desc:"Creamy tomato sauce, UK's favourite curry",        tag:"Bestseller",   spice:1, veg:false },
    { id:10, name:"Lamb Rogan Josh",         price:12.99, desc:"Tender lamb in Kashmiri spices",                   tag:"",             spice:2, veg:false },
    { id:11, name:"Prawn Bhuna",             price:13.49, desc:"Prawns dry-cooked with onion & tomato",            tag:"",             spice:3, veg:false },
    { id:12, name:"Chana Masala",            price:9.99,  desc:"Hearty chickpea curry, vegan-friendly",            tag:"Vegan",        spice:2, veg:true  },
    { id:13, name:"Paneer Butter Masala",    price:10.99, desc:"Soft paneer in buttery tomato gravy",              tag:"Vegetarian",   spice:1, veg:true  },
    { id:14, name:"Beef Korai",              price:12.49, desc:"Bangladeshi-style beef wok curry",                 tag:"",             spice:3, veg:false },
  ],
  "🍖 Grill & Tandoor": [
    { id:15, name:"Half Roast Chicken",      price:10.99, desc:"Marinated whole chicken, roasted in tandoor",      tag:"",             spice:2, veg:false },
    { id:16, name:"Lamb Tikka",              price:13.99, desc:"Cubed lamb marinated overnight, tandoor-fired",    tag:"",             spice:2, veg:false },
    { id:17, name:"Tandoori Salmon",         price:14.49, desc:"Fresh Atlantic salmon in tandoor spice rub",       tag:"",             spice:2, veg:false },
  ],
  "🍚 Rice & Bread": [
    { id:18, name:"Pilau Rice",              price:3.49,  desc:"Fragrant basmati with whole spices",               tag:"",             spice:0, veg:true  },
    { id:19, name:"Naan Bread",              price:2.99,  desc:"Soft leavened bread from tandoor",                 tag:"",             spice:0, veg:true  },
    { id:20, name:"Garlic & Cheese Naan",    price:3.99,  desc:"Loaded naan with garlic butter & cheese",          tag:"Favourite",    spice:0, veg:true  },
    { id:21, name:"Biryani (Chicken)",       price:12.99, desc:"Layered basmati & chicken, saffron-infused",       tag:"",             spice:2, veg:false },
  ],
  "🥤 Drinks": [
    { id:22, name:"Mango Lassi",             price:3.99,  desc:"Creamy yoghurt & mango drink",                    tag:"",             spice:0, veg:true  },
    { id:23, name:"Masala Chai",             price:2.99,  desc:"Spiced milk tea, homemade blend",                  tag:"",             spice:0, veg:true  },
    { id:24, name:"Sparkling Water",         price:1.99,  desc:"750ml bottle",                                     tag:"",             spice:0, veg:true  },
    { id:25, name:"Coca-Cola",               price:2.49,  desc:"330ml can",                                        tag:"",             spice:0, veg:true  },
  ],
  "🍮 Desserts": [
    { id:26, name:"Gulab Jamun",             price:4.49,  desc:"Soft milk dumplings in rose syrup",                tag:"",             spice:0, veg:true  },
    { id:27, name:"Kheer",                   price:4.49,  desc:"Bengali rice pudding with cardamom",               tag:"",             spice:0, veg:true  },
    { id:28, name:"Kulfi Ice Cream",         price:4.99,  desc:"Pistachio & rose traditional Indian ice cream",    tag:"",             spice:0, veg:true  },
  ],
};

const fmt = n => `£${Number(n).toFixed(2)}`;
const spiceLabel = n => ["","🌶","🌶🌶","🌶🌶🌶"][n] || "";
const uid = () => "#ZB" + String(Math.floor(Math.random()*9000)+1000);

// ═══════════════════════════════════════════════════════
//  SMALL COMPONENTS
// ═══════════════════════════════════════════════════════
const GoldBtn = ({ children, onClick, disabled, style={} }) => {
  const [h, setH] = useState(false);
  return (
    <button onClick={onClick} disabled={disabled}
      onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
      style={{
        background: disabled ? T.subtle : h ? `linear-gradient(135deg,#F5C842,#B8832A)` : GRAD,
        border:"none", borderRadius:10, color: disabled?"#888":T.bg,
        fontWeight:800, fontSize:14, cursor:disabled?"not-allowed":"pointer",
        padding:"12px 22px", transition:"all 0.18s",
        boxShadow: disabled?"none" : h?"0 6px 20px rgba(201,150,58,0.5)":"0 3px 12px rgba(201,150,58,0.3)",
        transform: h&&!disabled?"translateY(-1px)":"none",
        ...style,
      }}>{children}</button>
  );
};

const Tag = ({ label }) => {
  if (!label) return null;
  const colors = {
    "Bestseller":  { bg:"#2D1A00", c:"#F59E0B" },
    "Chef's Pick": { bg:"#1A0D2E", c:"#A78BFA" },
    "Vegan":       { bg:"#0D2218", c:"#34D399" },
    "Vegetarian":  { bg:"#0D2218", c:"#6EE7B7" },
    "Sharing":     { bg:"#1A1A2E", c:"#60A5FA" },
    "Favourite":   { bg:"#2D1A00", c:"#FBBF24" },
  };
  const s = colors[label] || { bg:T.border, c:T.muted };
  return (
    <span style={{
      background:s.bg, color:s.c, fontSize:10, fontWeight:700,
      padding:"2px 8px", borderRadius:20, letterSpacing:"0.4px",
      textTransform:"uppercase", border:`1px solid ${s.c}30`,
    }}>{label}</span>
  );
};

// ═══════════════════════════════════════════════════════
//  MAIN APP
// ═══════════════════════════════════════════════════════
export default function ZabiraPos() {
  const [page, setPage]         = useState("home");   // home|menu|cart|checkout|confirm
  const [orderType, setOrderType] = useState(null);   // delivery|collection|dine-in
  const [category, setCategory] = useState(Object.keys(MENU)[0]);
  const [cart, setCart]         = useState([]);
  const [search, setSearch]     = useState("");
  const [toast, setToast]       = useState(null);
  const [form, setForm]         = useState({ name:"", phone:"", address:"", postcode:"", table:"", notes:"" });
  const [payMethod, setPayMethod] = useState(null);
  const [orderId, setOrderId]   = useState(null);
  const [time, setTime]         = useState(new Date());

  useEffect(()=>{ const t=setInterval(()=>setTime(new Date()),1000); return()=>clearInterval(t); },[]);

  const notify = (msg,type="gold") => { setToast({msg,type}); setTimeout(()=>setToast(null),2500); };

  const addToCart = (item) => {
    setCart(prev => {
      const ex = prev.find(i=>i.id===item.id);
      if(ex) return prev.map(i=>i.id===item.id?{...i,qty:i.qty+1}:i);
      return [...prev,{...item,qty:1}];
    });
    notify(`✓ ${item.name} added`);
  };
  const changeQty = (id, d) => setCart(prev=>prev.map(i=>i.id===id?{...i,qty:i.qty+d}:i).filter(i=>i.qty>0));
  const cartCount = cart.reduce((s,i)=>s+i.qty,0);
  const subtotal  = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const delivery  = orderType==="delivery" ? (subtotal>=25?0:2.99) : 0;
  const total     = subtotal + delivery;

  const allItems = Object.values(MENU).flat();
  const filtered = search.trim()
    ? allItems.filter(i=>i.name.toLowerCase().includes(search.toLowerCase()))
    : MENU[category] || [];

  const placeOrder = () => {
    const id = uid();
    setOrderId(id);
    setCart([]);
    setPage("confirm");
    setPayMethod(null);
  };

  // ─── PAGE: HOME ─────────────────────────────────────────────────
  if (page==="home") return (
    <div style={{ minHeight:"100vh", background:T.bg, fontFamily:"'Outfit','Segoe UI',sans-serif", color:T.text }}>
      <Toast toast={toast}/>

      {/* HERO */}
      <div style={{
        background:`linear-gradient(180deg, #0D0D0D 0%, #1A1000 50%, #0D0D0D 100%)`,
        borderBottom:`1px solid ${T.border}`,
        padding:"60px 24px 48px", textAlign:"center", position:"relative", overflow:"hidden",
      }}>
        {/* Decorative circles */}
        <div style={{ position:"absolute",top:-60,left:"10%",width:300,height:300,borderRadius:"50%",background:"radial-gradient(circle,rgba(201,150,58,0.08),transparent 70%)",pointerEvents:"none" }}/>
        <div style={{ position:"absolute",bottom:-40,right:"5%",width:250,height:250,borderRadius:"50%",background:"radial-gradient(circle,rgba(201,150,58,0.06),transparent 70%)",pointerEvents:"none" }}/>

        <div style={{ fontSize:52, marginBottom:10 }}>🍛</div>
        <h1 style={{ fontSize:42, fontWeight:900, margin:"0 0 6px", letterSpacing:"-1.5px", color:T.text }}>
          Zabira<span style={{ background:GRAD, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}> POS</span>
        </h1>
        <p style={{ fontSize:16, color:T.muted, margin:"0 0 8px" }}>Authentic Bangladeshi & Indian Cuisine</p>
        <div style={{ display:"flex", justifyContent:"center", gap:20, fontSize:13, color:T.goldDim, marginBottom:36 }}>
          <span>📍 Cardiff, Wales</span>
          <span>🕐 {time.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})}</span>
          <span>⭐ 4.8 (320+ reviews)</span>
        </div>

        {/* Order type cards */}
        <p style={{ fontSize:14, color:T.muted, marginBottom:16, fontWeight:600, textTransform:"uppercase", letterSpacing:"1px" }}>How would you like to order?</p>
        <div style={{ display:"flex", justifyContent:"center", gap:16, flexWrap:"wrap" }}>
          {[
            { type:"delivery",   emoji:"🛵", title:"Delivery",   sub:"30–45 min · Min £15" },
            { type:"collection", emoji:"🏃", title:"Collection", sub:"15–20 min · No min" },
            { type:"dine-in",   emoji:"🪑", title:"Dine In",    sub:"Book your table" },
          ].map(o=>(
            <OrderTypeCard key={o.type} {...o}
              onClick={()=>{ setOrderType(o.type); setPage("menu"); }}/>
          ))}
        </div>
      </div>

      {/* INFO STRIP */}
      <div style={{ background:T.surface, borderBottom:`1px solid ${T.border}`, padding:"14px 24px", display:"flex", justifyContent:"center", gap:40, flexWrap:"wrap" }}>
        {[
          { icon:"🕐", label:"Open Now", val:"12:00 – 23:00" },
          { icon:"💷", label:"Delivery from", val:"Free over £25" },
          { icon:"📞", label:"Call us", val:"07474 352287" },
          { icon:"📍", label:"Address", val:"Cardiff, Wales" },
        ].map(s=>(
          <div key={s.label} style={{ textAlign:"center" }}>
            <div style={{ fontSize:20, marginBottom:2 }}>{s.icon}</div>
            <div style={{ fontSize:11, color:T.muted, fontWeight:600, textTransform:"uppercase", letterSpacing:"0.5px" }}>{s.label}</div>
            <div style={{ fontSize:13, color:T.text, fontWeight:700 }}>{s.val}</div>
          </div>
        ))}
      </div>

      {/* POPULAR */}
      <div style={{ maxWidth:1000, margin:"0 auto", padding:"40px 24px" }}>
        <h2 style={{ fontSize:22, fontWeight:800, marginBottom:20, color:T.text }}>
          🔥 Most Popular
        </h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:16 }}>
          {Object.values(MENU).flat().filter(i=>i.tag==="Bestseller"||i.tag==="Chef's Pick").map(item=>(
            <MenuCard key={item.id} item={item} onAdd={()=>{ addToCart(item); }} />
          ))}
        </div>
      </div>
      <Styles/>
    </div>
  );

  // ─── PAGE: MENU ─────────────────────────────────────────────────
  if (page==="menu") return (
    <div style={{ minHeight:"100vh", background:T.bg, fontFamily:"'Outfit','Segoe UI',sans-serif", color:T.text, display:"flex", flexDirection:"column" }}>
      <Toast toast={toast}/>

      {/* HEADER */}
      <div style={{ background:T.surface, borderBottom:`1px solid ${T.border}`, padding:"14px 20px", display:"flex", alignItems:"center", gap:14, position:"sticky", top:0, zIndex:50 }}>
        <button onClick={()=>setPage("home")} style={{ background:T.card, border:`1px solid ${T.border}`, color:T.text, borderRadius:8, padding:"7px 14px", cursor:"pointer", fontSize:18 }}>←</button>
        <div style={{ flex:1 }}>
          <div style={{ fontWeight:800, fontSize:17 }}>Zabira POS</div>
          <div style={{ fontSize:12, color:T.gold }}>
            {orderType==="delivery"?"🛵 Delivery":orderType==="collection"?"🏃 Collection":"🪑 Dine-in"}
          </div>
        </div>

        {/* Search */}
        <div style={{ position:"relative" }}>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search menu…"
            style={{ background:T.card, border:`1px solid ${T.border}`, borderRadius:20, padding:"8px 16px 8px 36px", color:T.text, fontSize:13, outline:"none", width:180, fontFamily:"inherit" }}/>
          <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", fontSize:14, color:T.muted }}>🔍</span>
        </div>

        {/* Cart button */}
        <button onClick={()=>setPage("cart")} style={{
          background: cartCount>0 ? GRAD : T.card,
          border:"none", borderRadius:10, padding:"9px 18px",
          cursor:"pointer", color: cartCount>0?T.bg:T.muted,
          fontWeight:800, fontSize:14, display:"flex", alignItems:"center", gap:8,
          boxShadow: cartCount>0?"0 4px 14px rgba(201,150,58,0.4)":"none",
        }}>
          🛒 {cartCount>0?`${cartCount} · ${fmt(total)}`:"Cart"}
        </button>
      </div>

      <div style={{ display:"flex", flex:1, overflow:"hidden" }}>
        {/* Category sidebar */}
        {!search && (
          <div style={{ width:160, background:T.surface, borderRight:`1px solid ${T.border}`, overflowY:"auto", flexShrink:0 }}>
            {Object.keys(MENU).map(cat=>(
              <button key={cat} onClick={()=>setCategory(cat)} style={{
                width:"100%", padding:"14px 16px", border:"none", textAlign:"left",
                background: category===cat ? T.goldBg : "transparent",
                borderLeft: category===cat ? `3px solid ${T.gold}` : "3px solid transparent",
                color: category===cat ? T.gold : T.muted,
                cursor:"pointer", fontSize:13, fontWeight:700, transition:"all 0.15s",
              }}>{cat}</button>
            ))}
          </div>
        )}

        {/* Items grid */}
        <div style={{ flex:1, overflowY:"auto", padding:20 }}>
          {search && <div style={{ fontSize:13, color:T.muted, marginBottom:14 }}>Showing {filtered.length} result(s) for "{search}"</div>}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:14 }}>
            {filtered.map(item=>(
              <MenuCard key={item.id} item={item} onAdd={()=>addToCart(item)} inCart={cart.find(i=>i.id===item.id)?.qty||0}/>
            ))}
          </div>
        </div>
      </div>
      <Styles/>
    </div>
  );

  // ─── PAGE: CART ─────────────────────────────────────────────────
  if (page==="cart") return (
    <div style={{ minHeight:"100vh", background:T.bg, fontFamily:"'Outfit','Segoe UI',sans-serif", color:T.text }}>
      <Toast toast={toast}/>
      <div style={{ maxWidth:640, margin:"0 auto", padding:"24px 16px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:24 }}>
          <button onClick={()=>setPage("menu")} style={{ background:T.card, border:`1px solid ${T.border}`, color:T.text, borderRadius:8, padding:"7px 14px", cursor:"pointer", fontSize:18 }}>←</button>
          <h2 style={{ margin:0, fontWeight:800, fontSize:22 }}>Your Order</h2>
          <span style={{ marginLeft:"auto", fontSize:13, color:T.gold, fontWeight:700 }}>
            {orderType==="delivery"?"🛵 Delivery":orderType==="collection"?"🏃 Collection":"🪑 Dine-in"}
          </span>
        </div>

        {cart.length===0 ? (
          <div style={{ textAlign:"center", padding:"80px 0", color:T.muted }}>
            <div style={{ fontSize:56, marginBottom:14 }}>🛒</div>
            <div style={{ fontSize:18, fontWeight:700, marginBottom:6 }}>Your cart is empty</div>
            <GoldBtn onClick={()=>setPage("menu")} style={{ marginTop:16 }}>Browse Menu</GoldBtn>
          </div>
        ) : (
          <>
            <div style={{ background:T.surface, borderRadius:16, border:`1px solid ${T.border}`, overflow:"hidden", marginBottom:16 }}>
              {cart.map((item,i)=>(
                <div key={item.id} style={{
                  display:"flex", alignItems:"center", gap:14, padding:"16px 18px",
                  borderBottom: i<cart.length-1?`1px solid ${T.border}`:"none",
                }}>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:700, fontSize:15, marginBottom:2 }}>{item.name}</div>
                    <div style={{ fontSize:13, color:T.muted }}>{fmt(item.price)} each</div>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <button onClick={()=>changeQty(item.id,-1)} style={{ width:30,height:30,borderRadius:8,border:`1px solid ${T.border}`,background:T.card,color:T.text,cursor:"pointer",fontSize:16,fontWeight:700 }}>−</button>
                    <span style={{ fontWeight:800, fontSize:15, minWidth:20, textAlign:"center" }}>{item.qty}</span>
                    <button onClick={()=>changeQty(item.id,+1)} style={{ width:30,height:30,borderRadius:8,border:"none",background:GRAD,color:T.bg,cursor:"pointer",fontSize:16,fontWeight:700 }}>+</button>
                  </div>
                  <div style={{ fontWeight:800, fontSize:15, color:T.gold, minWidth:56, textAlign:"right" }}>{fmt(item.price*item.qty)}</div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div style={{ background:T.surface, borderRadius:16, border:`1px solid ${T.border}`, padding:"18px 20px", marginBottom:16 }}>
              <div style={{ display:"flex",justifyContent:"space-between",fontSize:14,color:T.muted,marginBottom:8 }}><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
              {orderType==="delivery" && (
                <div style={{ display:"flex",justifyContent:"space-between",fontSize:14,color:subtotal>=25?T.green:T.muted,marginBottom:8 }}>
                  <span>Delivery {subtotal>=25&&"(Free over £25 ✓)"}</span>
                  <span>{subtotal>=25?"FREE":fmt(delivery)}</span>
                </div>
              )}
              <div style={{ height:1, background:T.border, margin:"10px 0" }}/>
              <div style={{ display:"flex",justifyContent:"space-between",fontWeight:800,fontSize:20,color:T.text }}>
                <span>Total</span><span style={{ color:T.gold }}>{fmt(total)}</span>
              </div>
            </div>

            <GoldBtn onClick={()=>setPage("checkout")} style={{ width:"100%", padding:"15px", fontSize:16 }}>
              Proceed to Checkout →
            </GoldBtn>
          </>
        )}
      </div>
      <Styles/>
    </div>
  );

  // ─── PAGE: CHECKOUT ──────────────────────────────────────────────
  if (page==="checkout") return (
    <div style={{ minHeight:"100vh", background:T.bg, fontFamily:"'Outfit','Segoe UI',sans-serif", color:T.text }}>
      <Toast toast={toast}/>
      <div style={{ maxWidth:620, margin:"0 auto", padding:"24px 16px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:24 }}>
          <button onClick={()=>setPage("cart")} style={{ background:T.card, border:`1px solid ${T.border}`, color:T.text, borderRadius:8, padding:"7px 14px", cursor:"pointer", fontSize:18 }}>←</button>
          <h2 style={{ margin:0, fontWeight:800, fontSize:22 }}>Checkout</h2>
        </div>

        {/* Customer details */}
        <Section title="👤 Your Details">
          <Row><Input label="Full Name *" val={form.name} onChange={v=>setForm({...form,name:v})} placeholder="e.g. Ahmed Ali"/></Row>
          <Row><Input label="Phone Number *" val={form.phone} onChange={v=>setForm({...form,phone:v})} placeholder="07xxx xxxxxx" type="tel"/></Row>
          {orderType==="delivery" && <>
            <Row><Input label="Delivery Address *" val={form.address} onChange={v=>setForm({...form,address:v})} placeholder="House number & street"/></Row>
            <Row><Input label="Postcode *" val={form.postcode} onChange={v=>setForm({...form,postcode:v})} placeholder="CF23 9EP"/></Row>
          </>}
          {orderType==="dine-in" && <Row><Input label="Table Number" val={form.table} onChange={v=>setForm({...form,table:v})} placeholder="e.g. Table 5"/></Row>}
          <Row><Input label="Special Instructions" val={form.notes} onChange={v=>setForm({...form,notes:v})} placeholder="Allergies, requests…"/></Row>
        </Section>

        {/* Payment */}
        <Section title="💳 Payment Method">
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {[
              { m:"card",        i:"💳", l:"Pay by Card",        s:"Visa, Mastercard, Amex" },
              { m:"cash",        i:"💵", l:"Cash on Delivery",   s:orderType==="collection"?"Cash on Collection":"Cash at door" },
              { m:"contactless", i:"📱", l:"Contactless / Apple Pay", s:"Tap to pay" },
            ].map(p=>(
              <button key={p.m} onClick={()=>setPayMethod(p.m)} style={{
                display:"flex", alignItems:"center", gap:14, padding:"14px 16px",
                borderRadius:12, cursor:"pointer",
                border:`2px solid ${payMethod===p.m?T.gold:T.border}`,
                background: payMethod===p.m?T.goldBg:T.surface,
                color:T.text, transition:"all 0.15s",
              }}>
                <span style={{ fontSize:24 }}>{p.i}</span>
                <div style={{ flex:1, textAlign:"left" }}>
                  <div style={{ fontWeight:700, fontSize:14 }}>{p.l}</div>
                  <div style={{ fontSize:12, color:T.muted }}>{p.s}</div>
                </div>
                {payMethod===p.m && <span style={{ color:T.gold, fontSize:20 }}>✓</span>}
              </button>
            ))}
          </div>
        </Section>

        {/* Order summary */}
        <Section title="🧾 Order Summary">
          {cart.map(i=>(
            <div key={i.id} style={{ display:"flex",justifyContent:"space-between",fontSize:14,padding:"5px 0",borderBottom:`1px solid ${T.border}` }}>
              <span style={{ color:T.muted }}>{i.name} ×{i.qty}</span>
              <span style={{ fontWeight:700 }}>{fmt(i.price*i.qty)}</span>
            </div>
          ))}
          {orderType==="delivery" && (
            <div style={{ display:"flex",justifyContent:"space-between",fontSize:14,padding:"5px 0",borderBottom:`1px solid ${T.border}` }}>
              <span style={{ color:T.muted }}>Delivery</span>
              <span style={{ color:subtotal>=25?T.green:T.text, fontWeight:700 }}>{subtotal>=25?"FREE":fmt(delivery)}</span>
            </div>
          )}
          <div style={{ display:"flex",justifyContent:"space-between",fontWeight:800,fontSize:18,paddingTop:10,color:T.text }}>
            <span>Total</span><span style={{ color:T.gold }}>{fmt(total)}</span>
          </div>
        </Section>

        <GoldBtn
          onClick={placeOrder}
          disabled={!form.name||!form.phone||!payMethod||(orderType==="delivery"&&(!form.address||!form.postcode))}
          style={{ width:"100%", padding:"16px", fontSize:16, marginTop:8 }}>
          Place Order {fmt(total)} →
        </GoldBtn>
        <div style={{ textAlign:"center", fontSize:12, color:T.subtle, marginTop:12 }}>🔒 Secure checkout · Your data is safe</div>
      </div>
      <Styles/>
    </div>
  );

  // ─── PAGE: CONFIRMATION ──────────────────────────────────────────
  if (page==="confirm") return (
    <div style={{ minHeight:"100vh", background:T.bg, fontFamily:"'Outfit','Segoe UI',sans-serif", color:T.text, display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
      <div style={{ maxWidth:480, width:"100%", textAlign:"center" }}>
        <div style={{ fontSize:72, marginBottom:16, animation:"bounce 0.6s ease" }}>✅</div>
        <h1 style={{ fontSize:28, fontWeight:900, marginBottom:8 }}>Order Confirmed!</h1>
        <div style={{
          background: GRAD, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
          fontSize:32, fontWeight:900, marginBottom:16, letterSpacing:"-0.5px",
        }}>{orderId}</div>

        <div style={{ background:T.surface, borderRadius:16, border:`1px solid ${T.border}`, padding:"24px", marginBottom:24, textAlign:"left" }}>
          <div style={{ display:"flex",justifyContent:"space-between",marginBottom:10,fontSize:14 }}>
            <span style={{ color:T.muted }}>Order type</span>
            <span style={{ fontWeight:700, textTransform:"capitalize" }}>{orderType}</span>
          </div>
          <div style={{ display:"flex",justifyContent:"space-between",marginBottom:10,fontSize:14 }}>
            <span style={{ color:T.muted }}>Estimated time</span>
            <span style={{ fontWeight:700, color:T.gold }}>
              {orderType==="delivery"?"30–45 mins":orderType==="collection"?"15–20 mins":"Being prepared now"}
            </span>
          </div>
          <div style={{ display:"flex",justifyContent:"space-between",fontSize:14 }}>
            <span style={{ color:T.muted }}>Payment</span>
            <span style={{ fontWeight:700, color:T.green }}>✓ Confirmed</span>
          </div>
        </div>

        <div style={{ background:T.goldBg, border:`1px solid ${T.goldDim}`, borderRadius:12, padding:"14px 16px", marginBottom:24, fontSize:14, color:T.text }}>
          📱 We'll send updates to your phone. Thank you for ordering from <strong>Zabira POS</strong>!
        </div>

        <GoldBtn onClick={()=>{ setPage("home"); setOrderType(null); setForm({name:"",phone:"",address:"",postcode:"",table:"",notes:""}); }}
          style={{ width:"100%", padding:"15px", fontSize:16 }}>
          🍛 Order Again
        </GoldBtn>
      </div>
      <Styles/>
    </div>
  );
}

// ─── HELPER COMPONENTS ───────────────────────────────────────────
function MenuCard({ item, onAdd, inCart=0 }) {
  const [h, setH] = useState(false);
  return (
    <div onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} style={{
      background: h?T.cardHov:T.card, border:`1px solid ${h?T.goldDim:T.border}`,
      borderRadius:14, overflow:"hidden", transition:"all 0.18s",
      boxShadow: h?"0 8px 24px rgba(0,0,0,0.4)":"none",
      transform: h?"translateY(-2px)":"none",
    }}>
      <div style={{ padding:"18px 16px 14px" }}>
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8,gap:8 }}>
          <div style={{ fontWeight:700, fontSize:15, color:T.text, lineHeight:1.3 }}>{item.name}</div>
          <Tag label={item.tag}/>
        </div>
        <div style={{ fontSize:12, color:T.muted, marginBottom:10, lineHeight:1.5 }}>{item.desc}</div>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div>
            <span style={{ fontWeight:800, fontSize:17, color:T.gold }}>{fmt(item.price)}</span>
            {item.spice>0 && <span style={{ fontSize:11, marginLeft:8 }}>{spiceLabel(item.spice)}</span>}
            {item.veg && <span style={{ fontSize:11, marginLeft:6, color:"#34D399" }}>🌿</span>}
          </div>
          <button onClick={onAdd} style={{
            background: inCart>0 ? GRAD : T.surface,
            border:`1px solid ${inCart>0?T.gold:T.border}`,
            borderRadius:8, padding:"7px 14px", cursor:"pointer",
            color: inCart>0?T.bg:T.muted, fontWeight:700, fontSize:13,
            transition:"all 0.15s",
          }}>
            {inCart>0 ? `+1 (${inCart})` : "+ Add"}
          </button>
        </div>
      </div>
    </div>
  );
}

function OrderTypeCard({ emoji, title, sub, onClick }) {
  const [h,setH]=useState(false);
  return (
    <div onClick={onClick} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)} style={{
      background: h?T.goldBg:T.card, border:`2px solid ${h?T.gold:T.border}`,
      borderRadius:16, padding:"24px 32px", cursor:"pointer", minWidth:170,
      transition:"all 0.18s", transform:h?"translateY(-3px)":"none",
      boxShadow:h?"0 10px 30px rgba(201,150,58,0.25)":"none",
    }}>
      <div style={{ fontSize:38, marginBottom:10 }}>{emoji}</div>
      <div style={{ fontWeight:800, fontSize:17, color:T.text, marginBottom:4 }}>{title}</div>
      <div style={{ fontSize:12, color:T.muted }}>{sub}</div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ background:T.surface, borderRadius:16, border:`1px solid ${T.border}`, padding:"18px 20px", marginBottom:16 }}>
      <div style={{ fontWeight:800, fontSize:15, marginBottom:14, color:T.text }}>{title}</div>
      {children}
    </div>
  );
}
function Row({ children }) { return <div style={{ marginBottom:12 }}>{children}</div>; }
function Input({ label, val, onChange, placeholder, type="text" }) {
  return (
    <div>
      <label style={{ fontSize:12, color:T.muted, fontWeight:600, display:"block", marginBottom:5, textTransform:"uppercase", letterSpacing:"0.4px" }}>{label}</label>
      <input type={type} value={val} onChange={e=>onChange(e.target.value)} placeholder={placeholder}
        style={{ width:"100%", background:T.card, border:`1px solid ${T.border}`, borderRadius:9, padding:"11px 14px", color:T.text, fontSize:14, outline:"none", fontFamily:"inherit", transition:"border 0.15s" }}
        onFocus={e=>e.target.style.borderColor=T.gold}
        onBlur={e=>e.target.style.borderColor=T.border}
      />
    </div>
  );
}
function Toast({ toast }) {
  if(!toast) return null;
  return (
    <div style={{
      position:"fixed",top:20,left:"50%",transform:"translateX(-50%)",
      background: toast.type==="gold"?T.gold:T.red,
      color: toast.type==="gold"?T.bg:T.white,
      padding:"10px 24px", borderRadius:30, fontSize:14, fontWeight:700,
      zIndex:9999, boxShadow:"0 6px 24px rgba(0,0,0,0.4)",
      animation:"slideDown 0.25s ease", whiteSpace:"nowrap",
    }}>{toast.msg}</div>
  );
}
function Styles() {
  return <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap');
    *{box-sizing:border-box;margin:0;padding:0}
    @keyframes slideDown{from{opacity:0;transform:translateX(-50%) translateY(-12px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}
    @keyframes bounce{0%,100%{transform:scale(1)}50%{transform:scale(1.2)}}
    ::-webkit-scrollbar{width:5px;height:5px}
    ::-webkit-scrollbar-thumb{background:#333;border-radius:99px}
    input::placeholder{color:#555}
  `}</style>;
}

