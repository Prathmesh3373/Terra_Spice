import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Menu,
  MessageCircle,
  Phone,
  Star,
  X,
} from "lucide-react";
import {
  address,
  googleReviewUrl,
  instagramUrl,
  mapsEmbedUrl,
  mapsUrl,
  navItems,
  phoneDisplay,
} from "./data";
import { images } from "./assets/images";
import { reservationMessage, whatsappUrl } from "./utils/whatsapp";

const marqueeText = "PURE VEG - ROOFTOP DINING - CELEBRATIONS - RAJARAMPURI - KOLHAPUR - ";

const navigateTo = (path) => {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const menuPanels = [
  ["Indian", "Paneer Tikka, Dal Tadka, tandoor smoke", images.indianPaneer],
  ["Chinese", "Veg sizzlers, crisp starters, wok-fired comfort", images.chineseNoodles],
  ["Continental", "Pastas, pizzas, salads and continental comfort", images.italianSalad],
  ["Mocktails & Desserts", "Fresh pours, signature desserts, celebration finishes", images.menuBeverages],
];

const menuSections = [
  {
    chapter: "Indian",
    title: "Soups",
    image: images.indianSoup,
    items: [
      ["Cream of Tomato Soup", "Classic, creamy blend of fresh tomatoes and herbs.", "190"],
      ["Oriental Clear Soup", "Light and savory soup infused with ginger, garlic, and crisp seasonal vegetables.", "170"],
      ["Sweet Corn Soup", "Velvety corn soup with tender golden corn and subtle savory notes.", "190"],
      ["Hot N Sour Soup", "Bold, zesty soup with spicy chilli, tangy vinegar, and crunchy vegetables.", "190"],
      ["Lemon Coriander Soup", "Refreshing coriander soup with lemon and fresh coriander aroma.", "170"],
      ["Cream of Veg Soup", "Smooth garden vegetable soup finished with rich cream.", "190"],
      ["Manchow Soup", "Soy-based Indo-Chinese soup topped with crispy noodles.", "190"],
      ["Talumein Soup", "Ginger-infused soup with tender noodles and garden vegetables.", "210"],
      ["Khao Suey Soup", "Coconut milk curry soup served with noodles and crunchy toppings.", "210"],
    ],
  },
  {
    chapter: "Indian",
    title: "Paneer Starters",
    image: images.indianStarter,
    items: [
      ["Paneer Tikka Shashlik", "Cottage cheese with capsicum, onion, tomato, marinade, lemon juice, and chaat masala.", "320"],
      ["Paneer Pudina Tikka", "Cottage cheese with mint, coriander, ginger garlic paste, and lemon juice.", "320"],
      ["Kurkura Paneer Tikka", "Spiced hung-curd paneer with crisp papadum crust.", "320"],
      ["Paneer Malai Tikka", "Cottage cheese with processed cheese, mild spices, and cashew cream marinade.", "320"],
      ["Lehsuni Paneer Tikka", "Paneer with hung curd, garlic chutney, fennel, and kachchi garam masala.", "320"],
      ["Dahi Khasta Kabab", "Fresh cottage cheese and flavoured hung curd, panko crusted.", "340"],
      ["Paneer Achari Tikka", "Paneer with pickle and classic tandoori marinade.", "320"],
      ["Paneer Margherita Tikka", "Cottage cheese with mozzarella stuffing and pizza sauce.", "340"],
      ["Paneer Gilafi Seekh Kabab", "Paneer seekh with cheese, pimentos, and spices.", "320"],
      ["Junglee Paneer Tikka", "Paneer with mint, spinach, green chillies, spicy and tangy.", "320"],
      ["Dahi Ke Sholay", "Cottage cheese, hung curd, bell pepper, and bread, fried.", "320"],
    ],
  },
  {
    chapter: "Indian",
    title: "Veg Starters",
    image: images.aboutFood,
    items: [
      ["Hara Bhara Kabab", "Green veggies, bread crumbs, and spices.", "290"],
      ["Veg. Galoti Kabab", "Chopped vegetables with mushroom and cheese stuffing.", "340"],
      ["Veg. Seekh Kabab", "Tandoor-roasted mixed vegetables with sesame seed coating.", "290"],
      ["Veg Kurkure", "Mixed vegetables, crunchy and crispy Indian spices.", "290"],
      ["Tandoori Stuff Aloo", "Vegetables stuffed in potato and marinated with tandoori red masala.", "340"],
      ["Cheesy Mushroom Tikka", "Processed cheese and garlic stuffing with smooth marinade.", "320"],
      ["Tandoori Soya Chaap", "Soya tikka with curd and mild spice.", "290"],
      ["Soya Achari Tikka", "Soya with pickle marinade and hung curd marination.", "290"],
      ["Hariyali Soya Chaap", "Soya with coriander, mint, and lime juice.", "290"],
    ],
  },
  {
    chapter: "Indian",
    title: "The Main Plate - Paneer",
    image: images.indianPaneer,
    items: [
      ["Paneer Takatak", "Paneer with capsicum, tomato, and special masala mix.", "360"],
      ["Paneer Birbali", "Stuffed paneer with cashew gravy, onion gravy, fruit cocktail, sweet and salt.", "370"],
      ["Kadhai Paneer", "Paneer, capsicum, tomato slices, and duet of red-brown curries.", "360"],
      ["Paneer Lababdar", "Paneer with capsicum-onion tomato fondue and butter.", "370"],
      ["Paneer Butter Masala", "Paneer with chopped masala and cream.", "360"],
      ["Paneer Tawa Masala", "Paneer with ajwain and spice flavours in thick gravy.", "360"],
      ["Palak Paneer", "Spinach and fresh cottage cheese.", "360"],
      ["Paneer Tikka Masala", "Grilled paneer tikkas with chopped masala and red-brown gravies.", "360"],
      ["Matar Paneer", "Paneer, matar, and cheese gravy.", "340"],
      ["Shahi Paneer", "Paneer with white gravy and cream.", "370"],
      ["Paneer Dhaniya Adraki", "Paneer with ginger and dry coriander tossed gravy.", "360"],
      ["Paneer Methi Malai", "Paneer with kasoori methi and cream.", "370"],
      ["Paneer Bhurji", "Minced paneer with cheese gravy.", "340"],
      ["Paneer Do Pyaza", "Paneer, onion, and rich tomato gravy.", "340"],
      ["Paneer Pasanda", "Paneer triangles stuffed with dry fruit in mild yellow gravy.", "370"],
      ["Paneer Handi", "Paneer with tomato, onion, capsicum, and mild duet gravy.", "360"],
      ["Paneer Kali Mirch", "Paneer in salt-and-sweet yellow gravy.", "370"],
    ],
  },
  {
    chapter: "Indian",
    title: "The Main Plate - Vegetables",
    image: images.generatedIndianVegetableCurry,
    items: [
      ["Malai Kofta", "Stuffed cheese balls with cashew cream gravy.", "380"],
      ["Mushroom Masala", "Grilled mushrooms in thick flavoured masala.", "360"],
      ["Veg. Kolhapuri", "Mixed vegetables, paneer, and Kolhapuri spices.", "340"],
      ["Navratan Korma", "Creamy vegetables, paneer, cocktail fruits, and dry fruits.", "360"],
      ["Mix Vegetable", "Garden vegetables with chopped masala.", "340"],
      ["Pindi Chana - Chole", "Flavoured chickpeas with ginger and burnt cumin.", "320"],
      ["Soya Chaap Lababdar", "Soya chaap with capsicum tomato-onion fondue and butter.", "360"],
      ["Veg. Bhuna Masala", "Vegetable balls with chopped masalas and thick gravy.", "360"],
      ["Aloo Jeera", "Potatoes with cumin-scented chopped masala.", "300"],
      ["Soya Chaap Masala", "Roasted soya chaap with tomato onion sauce and cream.", "360"],
      ["Veg Jalfrezi", "Mixed boiled vegetables, sweet and salty.", "340"],
      ["Kaju Masala", "Roasted cashew in tomato-onion-cashew gravy.", "360"],
      ["Sham Savera Kofta", "Palak kofta balls with paneer stuffing in tangy tomato gravy.", "380"],
      ["Veg Kofta Curry", "Mixed vegetable kofta with mild spices.", "340"],
      ["Veg. Diwali Handi", "Vegetables, spinach, mint, tomato-onion gravy, and paneer.", "340"],
    ],
  },
  {
    chapter: "Indian",
    title: "The Main Plate - Dal",
    image: images.indianDal,
    items: [
      ["Dal Makhani", "Black lentil delicacy simmered overnight with creamy butter and smoky spices.", "380"],
      ["Dal Tadka", "Onion, garlic, cumin, and tomato tadka.", "320"],
      ["Dal Fry", "Mixed lentils with Indian-inspired flavours.", "290"],
    ],
  },
  {
    chapter: "Indian",
    title: "The Main Plate - Rice",
    image: images.indianRice,
    items: [
      ["Plain Steam Rice", "Long-grain basmati rice steamed to perfection.", "210"],
      ["Jeera Rice", "Basmati rice tempered with toasted cumin seeds and cilantro.", "240"],
      ["Veg Pulao", "Basmati rice with seasonal vegetables and aromatic spices.", "270"],
      ["Navratan Pulao", "Basmati rice with vegetables, dried fruits, nuts, and saffron.", "370"],
      ["Khuska Rice", "Spiced plain rice cooked in vegetable stock and whole spices.", "350"],
      ["Ghee Rice", "Basmati rice tempered with ghee and mild spices.", "270"],
      ["Dal Khichadi", "Soft-cooked rice and yellow lentils tempered with aromatic ghee.", "240"],
      ["Veg Dum Biryani", "Vegetables and basmati rice slow-cooked on dum.", "370"],
      ["Paneer Tikka Dum Biryani", "Basmati rice layered with clay-oven roasted paneer.", "390"],
      ["Veg Hyderabadi Dum Biryani", "Slow-cooked basmati rice and vegetables with old Hyderabad flavours.", "390"],
      ["Soya Chaap Dum Biryani", "Marinated soya chaap layered with basmati rice and spices.", "370"],
    ],
  },
  {
    chapter: "Indian",
    title: "The Main Plate - Roti",
    image: images.indianRoti,
    items: [
      ["Roti - Plain / Butter", "Wheat.", "40/50"],
      ["Naan - Plain / Butter", "Maida.", "60/70"],
      ["Garlic Naan", "Garlic and coriander finished with melted butter.", "80"],
      ["Spicy Garlic Naan", "Garlic naan with green chilli chops.", "90"],
      ["Cheese Garlic Naan", "Stuffed with cheese and minced garlic.", "120"],
      ["Laccha Parantha", "Wheat.", "70"],
      ["Kulcha", "Wheat.", "70"],
      ["Onion Kulcha", "Stuffed with onions, tangy spices, and herbs.", "90"],
      ["Aloo Pyaz Kulcha", "Stuffed with mashed potatoes, onion, and spices.", "120"],
      ["Vegetable Kulcha", "Stuffed with seasoned garden vegetables and herbs.", "120"],
      ["Amritsari Kulcha", "Stuffed with chole and served with 100ml chole.", "170"],
      ["Bhature (2pc)", "Soft, traditional accompaniment to spicy chole.", "100"],
    ],
  },
  {
    chapter: "Indian",
    title: "To Accompany",
    image: images.generatedRaita,
    items: [
      ["Raita", "Boondi / mix veg / pineapple.", "110/130/150"],
      ["Mixed Green Salad", "Seasonal greens, cucumber, and ripe tomatoes tossed with lemon.", "120"],
      ["Papad", "Roasted / fried / masala.", "40/50/70"],
      ["French Fries", "Classic salted / peri peri.", "190/210"],
    ],
  },
  {
    chapter: "Chinese",
    title: "Chinese Starters",
    image: images.generatedMashroom,
    items: [
      ["Veg. Spring Rolls", "", "340"],
      ["Veg Manchurian", "Dry / gravy.", "300/320"],
      ["Paneer Chilli", "Dry / gravy.", "320/340"],
      ["Thread Paneer", "", "340"],
      ["Crispy Corn", "", "320"],
      ["Crispy Chilli Baby Corn", "", "270"],
      ["Veg Lollipop", "", "290"],
      ["Honey Chilli Potato", "", "250"],
      ["Mushroom Chilli", "", "270"],
      ["Double Cheese Mushroom Duplex", "", "320"],
    ],
  },
  {
    chapter: "Chinese",
    title: "Dim Sum",
    image: images.chineseMomos,
    items: [
      ["Veg. Momos", "Steam / fried / tandoori.", "270/290/310"],
      ["Veg. Kurkure Momos", "", "310"],
      ["Paneer Kurkure Momos", "", "340"],
    ],
  },
  {
    chapter: "Chinese",
    title: "Chinese Noodles",
    image: images.chineseNoodles,
    items: [
      ["Hakka Noodles", "", "310"],
      ["Schezwan Noodles", "", "330"],
      ["Chowmein", "", "320"],
      ["Burnt Chilli Garlic Noodles", "", "320"],
      ["Singapore Style Noodle", "", "320"],
    ],
  },
  {
    chapter: "Chinese",
    title: "Chinese Rice",
    image: images.chineseRice,
    items: [
      ["Thai Steam Rice With Curry", "", "390"],
      ["Fried Rice", "", "310"],
      ["Schezwan Fried Rice", "", "330"],
      ["Burnt Chilli Garlic Fried Rice", "", "320"],
    ],
  },
  {
    chapter: "Chinese",
    title: "Chinese Sizzler",
    image: images.menuChinese,
    items: [
      ["Veg. Sizzler", "Fried rice/noodles, Manchurian, spring rolls, and French fries.", "410"],
      ["Paneer Chilli Sizzler", "Fried rice/noodles, paneer chilli, spring rolls, and French fries.", "430"],
    ],
  },
  {
    chapter: "Continental",
    title: "Italian Soups",
    image: images.generatedItalianSoup,
    items: [
      ["Zuppa Di Pomodoro", "Tomato soup with crunchy croutons and fresh basil.", "170"],
      ["Zuppa Di Minestrone", "Italian soup with vegetables, rice, and pasta.", "180"],
      ["Crema Di Funghi", "Cream of mushroom soup.", "180"],
      ["Zuppa Di Cipolle", "Spring onion soup with parmesan cheese and croutons.", "180"],
      ["Zuppa Di Broccoli", "Traditional Italian broccoli broth.", "190"],
      ["Zuppa Di Asparagus", "Cream of asparagus soup. As per availability.", "210"],
    ],
  },
  {
    chapter: "Continental",
    title: "Italian Starters",
    image: images.galleryBruschetta,
    items: [
      ["Bruschetta Al Pomodoro", "Farmer's bread with garlic, chopped tomatoes, olive oil, and oregano.", "280"],
      ["Garlic Bread Slice", "Farmer's bread flavoured with garlic.", "90"],
      ["Funghi Trifolati", "Mushrooms sauteed with Italian herbs and garlic.", "280"],
      ["Hummus With Pita", "Chickpea dip with tahini, lemon juice, garlic, parsley, and pita.", "320"],
      ["Funghi Alla Trapanese", "Roasted mushrooms with garlic, lemon, parsley, and olive oil.", "340"],
      ["Asparagi Freschi", "Asparagus with butter, olive oil, seasoning, and parmesan.", "350"],
      ["Bruschetta E Broccoli", "Crispy farmer's bread with creamy broccoli, herbs, and parmesan.", "340"],
      ["Spinaci Salsa", "Creamy spinach dip with thin crispy toast.", "320"],
      ["Spinach Salsa Tostada", "Crisp corn tortillas layered with beans and spinach salsa.", "290"],
      ["Pale Di Potato", "Crisp potato skin with garlic mayonnaise sauce.", "290"],
      ["Cheese Fondue", "Melted cheese with Italian herbs, bread, and vegetables.", "430"],
    ],
  },
  {
    chapter: "Continental",
    title: "Italian Pizzas",
    image: images.galleryPizza,
    items: [
      ["Pizza Margherita", "Tomato sauce, mozzarella, and fresh basil.", "350"],
      ["Pizza Bell'Assai", "Tomato sauce, onion, garlic oil, oregano, and mozzarella.", "380"],
      ["Pizza Di Rose", "Tomato sauce, mozzarella, olives, artichokes, red onion, cherry tomato, green chilli, oregano, and basil.", "390"],
      ["Pizza Fanta'Ssai", "Tomato sauce with Italian herbs, onion, capsicum, cottage cheese, coriander, and mozzarella.", "390"],
      ["Pizza Bombay", "Tomato sauce with herbs, mushrooms, onions, cottage cheese, coriander, and mozzarella.", "390"],
      ["Pizza Tabasco", "Tomato sauce, jalapeno, sun-dried tomatoes, tabasco, and mozzarella.", "410"],
      ["Pizza Siciliana", "Thick pizza with tomato sauce, mushrooms, garlic, pickled onions, sun-dried tomatoes, chilli oil, basil, and mozzarella.", "430"],
      ["Pizza Alla Vodka", "Tomato sauce with parmesan, jalapeno, red pepper, capers, pineapple, vodka, and mozzarella.", "470"],
      ["Pizza Napoliano", "Tomato sauce, mozzarella, onion, capsicum, sun-dried tomatoes, jalapeno, chilli oil, and mozzarella.", "450"],
    ],
  },
  {
    chapter: "Continental",
    title: "Italian Salads",
    image: images.italianSalad,
    items: [
      ["Insalata Mista", "Lettuce, tomatoes, cucumber, oregano, olives, bocconcini, olive oil, and balsamic vinegar.", "290"],
      ["Insalata Contadina", "Tomatoes, garlic, basil, sun-dried tomatoes, onion, and green beans.", "290"],
      ["Caesar Salad", "Lettuce, black olives, croutons, mayonnaise, and parmesan shavings.", "350"],
      ["Greek Salad", "Lettuce, cherry tomato, cucumber, olives, red onions, bell pepper, feta, oregano, garlic olive oil, and lemon.", "320"],
    ],
  },
  {
    chapter: "Continental",
    title: "Italian First Course",
    image: images.generatedItalianPastaRisotto,
    items: [
      ["Lasagne Alla Napoletana", "Home-made pasta layered with bechamel, tomato sauce, basil, mozzarella, and ricotta.", "340"],
      ["Risotto Funghi E Zafferano", "Brown rice with mushrooms, cream, saffron, and parmesan.", "390"],
      ["Risotto Con Asparagi", "Brown rice with asparagus, white wine, and parmesan.", "390"],
      ["Risotto Supremo", "Brown rice with pesto sauce, exotic vegetables, Italian herbs, and chilli.", "390"],
    ],
  },
  {
    chapter: "Continental",
    title: "Italian Pastas",
    image: images.generatedPasta,
    items: [
      ["Aglio Olio E Peperoncino", "Olive oil, garlic, and chilli flakes.", "340"],
      ["All Arrabbiata", "Spicy tomato sauce flavoured with garlic.", "370"],
      ["Al Pesto Genovese", "Fresh basil sauce with garlic, pine nuts, olive oil, and parmesan.", "370"],
      ["Primavera", "Capsicum, olives, capers, sun-dried tomato, garlic, and olive oil.", "390"],
      ["Pasta Del Barone", "Bechamel, tomato sauce, red chilli, and parmesan.", "390"],
      ["Pasta Barbaresca", "Creamy sauce with broccoli, tomatoes, garlic, sun-dried tomatoes, tempeh, parmesan, and chilli pepper.", "390"],
      ["Pasta Donatella", "Creamy sauce with tomatoes, capers, black olive, gouda, gorgonzola, and chilli.", "410"],
      ["Pasta Del Fattore", "Tomato, onion, garlic, capsicum, capers, olives, mushrooms, and olive oil.", "490"],
      ["Pasta Gambaza", "Fresh cream sauce with mushroom, asparagus, garlic, chilli, and parmesan.", "410"],
    ],
  },
  {
    chapter: "Continental",
    title: "Mexican",
    image: images.galleryStarterSpread,
    items: [
      ["Nachos With Cheese Sauce", "", "240"],
      ["Nachos Supremo", "", "270"],
      ["Onion Rings", "", "190"],
      ["Oven Roasted Garlic Roll With Cheese", "", "210"],
      ["Special Tacos", "Beans with cottage cheese, baby corn, roasted capsicum, salad, and cheese.", "270"],
      ["Enchiladas With Beans", "", "270"],
      ["Enchiladas With Corns", "", "270"],
    ],
  },
  {
    chapter: "Continental",
    title: "Sandwich & Snacks",
    image: images.generatedSandwich,
    items: [
      ["Grilled Sandwich", "", "190"],
      ["Grilled Cheese Sandwich", "", "210"],
      ["Coleslaw Sandwich", "", "170"],
      ["Jalapenos Corn Cheese Sandwich", "", "220"],
      ["French Fries", "Salted / peri peri.", "190/210"],
      ["Cheese Corn Nuggets", "", "190"],
    ],
  },
  {
    chapter: "Desserts",
    title: "Desserts",
    image: images.menuDesserts,
    items: [
      ["Tiramisu", "", "190"],
      ["Cream Caramel", "", "180"],
      ["Biscoff Cheese Cake", "", "170"],
      ["Cheese Cake", "Blueberry / mango.", "180"],
      ["Sizzling Brownie With Ice Cream", "", "180"],
      ["Ice Cream Delights", "2 scoops. Vanilla / chocolate / mango.", "150"],
    ],
  },
  {
    chapter: "Beverages",
    title: "Soft Beverage",
    image: images.generatedlimewater,
    items: [
      ["Mineral Water", "1 litre packaged drinking water bottle.", "20"],
      ["Fresh Lime Soda", "Sweet / salted / mix.", "90"],
      ["Soft Drinks", "Sprite / Thums Up / Coke.", "90"],
      ["Lassi (350ml)", "", "90"],
      ["Cold Coffee", "", "120"],
      ["Canned Juice", "Orange / pineapple / mango / mix / apple / litchi / cranberry.", "90"],
      ["Butter Milk", "Masala.", "90"],
      ["Club Soda", "", "60"],
      ["Red Bull", "", "220"],
      ["Diet Coke", "", "90"],
    ],
  },
  {
    chapter: "Beverages",
    title: "Freak Shake & Smoothie",
    image: images.generatedOreoShake,
    items: [
      ["Oreo Freak Shake", "Chocolate ice cream, Oreo biscuits, milk, chocolate sauce, and fresh cream.", "210"],
      ["Kit Kat Freak Shake", "Chocolate ice cream, Kit-Kat, milk, fresh cream, and chocolate sauce.", "210"],
      ["Vanilla Smoothie", "Vanilla ice cream, milk, and fresh cream.", "230"],
      ["Mango Smoothie", "Mango ice cream, milk, and fresh cream.", "250"],
    ],
  },
  {
    chapter: "Beverages",
    title: "Mocktails",
    image: images.galleryMocktail,
    items: [
      ["Cranberry Cooler", "Cranberry juice, blue curacao, and strawberry crush.", "230"],
      ["Cuddle On The Beach", "Cranberry juice, orange juice, passion fruit syrup, sweet n sour.", "230"],
      ["Mock Margarita", "Pineapple juice, orange juice, lime juice, and strawberry syrup.", "230"],
      ["Pineapple Sunshine", "Pineapple, orange juice, lime soda, and passion fruit syrup.", "230"],
      ["Virgin Mojito", "Mint, lime juice, sweet n sour, mojito syrup, and club soda.", "240"],
      ["Virgin Pinacolada", "Pineapple juice, coconut cream syrup, vanilla ice cream, milk, and fresh cream.", "240"],
      ["Spicy Guava", "Guava juice, green chilli, lime juice, black salt, and red chilli powder.", "240"],
      ["Apple Purple Lime Soda", "Green apple syrup, soda, butterfly pea tea, and lime juice.", "260"],
      ["Coffee Honey Lime Soda", "Espresso, honey, and lime juice.", "260"],
      ["Kiwi Dragon Fruit", "Fresh kiwi, fresh dragon juice, and soda.", "260"],
      ["Dragon Fruit Mojito", "Dragon fruit, mint, lime, honey, and soda.", "260"],
      ["Watermelon Coconut Refresher", "Litchi juice, watermelon juice, orange juice, and coconut water.", "260"],
      ["Mint Cucumber Iced Tea", "Mint, cucumber juice, honey, and black tea.", "260"],
      ["Smashed Lemon Mint Iced Tea", "Lemon, mint, black tea, and Sprite.", "260"],
      ["Orange Cider Mojito", "Lemon, mint, lime juice, orange juice, apple cider vinegar, and soda.", "260"],
      ["Honey Lemon Grass Iced Tea", "Black tea, lemon grass, lemon slice, and honey.", "260"],
      ["Blue Hawaiian", "Pineapple juice, coconut syrup, and blue curacao.", "230"],
      ["Pink Lady", "Pineapple juice, strawberry syrup, and lime juice.", "230"],
      ["Elder Fizz", "Apple juice, lime juice, elder flower syrup, and Sprite.", "230"],
      ["Black Current", "Lemon juice, black currant crush, and soda.", "230"],
    ],
  },
];

const collage = [
  ["Rooftop after sunset", images.galleryNight, "collage-feature"],
  ["Interior warmth", images.insideView, "collage-side"],
  ["Shared starters", images.galleryStarterSpread, "collage-side"],
  ["Wood-fired pizza", images.galleryPizza, "collage-row"],
  ["Table mocktails", images.galleryMocktail, "collage-row"],
  ["Continental plates", images.galleryBruschetta, "collage-row"],
];

function Header({ onReserve }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
        <a className="brand" href="/#home" onClick={close} aria-label="Terra Spice home">
          <span className="brand-mark">
            <img src={images.logo} alt="" decoding="async" fetchPriority="high" />
          </span>
          <span>
            <strong>Terra Spice</strong>
            <small>Rooftop pure veg</small>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([label, id]) => (
            <a key={id} href={`/#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="btn btn-clay btn-compact" onClick={onReserve}>
            <CalendarCheck size={17} />
            Reserve
          </button>
          <button
            className="icon-btn mobile-menu-btn"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <Menu size={22} />
          </button>
        </div>
      </header>
      <div className={`mobile-panel ${open ? "mobile-panel--open" : ""}`} aria-hidden={!open}>
        <div className="mobile-panel-head">
          <span>Menu</span>
          <button className="icon-btn" aria-label="Close menu" onClick={close}>
            <X size={22} />
          </button>
        </div>
        {navItems.map(([label, id]) => (
          <a key={id} href={`/#${id}`} onClick={close}>
            {label}
            <ChevronRight size={18} />
          </a>
        ))}
        <button className="btn btn-clay w-full justify-center" onClick={() => { close(); onReserve(); }}>
          Reserve a Table
        </button>
      </div>
    </>
  );
}

