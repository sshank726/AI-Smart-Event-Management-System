
import { useState, useEffect } from "react";
import "./EventServices.css";

const cateringRates = {
  Vegetarian: 300,
  "Non-Vegetarian": 450,
  Both: 500
};

function EventServices({
  onBack,
  guests,
  onDecorationCostChange,
  onPhotographyCostChange,
  onVideographyCostChange,
  onCateringCostChange,
  onFoodDetailsChange
}) {


    
  const [activeService, setActiveService] = useState("");
  const [selectedDecorationItems, setSelectedDecorationItems] = useState([]);
  const [selectedPhotographyItems, setSelectedPhotographyItems] = useState([]);
  const [selectedVideographyItems, setSelectedVideographyItems] = useState([]);
  const [showBuffetOptions, setShowBuffetOptions] = useState(false);
const [foodType, setFoodType] = useState("");
const [selectedFoodItems, setSelectedFoodItems] = useState([]);
const [openFoodCategory, setOpenFoodCategory] = useState("");
const [customFoodItem, setCustomFoodItem] = useState("");
const [customFoodItems, setCustomFoodItems] = useState([]);
const [customFoodType, setCustomFoodType] = useState("Vegetarian");
const [customVegetarianItems, setCustomVegetarianItems] = useState([]);
const [customNonVegetarianItems, setCustomNonVegetarianItems] = useState([]);

  const services = [
    {
      id: "food",
      title: "Food & Catering",
      description: "Buffet, vegetarian, non-vegetarian and cuisines",
      icon: "🍽️"
    },
    {
      id: "decoration",
      title: "Decoration",
      description: "Stage, flowers, lighting and event themes",
      icon: "🌸"
    },
    {
      id: "photography",
      title: "Photography",
      description: "Candid, traditional and wedding albums",
      icon: "📸"
    },
    {
      id: "videography",
      title: "Videography",
      description: "Cinematic videos and event coverage",
      icon: "🎥"
    }
  ];
  

  const vegetarianCategories = [
    {
      id: "veg-starters",
      title: "🥗 Starters",
      items: [
        "Paneer Tikka",
        "Hara Bhara Kebab",
        "Gobi Manchurian",
        "Veg Manchurian",
        "Baby Corn Fry",
        "Crispy Corn",
        "Mushroom Tikka",
        "Veg Spring Rolls",
        "Aloo Tikki",
        "Masala Papad"
      ]
    },
    {
      id: "veg-main",
      title: "🍛 Main Course",
      items: [
        "Paneer Butter Masala",
        "Shahi Paneer",
        "Kadai Paneer",
        "Palak Paneer",
        "Malai Kofta",
        "Veg Kurma",
        "Mixed Vegetable Curry",
        "Chana Masala",
        "Dal Tadka",
        "Dal Makhani",
        "Aloo Gobi",
        "Mushroom Masala"
      ]
    },
    {
      id: "veg-rice",
      title: "🍚 Rice & Biryani",
      items: [
        "Veg Biryani",
        "Paneer Biryani",
        "Jeera Rice",
        "Vegetable Pulao",
        "Curd Rice",
        "Lemon Rice",
        "Tomato Rice",
        "Steamed Rice"
      ]
    },
    {
      id: "veg-breads",
      title: "🫓 Indian Breads",
      items: [
        "Butter Naan",
        "Garlic Naan",
        "Chapati",
        "Butter Roti",
        "Poori",
        "Paratha",
        "Kulcha"
      ]
    },
    {
      id: "veg-sides",
      title: "🥗 Salads & Sides",
      items: [
        "Green Salad",
        "Russian Salad",
        "Boondi Raita",
        "Cucumber Raita",
        "Pickle",
        "Papad",
        "Masala Dosa",
        "Idli",
        "Medu Vada",
        "Uttapam",
        "Sambar",
        "Coconut Chutney"
      ]
    },
    {
      id: "veg-desserts",
      title: "🍨 Desserts",
      items: [
        "Gulab Jamun",
        "Rasmalai",
        "Jalebi",
        "Kheer",
        "Gajar Halwa",
        "Ice Cream",
        "Fruit Salad",
        "Kulfi"
      ]
    }
  ];

  const nonVegetarianCategories = [
    {
      id: "nonveg-chicken-starters",
      title: "🍗 Chicken Starters",
      items: [
        "Chicken Tikka",
        "Chicken 65",
        "Chicken Lollipop",
        "Tandoori Chicken",
        "Chicken Kebab",
        "Chilli Chicken",
        "Pepper Chicken",
        "Chicken Wings"
      ]
    },
    {
      id: "nonveg-mutton-starters",
      title: "🍖 Mutton Starters",
      items: [
        "Mutton Kebab",
        "Mutton Chukka",
        "Mutton Pepper Fry"
      ]
    },
    {
      id: "nonveg-main",
      title: "🍛 Chicken & Mutton Main Course",
      items: [
        "Butter Chicken",
        "Chicken Curry",
        "Chicken Masala",
        "Kadai Chicken",
        "Chicken Chettinad",
        "Chicken Kolhapuri",
        "Chicken Do Pyaza",
        "Mutton Curry",
        "Mutton Rogan Josh",
        "Mutton Masala",
        "Mutton Korma"
      ]
    },
    {
      id: "nonveg-seafood",
      title: "🐟 Seafood",
      items: [
        "Fish Fry",
        "Fish Curry",
        "Fish Tikka",
        "Prawn Masala",
        "Prawn Fry",
        "Crab Masala"
      ]
    },
    {
      id: "nonveg-egg",
      title: "🥚 Egg Dishes",
      items: [
        "Egg Curry",
        "Egg Masala",
        "Boiled Egg",
        "Egg Bhurji"
      ]
    },
    {
      id: "nonveg-rice",
      title: "🍚 Rice & Biryani",
      items: [
        "Chicken Biryani",
        "Mutton Biryani",
        "Egg Biryani",
        "Prawn Biryani",
        "Chicken Fried Rice",
        "Egg Fried Rice",
        "Seafood Fried Rice"
      ]
    },
    {
      id: "nonveg-breads",
      title: "🫓 Breads & Sides",
      items: [
        "Butter Naan",
        "Garlic Naan",
        "Chapati",
        "Paratha",
        "Chicken Soup",
        "Mutton Soup"
      ]
    },
    {
      id: "nonveg-desserts",
      title: "🍨 Desserts",
      items: [
        "Gulab Jamun",
        "Rasmalai",
        "Ice Cream",
        "Fruit Salad",
        "Kulfi"
      ]
    }
  ];


const decorationOptions = [
  {
    id: "stage",
    name: "Stage & Mandap Decoration",
    price: 25000,
    image: "/images/stage-decoration.jpg"
  },
  {
    id: "flowers",
    name: "Flower Decoration",
    price: 15000,
    image: "/images/flower-decoration.jpg"
  },
  {
    id: "lighting",
    name: "Lighting Decoration",
    price: 10000,
    image: "/images/lighting-decoration.jpg"
  },
  {
    id: "entrance",
    name: "Entrance Decoration",
    price: 8000,
    image: "/images/entrance-decoration.jpg"
  },
  {
    id: "table",
    name: "Table Decoration",
    price: 7000,
    image: "/images/table-decoration.jpg"
  },
  {
    id: "theme",
    name: "Theme Decoration",
    price: 20000,
    image: "/images/theme-decoration.jpg"
  }
];

const photographyOptions = [
  {
    id: "candid",
    name: "Candid Photography",
    price: 15000,
    image: "https://www.fearlessphotographers.com/images/photogs/shishir-gaurav-gallery-9285.jpg"
  },
  {
    id: "traditional",
    name: "Traditional Photography",
    price: 10000,
    image: "https://panditonlinebooking.co.in/image/shaadi-puja.png"
  },
  {
    id: "prewedding",
    name: "Pre-Wedding Photography",
    price: 12000,
    image: "https://www.weddingsutra.com/wp-content/nitya_punit_01.jpg"
  },
  {
    id: "drone",
    name: "Drone Photography",
    price: 8000,
    image: "https://cdn0.weddingwire.in/vendor/1099/3_2/1280/jpeg/dji-0968-jpg_15_71099-177512166929153.jpeg"
  }
];


const videographyOptions = [
  {
    id: "traditional-video",
    name: "Traditional Wedding Videography",
    price: 18000,
    image: "https://panditonlinebooking.co.in/image/shaadi-puja.png"
  },
  {
    id: "cinematic",
    name: "Cinematic Wedding Film",
    price: 25000,
    image: "https://www.fearlessphotographers.com/images/photogs/shishir-gaurav-gallery-9285.jpg"
  },
  {
    id: "drone-video",
    name: "Drone Videography",
    price: 12000,
    image: "https://cdn0.weddingwire.in/vendor/1099/3_2/1280/jpeg/dji-0968-jpg_15_71099-177512166929153.jpeg"
  },
  {
    id: "prewedding-video",
    name: "Pre-Wedding Cinematic Video",
    price: 15000,
    image: "https://www.weddingsutra.com/wp-content/nitya_punit_01.jpg"
  }
];




  const vegetarianItemNames = vegetarianCategories.flatMap(
  (category) => category.items
);

const nonVegetarianItemNames = nonVegetarianCategories
  .filter((category) => category.id !== "nonveg-desserts")
  .flatMap((category) => category.items);

const selectedVegetarianCount = selectedFoodItems.filter(
  (item) =>
    vegetarianItemNames.includes(item) ||
    customVegetarianItems.includes(item)
).length;

const selectedNonVegetarianCount = selectedFoodItems.filter(
  (item) =>
    nonVegetarianItemNames.includes(item) ||
    customNonVegetarianItems.includes(item)
).length;

useEffect(() => {
  const decorationTotal = decorationOptions
    .filter((option) =>
      selectedDecorationItems.includes(option.id)
    )
    .reduce((total, option) => total + option.price, 0);

  const photographyTotal = photographyOptions
    .filter((option) =>
      selectedPhotographyItems.includes(option.id)
    )
    .reduce((total, option) => total + option.price, 0);

  const videographyTotal = videographyOptions
    .filter((option) =>
      selectedVideographyItems.includes(option.id)
    )
    .reduce((total, option) => total + option.price, 0);
    const cateringTotal =
  Number(guests || 0) * (cateringRates[foodType] || 0);

  onDecorationCostChange?.(decorationTotal);
  onPhotographyCostChange?.(photographyTotal);
  onVideographyCostChange?.(videographyTotal);
  onCateringCostChange?.(cateringTotal);
  onFoodDetailsChange?.({
  foodType: foodType,
  selectedFoodItems: selectedFoodItems
});

}, [
  selectedDecorationItems,
  selectedPhotographyItems,
  selectedVideographyItems,
  selectedFoodItems,
  foodType,
  guests,
  onDecorationCostChange,
  onPhotographyCostChange,
  onVideographyCostChange,
  onCateringCostChange,
  onFoodDetailsChange
]);

   

  return (
    <div className="event-services">

      <header className="services-header">
       
        <h1>EventAI</h1>
        <p>Complete Your Event</p>
        <span>Choose the services you need for your special event.</span>
      </header>

      <section className="services-container">
        <h2>Our Event Services</h2>


<div className="services-grid">
  {services.map((service) => (
    <div className="service-card" key={service.id}>

      <div className="service-icon">{service.icon}</div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>

      <button
        type="button"
        onClick={() => {
          setActiveService(service.id);
          setShowBuffetOptions(false);
          
        }}
      >
        Explore Service
      </button>

      {service.id === "food" && activeService === "food" && (
        <div className="food-options">
          <h3>Select Catering Style</h3>

          <button
            type="button"
            onClick={() => setShowBuffetOptions(true)}
          >
            🍽️ Buffet
          </button>

          {showBuffetOptions && (
            <>
              <h3>Select Food Preference</h3>

<button
  type="button"
  onClick={() => {
    setFoodType("Vegetarian");
    setSelectedFoodItems([]);
  }}
>
  Vegetarian
</button>

             <button
  type="button"
  onClick={() => {
    setFoodType("Non-Vegetarian");
    setSelectedFoodItems([]);
  }}
>
  Non-Vegetarian
</button>

             <button
  type="button"
  onClick={() => {
    setFoodType("Both");
    setSelectedFoodItems([]);
  }}
>
  Both
</button>
              {foodType && <h3>Selected: {foodType}</h3>}

{foodType && (
  <div className="food-menu">

   
{foodType === "Vegetarian" || foodType === "Both" ? (
  <div className="vegetarian-menu">
    <h4>🥗 Vegetarian Menu</h4>

    {vegetarianCategories.map((category) => (
      <div className="food-category" key={category.id}>

        <button
          type="button"
          className="food-category-btn"
          onClick={() =>
            setOpenFoodCategory(
              openFoodCategory === category.id ? "" : category.id
            )
          }
        >
          {category.title} ({category.items.length})
          {openFoodCategory === category.id ? " ▲" : " ▼"}
        </button>

        {openFoodCategory === category.id && (
          <div className="food-category-items">
            {category.items.map((item) => (
              <label key={item} className="food-menu-item">
                <input
                  type="checkbox"
                  checked={selectedFoodItems.includes(item)}
                  onChange={(e) => {
                    setSelectedFoodItems((previous) =>
                      e.target.checked
                        ? [...previous, item]
                        : previous.filter((food) => food !== item)
                    );
                  }}
                />
                {item}
              </label>
            ))}
          </div>
        )}

      </div>
    ))}
  </div>
) : null}


  
{foodType === "Non-Vegetarian" || foodType === "Both" ? (
  <div className="nonvegetarian-menu">
    <h4>🍗 Non-Vegetarian Menu</h4>

    {nonVegetarianCategories.map((category) => (
      <div className="food-category" key={category.id}>

        <button
          type="button"
          className="food-category-btn"
          onClick={() =>
            setOpenFoodCategory(
              openFoodCategory === category.id ? "" : category.id
            )
          }
        >
          {category.title} ({category.items.length})
          {openFoodCategory === category.id ? " ▲" : " ▼"}
        </button>

        {openFoodCategory === category.id && (
          <div className="food-category-items">
            {category.items.map((item) => (
              <label key={item} className="food-menu-item">
                <input
                  type="checkbox"
                  checked={selectedFoodItems.includes(item)}
                  onChange={(e) => {
                    setSelectedFoodItems((previous) =>
                      e.target.checked
                        ? [...previous, item]
                        : previous.filter((food) => food !== item)
                    );
                  }}
                />
                {item}
              </label>
            ))}
          </div>
        )}

      </div>
    ))}
  </div>
) : null}


<div className="custom-food-section">
  <h3>➕ Add Custom Food Item</h3>
  <p>Can't find your favourite dish? Add it here.</p>

<div className="custom-food-type">
  <label>Food Category:</label>

  <select
    value={customFoodType}
    onChange={(e) => setCustomFoodType(e.target.value)}
  >
    <option value="Vegetarian">Vegetarian</option>
    <option value="Non-Vegetarian">Non-Vegetarian</option>
  </select>
</div>
  <div className="custom-food-input">
    <input
      type="text"
      placeholder="Enter food item name"
      value={customFoodItem}
      onChange={(e) => setCustomFoodItem(e.target.value)}
    />

    <button
      type="button"

onClick={() => {
  const item = customFoodItem
    .trim()
    .toLowerCase()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

  const alreadyExists = selectedFoodItems.some(
    (food) => food.toLowerCase() === item.toLowerCase()
  );

  if (item && !alreadyExists) {
    setCustomFoodItems((previous) => [...previous, item]);

    setSelectedFoodItems((previous) => [...previous, item]);

    if (customFoodType === "Vegetarian") {
      setCustomVegetarianItems((previous) => [...previous, item]);
    } else {
      setCustomNonVegetarianItems((previous) => [...previous, item]);
    }

    setCustomFoodItem("");
  }
}}

    >
      + Add Item
    </button>
  </div>

  {customFoodItems.length > 0 && (
  <div>
    <h4>Your Custom Food Items</h4>

    {customFoodItems.map((item) => (
      <div className="custom-food-row" key={item}>
        <span>✓ {item}</span>

       

<button
  type="button"
  onClick={() => {
    setCustomFoodItems((previous) =>
      previous.filter((food) => food !== item)
    );

    setSelectedFoodItems((previous) =>
      previous.filter((food) => food !== item)
    );

    setCustomVegetarianItems((previous) =>
      previous.filter((food) => food !== item)
    );

    setCustomNonVegetarianItems((previous) =>
      previous.filter((food) => food !== item)
    );
  }}
>
  Remove
</button>

      </div>
    ))}
  </div>
)}
</div>

<div className="food-summary">
  <h3>📋 Your Buffet Selection</h3>

  <div className="summary-stats">
    <div className="summary-stat">
      <h2>{selectedFoodItems.length}</h2>
      <p>Total Items</p>
    </div>

    <div className="summary-stat">
      <h2>{selectedVegetarianCount}</h2>
      <p>Vegetarian</p>
    </div>

    <div className="summary-stat">
      <h2>{selectedNonVegetarianCount}</h2>
      <p>Non-Vegetarian</p>
    </div>
  </div>

  <h4>Selected Food Items</h4>

  {selectedFoodItems.length === 0 ? (
    <p>No food items selected yet.</p>
  ) : (
    <ul>
      {selectedFoodItems.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )}
</div>

  </div>
)}

            </>
          )}
        </div>
      )}
    </div>
  ))}
</div>



{activeService === "decoration" && (
  <div className="service-selection decoration-selection">
    <h2>🌸 Choose Your Decoration</h2>
    <p>Select all the decoration services you need.</p>

    <div className="decoration-grid">
      {decorationOptions.map((option) => (
        <label className="decoration-option" key={option.id}>
          <input
            type="checkbox"
            checked={selectedDecorationItems.includes(option.id)}
            onChange={(e) => {
              setSelectedDecorationItems((previous) =>
                e.target.checked
                  ? [...previous, option.id]
                  : previous.filter((id) => id !== option.id)
              );
            }}
          />

         <img
  src={option.image}
  alt={option.name}
  className="decoration-image"
/>

<span>{option.name}</span>
          <strong>₹{option.price.toLocaleString("en-IN")}</strong>
        </label>
      ))}
    </div>

    <h3>
      Selected Decorations: {selectedDecorationItems.length}
    </h3>

    <h3>
      Estimated Decoration Cost: ₹
      {decorationOptions
        .filter((option) =>
          selectedDecorationItems.includes(option.id)
        )
        .reduce((total, option) => total + option.price, 0)
        .toLocaleString("en-IN")}
    </h3>
  </div>
)}



{activeService === "photography" && (
  <div className="service-selection photography-selection">
    <h2>📸 Choose Your Photography Package</h2>
    <p>Select the photography services you need.</p>

    <div className="photography-grid">
      {photographyOptions.map((option) => (
        <label className="photography-option" key={option.id}>
          <input
            type="checkbox"
            checked={selectedPhotographyItems.includes(option.id)}
            onChange={(e) => {
              setSelectedPhotographyItems((previous) =>
                e.target.checked
                  ? [...previous, option.id]
                  : previous.filter((id) => id !== option.id)
              );
            }}
          />

          <img src={option.image} alt={option.name} />

          <span>{option.name}</span>

          <strong>
            ₹{option.price.toLocaleString("en-IN")}
          </strong>
        </label>
      ))}
    </div>

    <h3>
      Selected Photography Packages: {selectedPhotographyItems.length}
    </h3>

    <h3>
      Estimated Photography Cost: ₹
      {photographyOptions
        .filter((option) =>
          selectedPhotographyItems.includes(option.id)
        )
        .reduce((total, option) => total + option.price, 0)
        .toLocaleString("en-IN")}
    </h3>
  </div>
)}


{activeService === "videography" && (
  <div className="service-selection videography-selection">
    <h2>🎥 Choose Your Videography Package</h2>
    <p>Select the videography services you need.</p>

    <div className="videography-grid">
      {videographyOptions.map((option) => (
        <label className="videography-option" key={option.id}>
          <input
            type="checkbox"
            checked={selectedVideographyItems.includes(option.id)}
            onChange={(e) => {
              setSelectedVideographyItems((previous) =>
                e.target.checked
                  ? [...previous, option.id]
                  : previous.filter((id) => id !== option.id)
              );
            }}
          />

          <img src={option.image} alt={option.name} />

          <span>{option.name}</span>

          <strong>
            ₹{option.price.toLocaleString("en-IN")}
          </strong>
        </label>
      ))}
    </div>

    <h3>
      Selected Videography Packages: {selectedVideographyItems.length}
    </h3>

    <h3>
      Estimated Videography Cost: ₹
      {videographyOptions
        .filter((option) =>
          selectedVideographyItems.includes(option.id)
        )
        .reduce((total, option) => total + option.price, 0)
        .toLocaleString("en-IN")}
    </h3>
  </div>
)}

      </section>
      {foodType !== "" &&
  selectedFoodItems.length > 0 &&
  selectedDecorationItems.length > 0 &&
  selectedPhotographyItems.length > 0 &&
  selectedVideographyItems.length > 0 && (
    <div className="services-footer">
      <button
        type="button"
        onClick={onBack}
        className="back-services-btn"
      >
        ← Back to Venue Planner
      </button>
    </div>
  )}

     

    </div>
  );
}

export default EventServices;
