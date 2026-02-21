import { menuItems } from "./data/menu";
import "./index.css";
import { useState } from "react";
type Filter = "ALL" | "UNDER_40" | "VEGAN" | "AVAILABLE";

function Menu(){
const [filter, setFilter] = useState<Filter>("ALL");

  const filteredMenuItems = menuItems.filter(item => {
    if (filter === "UNDER_40") return item.price < 40;
    if (filter === "VEGAN") return item.vegan;
    if (filter === "AVAILABLE") return item.available;
    return true; // default state == 'ALL'
  });

    return <>
    <section id="menuSec">
    <h1>Full Menu:</h1>
     <section id="filterOptions">
         <button onClick={() => setFilter("ALL")}>All Items</button>
        <button onClick={() => setFilter("UNDER_40")}>
          Items under R40
        </button>
        <button onClick={() => setFilter("VEGAN")}>
          Vegan Items
        </button>
        <button onClick={() => setFilter("AVAILABLE")}>
          Available Items
        </button>
    </section>
   <ul>
        {filteredMenuItems.length === 0 ? (
          <p>No items match this filter.</p>
        ) : (
          filteredMenuItems.map(item => (
            <li key={item.id}>
              <p>
                {item.name} — R{item.price}
                {item.vegan && " (vegan)"}
                {!item.available && " (currenty available)"}
              </p>
            </li>
          ))
        )}
      </ul>
      </section>
    </>
    
}
    
export default Menu;