function ReservationModal({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="reserve-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="reserve-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="icon-btn modal-close" aria-label="Close reservation" onClick={onClose}>
          <X size={21} />
        </button>
        <p className="eyebrow">Reservations</p>
        <h2 id="reserve-title">Reserve the rooftop.</h2>
        <p>Send Terra Spice your table request on WhatsApp and confirm date, time, and guest count directly.</p>
        <a className="btn btn-clay w-full justify-center" href={whatsappUrl(reservationMessage)} target="_blank" rel="noreferrer">
          <MessageCircle size={18} />
          Continue on WhatsApp
        </a>
      </section>
    </div>
  );
}

function Marquee() {
  const repeatedText = Array.from({ length: 4 }, () => marqueeText);

  return (
    <div className="marquee" aria-label={marqueeText}>
      <div>
        <span>{repeatedText.join("")}</span>
        <span aria-hidden="true">{repeatedText.join("")}</span>
      </div>
    </div>
  );
}

function Hero({ onReserve }) {
  return (
    <section id="home" className="hero scene-dark">
      <video
        className="hero-bg hero-bg-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={images.heroRooftop}
        aria-hidden="true"
      >
        <source src="/TerraSpice2.0.mp4" type="video/mp4" />
      </video>
      <div className="hero-plate">
        {/* <img src={images.heroFood} alt="Premium vegetarian dish" /> */}
      </div>
      <div className="hero-inner reveal reveal--visible">
        <p className="eyebrow">Pure vegetarian rooftop dining in Rajarampuri</p>
        <h1>Terra Spice</h1>
        <div className="hero-lower">
          <p>Indian, Chinese and Continental plates served above Kolhapur with a day-to-night rooftop mood.</p>
          <button className="btn btn-clay" onClick={onReserve}>
            <CalendarCheck size={18} />
            Reserve a Table
          </button>
        </div>
      </div>
    </section>
  );
}

