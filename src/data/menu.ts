
type Category = "burger" | "side" | "drink" | "wrap";

interface MenuItem {
  id: number;
  name: string;
  category: Category;
  price: number;
  vegan: boolean;
  spicy: boolean;
  calories: number;
  available: boolean;
}

export const menuItems: MenuItem[] = [
  {
    id: 1,
    name: "Classic Beef Burger",
    category: "burger",
    price: 89.99,
    vegan: false,
    spicy: false,
    calories: 550,
    available: true
  },
  {
    id: 2,
    name: "Vegan Chickpea Burger",
    category: "burger",
    price: 94.99,
    vegan: true,
    spicy: false,
    calories: 430,
    available: true
  },
  {
    id: 3,
    name: "Spicy Chicken Burger",
    category: "burger",
    price: 92.99,
    vegan: false,
    spicy: true,
    calories: 520,
    available: true
  },
  {
    id: 4,
    name: "Cheese Fries",
    category: "side",
    price: 39.99,
    vegan: false,
    spicy: false,
    calories: 410,
    available: true
  },
  {
    id: 5,
    name: "Sweet Potato Fries",
    category: "side",
    price: 42.99,
    vegan: true,
    spicy: false,
    calories: 360,
    available: true
  },
  {
    id: 6,
    name: "Onion Rings",
    category: "side",
    price: 37.99,
    vegan: false,
    spicy: false,
    calories: 390,
    available: false
  },
  {
    id: 7,
    name: "Coke",
    category: "drink",
    price: 24.99,
    vegan: true,
    spicy: false,
    calories: 180,
    available: true
  },
  {
    id: 8,
    name: "Diet Cola",
    category: "drink",
    price: 24.99,
    vegan: true,
    spicy: false,
    calories: 0,
    available: true
  },
  {
    id: 9,
    name: "Milkshake (Vanilla)",
    category: "drink",
    price: 34.99,
    vegan: false,
    spicy: false,
    calories: 320,
    available: true
  },
  {
    id: 10,
    name: "Vegan Chocolate Shake",
    category: "drink",
    price: 36.99,
    vegan: true,
    spicy: false,
    calories: 290,
    available: true
  },
  {
    id: 11,
    name: "Grilled Chicken Wrap",
    category: "wrap",
    price: 79.99,
    vegan: false,
    spicy: false,
    calories: 470,
    available: true
  },
  {
    id: 12,
    name: "Falafel Wrap",
    category: "wrap",
    price: 74.99,
    vegan: true,
    spicy: true,
    calories: 450,
    available: true
  }
];

