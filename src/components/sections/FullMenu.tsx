"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type MenuCategory = "appetizers" | "mains" | "sides" | "desserts" | "drinks";

interface MenuItem {
  name: string;
  description: string;
  price: string;
}

const menuData: Record<MenuCategory, { label: string; items: MenuItem[] }> = {
  appetizers: {
    label: "Appetizers",
    items: [
      { name: "Tostones con Mojo", description: "Twice-fried green plantains with garlic mojo sauce", price: "18,000 UGX" },
      { name: "Empanadas de Carne", description: "Golden pastry filled with seasoned ground beef", price: "15,000 UGX" },
      { name: "Yuca Frita", description: "Crispy fried cassava served with mojo sauce", price: "14,000 UGX" },
      { name: "Croquetas de Jamón", description: "Creamy ham croquettes with a crispy breadcrumb coating", price: "12,000 UGX" },
      { name: "Cuban Black Bean Soup", description: "Rich and hearty black bean soup with garnishes", price: "16,000 UGX" },
    ],
  },
  mains: {
    label: "Mains",
    items: [
      { name: "Ropa Vieja", description: "Shredded beef in tomato-wine sauce with rice, beans & maduros", price: "45,000 UGX" },
      { name: "Cubano Sandwich", description: "Pressed sandwich with roast pork, ham, Swiss & pickles", price: "35,000 UGX" },
      { name: "Lechón Asado", description: "Slow-roasted marinated pork with mojo and citrus", price: "42,000 UGX" },
      { name: "Picadillo a la Cubana", description: "Seasoned ground beef with olives, raisins & rice", price: "38,000 UGX" },
      { name: "Arroz con Pollo", description: "Classic chicken and yellow rice with vegetables", price: "35,000 UGX" },
      { name: "Vaca Frita", description: "Crispy shredded flank steak with lime and garlic", price: "40,000 UGX" },
    ],
  },
  sides: {
    label: "Sides",
    items: [
      { name: "Black Beans & Rice", description: "Traditional Cuban-style black beans over white rice", price: "12,000 UGX" },
      { name: "Maduros", description: "Sweet fried ripe plantains", price: "10,000 UGX" },
      { name: "Yuca con Mojo", description: "Boiled cassava with garlic mojo sauce", price: "10,000 UGX" },
      { name: "Cuban Salad", description: "Fresh lettuce, tomato, avocado with citrus vinaigrette", price: "12,000 UGX" },
    ],
  },
  desserts: {
    label: "Desserts",
    items: [
      { name: "Flan Cubano", description: "Classic caramel custard — silky, smooth, irresistible", price: "15,000 UGX" },
      { name: "Tres Leches Cake", description: "Sponge cake soaked in three milks with whipped cream", price: "18,000 UGX" },
      { name: "Arroz con Leche", description: "Creamy cinnamon rice pudding", price: "12,000 UGX" },
      { name: "Churros con Chocolate", description: "Crispy cinnamon churros with warm chocolate dip", price: "14,000 UGX" },
    ],
  },
  drinks: {
    label: "Drinks",
    items: [
      { name: "Cuban Coffee (Cafecito)", description: "Strong, sweet espresso shot — a Cuban classic", price: "8,000 UGX" },
      { name: "Mojito Clásico", description: "Fresh mint, lime, sugar, rum and soda water", price: "25,000 UGX" },
      { name: "Cuba Libre", description: "Premium rum and cola with fresh lime", price: "22,000 UGX" },
      { name: "Fresh Fruit Juice", description: "Seasonal fresh-squeezed juice (mango, passion, watermelon)", price: "12,000 UGX" },
      { name: "Materva", description: "Traditional Cuban yerba mate soft drink", price: "8,000 UGX" },
    ],
  },
};

const categories: MenuCategory[] = ["appetizers", "mains", "sides", "desserts", "drinks"];

export function FullMenu() {
  const [activeTab, setActiveTab] = useState<MenuCategory>("mains");

  return (
    <section id="menu" className="py-20 md:py-28 lg:py-32 bg-muted/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-accent text-sm font-medium uppercase tracking-wider mb-4">
            <span className="w-8 h-[1px] bg-accent/60" />
            Our Menu
            <span className="w-8 h-[1px] bg-accent/60" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Flavors of Cuba
          </h2>
          <p className="mt-4 text-foreground/60 max-w-xl mx-auto">
            From classic appetizers to indulgent desserts — every item is made
            from scratch with love.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeTab === cat
                  ? "bg-primary text-white shadow-lg shadow-primary/20"
                  : "bg-surface text-foreground/60 hover:text-foreground hover:bg-surface/80"
              }`}
            >
              {menuData[cat].label}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {menuData[activeTab].items.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="flex items-start justify-between p-5 bg-muted rounded-[var(--radius-card)] border border-border/50 hover:border-primary/20 transition-colors"
              >
                <div className="flex-1 pr-4">
                  <h3 className="font-heading font-semibold text-foreground text-base">
                    {item.name}
                  </h3>
                  <p className="text-foreground/50 text-sm mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <span className="text-accent font-heading font-semibold text-sm whitespace-nowrap">
                  {item.price}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