function EditorialIntro() {
  return (
    <section id="about" className="scene-dark editorial-split">
      <div className="container split-grid">
        <figure className="full-image reveal">
          <img src={images.menuIndian} alt="Paneer dish editorial crop" loading="lazy" decoding="async" />
        </figure>
        <div className="statement reveal">
          <p className="eyebrow">Not a cafe. Not ordinary.</p>
          <h2>Pure veg dining with rooftop drama.</h2>
          <p>
            Terra Spice turns vegetarian dining into a cinematic evening: smoky paneer, sizzling
            plates, crafted mocktails, family tables, birthdays, and quiet corners above Rajarampuri.
          </p>
        </div>
      </div>
    </section>
  );
}

function CollageScene() {
  return (
    <section id="experiences" className="scene-cream collage-scene">
      <div className="container">
        <div className="scene-heading reveal">
          <p className="eyebrow">Experiences</p>
          <h2>Rooftop evenings, family dinners, date nights, celebrations.</h2>
        </div>
        <div className="collage-grid">
          {collage.map(([caption, src, className]) => (
            <figure className={`collage-item reveal ${className}`} key={caption}>
              <img src={src} alt={caption} loading="lazy" decoding="async" />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function MenuEditorial() {
  return (
    <section id="menu" className="scene-dark menu-editorial">
      <div className="container">
        <div className="menu-heading reveal">
          <p className="eyebrow">Menu Journey</p>
          <h2>Multi-cuisine, vegetarian, built for the table.</h2>
          <div className="menu-heading-actions">
            <a className="btn btn-clay" href="/menu" onClick={(event) => { event.preventDefault(); navigateTo("/menu"); }}>
              <BookOpen size={18} />
              View Menu
            </a>
            <a className="text-link" href={whatsappUrl("Hello Terra Spice, I would like to ask about today's menu.")} target="_blank" rel="noreferrer">
              Ask on WhatsApp <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
        <div className="panel-stack">
          {menuPanels.map(([title, copy, src], index) => (
            <article className={`menu-panel reveal ${index % 2 ? "menu-panel-reverse" : ""}`} key={title}>
              <img src={src} alt={`${title} Terra Spice menu visual`} loading="lazy" decoding="async" />
              <div>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function MenuShowcase() {
  const menuBlocks = menuSections.map((section) => ({
    ...section,
    items: section.items.map(([name, description, price]) => ({ name, description, price })),
  }));
  let currentChapter = "";

  useEffect(() => {
    const nodes = document.querySelectorAll(".menu-scroll-reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        entry.target.classList.toggle("menu-scroll-reveal--visible", entry.isIntersecting);
      }),
      { rootMargin: "-8% 0px -12% 0px", threshold: 0.18 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="menu-showcase" className="menu-showcase scene-dark">
      <div className="container menu-showcase-container">
        <header className="menu-showcase-heading reveal reveal--visible">
          <p className="eyebrow">PURE VEG &bull; ROOFTOP DINING</p>
          <h1>Menu</h1>
          <p>Crafted for every kind of evening.</p>
          <small>Prices are in INR and exclusive of GST.</small>
        </header>

        <div className="menu-scroll-list">
          {menuBlocks.map((block, blockIndex) => {
            const startsChapter = block.chapter !== currentChapter;
            currentChapter = block.chapter;
            return (
              <React.Fragment key={block.title}>
                {startsChapter ? (
                  <div className="menu-chapter-divider menu-scroll-reveal">
                    <span>{block.chapter}</span>
                  </div>
                ) : null}
                <article className={`menu-section-block menu-scroll-reveal ${blockIndex % 2 ? "menu-section-block--reverse" : ""}`}>
                  <figure className="menu-section-image">
                    <img src={block.image} alt={`${block.title} Terra Spice menu visual`} loading="lazy" decoding="async" />
                  </figure>
                  <div className="menu-section-content">
                    <p className="eyebrow">{block.chapter}</p>
                    <h2>{block.title}</h2>
                    <span className="menu-section-rule" />
                    <ul className="menu-dish-list">
                      {block.items.map(({ name, description, price }, index) => (
                        <li key={`${name}-${index}`}>
                          <div>
                            <strong>{name}</strong>
                            {description ? <p>{description}</p> : null}
                          </div>
                          <span className="menu-dish-price">{price || ""}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function MenuPage({ onReserve }) {
  return (
    <>
      <Header onReserve={onReserve} />
      <main className="standalone-page">
        <MenuShowcase />
      </main>
    </>
  );
}

function NightStatement() {
  return (
    <section id="gallery" className="night-scene">
      <img src={images.galleryNight} alt="Night rooftop ambience" loading="lazy" decoding="async" />
      <div className="night-overlay reveal">
        <p className="eyebrow">After Sunset</p>
        <h2>Kolhapur lights, rooftop air, vegetarian plates made for lingering.</h2>
        <a href={instagramUrl} target="_blank" rel="noreferrer">
          <Instagram size={18} />
          @terraspicee
        </a>
      </div>
    </section>
  );
}

function ReviewFeedback() {
  const [values, setValues] = useState({
    name: "",
    phone: "",
    rating: 5,
    visitType: "",
    feedback: "",
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (values.phone.trim() && !/^[0-9+\-\s]{8,15}$/.test(values.phone.trim())) next.phone = "Enter a valid phone number.";
    if (!values.visitType) next.visitType = "Choose your visit type.";
    if (!values.feedback.trim() || values.feedback.trim().length < 12) next.feedback = "Share a little more about your experience.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const update = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const submit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    const reviewText = `${values.rating}/5 - ${values.feedback.trim()}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(reviewText).catch(() => {});
    }
    setSent(true);
    window.open(googleReviewUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="events" className="scene-cream event-spread">
      <div className="container event-grid">
        <figure className="event-image reveal">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Terra Spice celebration ambience"
          >
            <source src="/TerraSpice.mp4" type="video/mp4" />
          </video>
          <figcaption>Birthdays - family dinners - small parties - corporate gatherings</figcaption>
        </figure>
        <form className="event-form review-form reveal" onSubmit={submit} noValidate>
          <p className="eyebrow">Guest Feedback</p>
          <h2>Rate your Terra Spice experience.</h2>
          {sent ? (
            <div className="success-state" role="status">
              <CheckCircle2 size={34} />
              <p>Your feedback is copied. Complete the public review on Google to post it.</p>
            </div>
          ) : null}
          <div className="rating-row" role="radiogroup" aria-label="Google rating">
            {[1, 2, 3, 4, 5].map((rating) => (
              <button
                key={rating}
                type="button"
                className={rating <= Number(values.rating) ? "rating-star rating-star--active" : "rating-star"}
                aria-label={`${rating} star rating`}
                aria-pressed={Number(values.rating) === rating}
                onClick={() => setValues((current) => ({ ...current, rating }))}
              >
                <Star size={24} fill="currentColor" />
              </button>
            ))}
          </div>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" value={values.name} onChange={update} aria-invalid={Boolean(errors.name)} />
              {errors.name && <small>{errors.name}</small>}
            </div>
            <div className="field">
              <label htmlFor="phone">Phone</label>
              <input id="phone" name="phone" inputMode="tel" value={values.phone} onChange={update} aria-invalid={Boolean(errors.phone)} />
              {errors.phone && <small>{errors.phone}</small>}
            </div>
            <div className="field">
              <label htmlFor="visitType">Visit Type</label>
              <select id="visitType" name="visitType" value={values.visitType} onChange={update} aria-invalid={Boolean(errors.visitType)}>
                <option value="">Select visit</option>
                <option>Dine-in</option>
                <option>Rooftop Dinner</option>
                <option>Family Gathering</option>
                <option>Celebration</option>
                <option>Takeaway</option>
              </select>
              {errors.visitType && <small>{errors.visitType}</small>}
            </div>
            <div className="field field-full">
              <label htmlFor="feedback">Feedback</label>
              <textarea
                id="feedback"
                name="feedback"
                rows="5"
                value={values.feedback}
                onChange={update}
                aria-invalid={Boolean(errors.feedback)}
                placeholder="Food, ambience, service, rooftop view..."
              />
              {errors.feedback && <small>{errors.feedback}</small>}
            </div>
          </div>
          <button className="btn btn-clay w-full justify-center" type="submit">
            <Star size={18} />
            Post on Google
          </button>
        </form>
      </div>
    </section>
  );
}

function ContactEnd({ onReserve }) {
  return (
    <section id="contact" className="ending scene-dark">
      <div className="container ending-grid">
        <div className="ending-copy reveal">
          <p className="eyebrow">Rajarampuri, Kolhapur</p>
          <h2>Reserve the rooftop tonight.</h2>
          <p>{address}</p>
          <p>11:00 AM - 11:00 PM, Every Day</p>
          <p>{phoneDisplay}</p>
          <div className="ending-actions">
            <button className="btn btn-clay" onClick={onReserve}>Reserve</button>
            <a className="btn btn-ghost" href="tel:+919096883303"><Phone size={18} />Call Now</a>
            <a className="btn btn-ghost" href={mapsUrl} target="_blank" rel="noreferrer">Directions <ArrowUpRight size={18} /></a>
          </div>
        </div>
        <div className="map-frame reveal">
          <iframe
            title="Terra Spice map"
            src={mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
      <footer className="footer-minimal">
        <span>Terra Spice</span>
        <a href={instagramUrl} target="_blank" rel="noreferrer">Instagram</a>
        <span>Copyright 2026</span>
      </footer>
    </section>
  );
}

export default function App() {
  const [reserveOpen, setReserveOpen] = useState(false);
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("reveal--visible");
      }),
      { threshold: 0.14 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [path]);

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const openReserve = () => setReserveOpen(true);

  if (path === "/menu") {
    return (
      <>
        <MenuPage onReserve={openReserve} />
        <ReservationModal open={reserveOpen} onClose={() => setReserveOpen(false)} />
      </>
    );
  }

  return (
    <>
      <Header onReserve={openReserve} />
      <main>
        <Hero onReserve={openReserve} />
        <Marquee />
        <EditorialIntro />
        <CollageScene />
        <MenuEditorial />
        <NightStatement />
        <ReviewFeedback />
        <ContactEnd onReserve={openReserve} />
      </main>
      <ReservationModal open={reserveOpen} onClose={() => setReserveOpen(false)} />
      <button className="mobile-reserve" onClick={openReserve}>
        <CalendarCheck size={18} />
        Reserve
      </button>
      <a className="whatsapp-float" href={whatsappUrl("Hello Terra Spice, I would like to make an enquiry.")} target="_blank" rel="noreferrer" aria-label="Chat with Terra Spice on WhatsApp">
        <MessageCircle size={22} />
      </a>
    </>
  );
}
