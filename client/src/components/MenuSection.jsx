import { useState } from "react";
import Reveal from "./Reveal";

export const menuData = {
  Starters: [
    { name: "Charred Corn Fritters", desc: "Sweet corn, spring onion, lime yogurt dip.", price: "₹260", img: "https://images.unsplash.com/photo-1541014741259-de529411b96a?w=400&q=80" },
    { name: "Beet Carpaccio", desc: "Thin roasted beets, whipped feta, candied walnuts.", price: "₹290", img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&q=80" },
    { name: "Zest Wings", desc: "Citrus-glazed chicken wings, chili flakes.", price: "₹340", img: "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=400&q=80" },
  ],
  Mains: [
    { name: "Green Chili Pasta", desc: "Hand-rolled pasta, bright green chili herb sauce.", price: "₹460", img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80" },
    { name: "Smoky Paneer Tacos", desc: "Charred paneer, mango salsa, chipotle crema.", price: "₹380", img: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400&q=80" },
    { name: "Citrus Basil Bowl", desc: "Grilled greens, orange segments, toasted seeds.", price: "₹420", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80" },
    { name: "Herb Butter Steak", desc: "Grilled sirloin, herb butter, roasted potatoes.", price: "₹680", img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=400&q=80" },
  ],
  Desserts: [
    { name: "Mango Basil Tart", desc: "Buttery tart shell, mango curd, basil sugar.", price: "₹220", img: "https://images.unsplash.com/photo-1519915028121-7d3463d5b1ff?w=400&q=80" },
    { name: "Dark Chocolate Zest Cake", desc: "Orange zest infused chocolate cake.", price: "₹240", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80" },
  ],
  Drinks: [
    { name: "Cucumber Mint Cooler", desc: "Fresh cucumber, mint, lime soda.", price: "₹180", img: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&q=80" },
    { name: "Citrus Spritz", desc: "Blood orange, soda, fresh herbs.", price: "₹210", img: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400&q=80" },
  ],
};

export default function MenuSection({ compact = false }) {
  const categories = Object.keys(menuData);
  const [active, setActive] = useState(categories[0]);
  const shown = compact ? menuData[active].slice(0, 3) : menuData[active];

  return (
    <>
      <div className="menu-tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`menu-tab ${active === cat ? "active" : ""}`}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid">
        {shown.map((dish, i) => (
          <Reveal key={dish.name} className={`reveal-delay-${i % 3}`}>
            <div className="card card-img">
              <div className="card-img-wrap">
                <img src={dish.img} alt={dish.name} loading="lazy" />
              </div>
              <div className="card-body">
                <h3>{dish.name}</h3>
                <p>{dish.desc}</p>
                <span className="price">{dish.price}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
