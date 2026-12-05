// The printed Zen Cafe menu, copied from photos of the cafe's own menu cards.
// Prices are in rupees and exclusive of GST (as printed). v = vegan mark, egg = "contains egg" mark.
// Re-check against the current menu before launch: prices and items change.

export const menuNote = "Prices in ₹, exclusive of GST. V = vegan. All teas are brewed fresh to order.";

export const menu = [
  {
    tab: "Coffee and cake",
    sections: [
      {
        title: "Coffee",
        icon: "cup",
        items: [
          { name: "Espresso", price: 140, v: true },
          { name: "Espresso Doppio", price: 210, v: true },
          { name: "Americano", price: 190, v: true },
          { name: "Cappuccino", price: 210 },
          { name: "Cortado", price: 155 },
          { name: "Macchiato", price: 150 },
          { name: "Flat White", price: 250 },
          { name: "Latte Macchiato", price: 230 },
          { name: "Spanish Latte", price: 275 },
          { name: "Cafe Mocha", price: 265 },
          { name: "Salted Caramel Latte", price: 275 },
        ],
      },
      {
        title: "Iced coffee",
        icon: "glass",
        items: [
          { name: "Affogato", price: 210 },
          { name: "Cold Brew", price: 200, v: true },
          { name: "Cold Brew Tonic", price: 230, v: true },
          { name: "Carbonated Coffee", price: 200, v: true },
          { name: "Iced Americano", price: 200, v: true },
          { name: "Iced Latte Macchiato", price: 240 },
          { name: "Cafe Froid", price: 210 },
          { name: "Iced Mocha", price: 275 },
          { name: "Iced Nutella Latte", price: 290 },
          { name: "Iced Caramel Latte", price: 290 },
        ],
      },
      {
        title: "Hot chocolate",
        icon: "cup",
        items: [
          { name: "Belgian", price: 310, desc: "54.5% Callebaut dark chocolate" },
          { name: "Drinking Chocolate", price: 210, desc: "Made with milk and chocolate sauce" },
        ],
      },
      {
        title: "Desserts",
        icon: "cake",
        note: "All cakes are made with organic raw sugar.",
        items: [
          { name: "Chocolate Hazelnut Ganache", price: 355 },
          { name: "Cinnamon Carrot Cake", price: 250, egg: true },
          { name: "Chocolate Walnut Brownie", price: 210, egg: true },
          { name: "Lemon Cake", price: 200, egg: true },
          { name: "Apple Cake", price: 200, egg: true },
        ],
      },
    ],
  },
  {
    tab: "Tea and cold drinks",
    sections: [
      {
        title: "Tea and infusions",
        icon: "cup",
        items: [
          { name: "Zen Tea", price: 265, v: true, desc: "A calming, zen-like infusion of antioxidant-rich, caffeine-free Rooibos tea" },
          { name: "Hot Toddy Tea", price: 195, v: true, desc: "Black tea infused with spices, lemon and honey" },
          { name: "Black Ginger Tea", price: 185, v: true, desc: "Assam tea boiled with fresh ginger" },
          { name: "Assortment of Teas", price: 185, v: true, desc: "Ask the server for available options" },
          { name: "Ginger and Mint Chai", price: 195, desc: "Milky tea brewed with fresh ginger and mint" },
          { name: "Cardamom Chai", price: 200, desc: "Milky tea brewed with freshly ground cardamom" },
          { name: "Fresh Mint, Ginger and Lemon", price: 175, v: true, desc: "Served with honey" },
          { name: "Turmeric, Ginger and Lemon", price: 175, v: true, desc: "Anti-inflammatory infusion" },
          { name: "Fresh Apple and Rosemary", price: 190, v: true, desc: "A refreshing fresh infusion served with honey" },
        ],
      },
      {
        title: "Iced and shaken",
        icon: "glass",
        items: [
          { name: "Lemon Iced Tea", price: 200, v: true, desc: "Homemade and shaken with fresh lemon and mint" },
          { name: "Peach Iced Tea", price: 250, v: true, desc: "Homemade and shaken with peach syrup" },
          { name: "Homemade Ginger Ale", price: 200, v: true, desc: "Made with fresh ginger syrup and soda" },
          { name: "Mojito", price: 200, v: true, desc: "Sugar, soda and mint. Flavours: lemon, watermelon, cucumber, orange" },
          { name: "Zen Fresca", price: 290, v: true, desc: "Calming, caffeine-free iced Rooibos tea espresso" },
          { name: "Zen Smartini", price: 310, v: true, desc: "Rooibos tea shaken with hazelnut syrup" },
          { name: "Spiced Ananas Smartini", price: 290, v: true, desc: "Fresh pineapple juice shaken with a hint of jalapeno" },
          { name: "Pineapple and Ginger Sparkler", price: 290, v: true, desc: "Fresh pineapple and ginger juice with soda" },
          { name: "Iced Chocolate Shake", price: 210, desc: "Chocolate sauce blended with milk" },
          { name: "Chocolate Brownie Shake", price: 300, egg: true, desc: "Our signature brownie blended with milk" },
        ],
      },
      {
        title: "Fresh juices",
        icon: "glass",
        items: [
          { name: "Apple, Cucumber and Basil", price: 310, v: true },
          { name: "Beetroot, Carrot and Orange", price: 310, v: true },
          { name: "Apple, Carrot and Celery", price: 310, v: true },
          { name: "Ginger, Carrot and Orange", price: 310, v: true },
          { name: "Watermelon and Basil", price: 275, v: true },
        ],
      },
      {
        title: "Health smoothies",
        icon: "glass",
        note: "Loaded with vitamins, energy and flavour.",
        items: [
          { name: "Energy Booster", price: 330, desc: "Peanut butter, banana, dates, almonds, oats, milk, honey" },
          { name: "Banana Smoothie", price: 300, desc: "Yoghurt, banana, honey, a hint of cardamom" },
        ],
      },
    ],
  },
  {
    tab: "Food",
    sections: [
      {
        title: "Mains",
        icon: "plate",
        items: [
          { name: "Mexican Bowl", price: 495, desc: "Rice, beans, salsa, lettuce, sour cream and cheese, served with chips" },
          { name: "Nachos Del Sol", price: 390, desc: "A sunny burst of salsa, beans and cheese over chips" },
          { name: "Quesadillas", price: 450, desc: "Mushroom and spinach, bean and cheese, or grilled veggie. Served with salsa and sour cream" },
          { name: "Hummus layered with Pesto and Feta", price: 430, desc: "Served with fresh herbed pita and lavash" },
        ],
      },
      {
        title: "Platters to share",
        icon: "plate",
        items: [
          { name: "Pizza Platter", price: 630, desc: "A fusion of toppings to share on a hand-rolled thin crust" },
          { name: "Mezze Platter", price: 525, desc: "Three flavours of hummus with falafels, herbed pita, lavash and salad" },
        ],
      },
      {
        title: "Soups",
        icon: "plate",
        note: "Tomato basil or mushroom.",
        items: [
          { name: "One bowl of soup", price: 265 },
          { name: "Two small bowls", price: 480 },
        ],
      },
      {
        title: "Pasta and risotto",
        icon: "plate",
        note: "Choice of sauce: Arrabiata, Pesto, Aglio e Olio or Pink.",
        items: [{ name: "Durum Wheat Pasta", price: 485 }],
      },
      {
        title: "Pizzas",
        icon: "plate",
        note: "Hand-rolled thin crust, in white or whole wheat.",
        items: [
          { name: "Pizza Margherita", price: 345, desc: "Mozzarella and basil" },
          { name: "Quattro Veggie", price: 410, desc: "Zucchini, mushroom, broccoli and olives" },
          { name: "Pizza Del Giardino", price: 375, desc: "Black olives, capsicum and onion" },
          { name: "Pizza Mediterrano", price: 495, desc: "Kalamata olives, sundried tomato, capers" },
          { name: "Pizza Al Pesto", price: 495, desc: "Fresh basil pesto, tomato and olives" },
        ],
      },
    ],
  },
];

export const menuTabs = menu.map((m) => m.tab);
