import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../redux/CartSlice";

// Plant products organized into three categories
const plantCategories = [
  {
    category: "Air Purifying Plants",
    plants: [
      {
        id: 1,
        name: "Snake Plant",
        price: 15,
        image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=500",
        description: "A beautiful plant that helps purify indoor air."
      },
      {
        id: 2,
        name: "Peace Lily",
        price: 18,
        image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=500",
        description: "An elegant flowering plant for your home."
      },
      {
        id: 3,
        name: "Spider Plant",
        price: 12,
        image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=500",
        description: "An easy-care plant with beautiful green leaves."
      },
      {
        id: 4,
        name: "Areca Palm",
        price: 25,
        image: "https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=500",
        description: "A tropical palm that brightens indoor spaces."
      },
      {
        id: 5,
        name: "Boston Fern",
        price: 20,
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=500",
        description: "A lush green fern perfect for indoor decoration."
      },
      {
        id: 6,
        name: "Rubber Plant",
        price: 22,
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500",
        description: "A striking plant with glossy green leaves."
      }
    ]
  },
  {
    category: "Low Maintenance Plants",
    plants: [
      {
        id: 7,
        name: "Aloe Vera",
        price: 14,
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500",
        description: "A useful succulent that requires little care."
      },
      {
        id: 8,
        name: "Jade Plant",
        price: 16,
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=500",
        description: "A popular succulent with thick green leaves."
      },
      {
        id: 9,
        name: "ZZ Plant",
        price: 24,
        image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=500",
        description: "A hardy plant that thrives in low light."
      },
      {
        id: 10,
        name: "Pothos",
        price: 13,
        image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500",
        description: "A trailing plant that is easy to grow."
      },
      {
        id: 11,
        name: "Succulent Mix",
        price: 19,
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
        description: "A collection of attractive small succulents."
      },
      {
        id: 12,
        name: "Lucky Bamboo",
        price: 17,
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500",
        description: "A decorative plant associated with good luck."
      }
    ]
  },
  {
    category: "Decorative Plants",
    plants: [
      {
        id: 13,
        name: "Monstera",
        price: 30,
        image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500",
        description: "A tropical plant with iconic split leaves."
      },
      {
        id: 14,
        name: "Calathea",
        price: 26,
        image: "https://images.unsplash.com/photo-1597055181300-a8b4be8e6d14?w=500",
        description: "A decorative plant with patterned foliage."
      },
      {
        id: 15,
        name: "Fiddle Leaf Fig",
        price: 35,
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500",
        description: "A stylish indoor tree with large leaves."
      },
      {
        id: 16,
        name: "Chinese Money Plant",
        price: 21,
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
        description: "A charming plant with round leaves."
      },
      {
        id: 17,
        name: "Philodendron",
        price: 23,
        image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=500",
        description: "A beautiful tropical plant for indoor spaces."
      },
      {
        id: 18,
        name: "Bird of Paradise",
        price: 40,
        image: "https://images.unsplash.com/photo-1512428813834-c702c7702b78?w=500",
        description: "A dramatic tropical plant with large leaves."
      }
    ]
  }
];

// Navigation bar shared with the shopping cart page
export function Navbar() {
  const cartItems = useSelector((state) => state.cart.cartItems);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav style={styles.navbar}>
      <a href="/" style={styles.logo}>
        🌿 Paradise Nursery
      </a>

      <div style={styles.navLinks}>
        <a href="/" style={styles.navLink}>Home</a>
        <a href="/plants" style={styles.navLink}>Plants</a>
        <a href="/cart" style={styles.navLink}>
          🛒 Cart ({totalItems})
        </a>
      </div>
    </nav>
  );
}

function ProductList() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.cartItems);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const isAdded = (id) => {
    return cartItems.some((item) => item.id === id);
  };

  return (
    <div style={styles.page}>
      <Navbar />

      <header style={styles.header}>
        <h1>Discover Your Green Paradise 🌱</h1>
        <p>Bring nature into your home with our beautiful houseplants.</p>
      </header>

      <main id="plants" style={styles.container}>
        {plantCategories.map((category) => (
          <section key={category.category} style={styles.category}>
            <h2 style={styles.categoryTitle}>
              {category.category}
            </h2>

            <div style={styles.grid}>
              {category.plants.map((plant) => (
                <div key={plant.id} style={styles.card}>
                  <img
                    src={plant.image}
                    alt={plant.name}
                    style={styles.image}
                  />

                  <div style={styles.cardContent}>
                    <h3>{plant.name}</h3>

                    <p style={styles.description}>
                      {plant.description}
                    </p>

                    <p style={styles.price}>
                      ${plant.price.toFixed(2)}
                    </p>

                    <button
                      onClick={() => handleAddToCart(plant)}
                      disabled={isAdded(plant.id)}
                      style={{
                        ...styles.button,
                        ...(isAdded(plant.id)
                          ? styles.disabledButton
                          : {})
                      }}
                    >
                      {isAdded(plant.id) ? "Added to Cart ✓" : "Add to Cart"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: "#f5f8f2",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif"
  },

  navbar: {
    backgroundColor: "#174d32",
    color: "white",
    padding: "18px 5%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px"
  },

  logo: {
    color: "white",
    fontSize: "22px",
    fontWeight: "bold",
    textDecoration: "none"
  },

  navLinks: {
    display: "flex",
    gap: "25px",
    flexWrap: "wrap"
  },

  navLink: {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold"
  },

  header: {
    textAlign: "center",
    padding: "45px 15px",
    backgroundColor: "#dcebd8",
    color: "#174d32"
  },

  container: {
    maxWidth: "1200px",
    margin: "auto",
    padding: "30px 20px"
  },

  category: {
    marginBottom: "50px"
  },

  categoryTitle: {
    color: "#174d32",
    marginBottom: "22px",
    borderBottom: "2px solid #b5d2b0",
    paddingBottom: "10px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "25px"
  },

  card: {
    backgroundColor: "white",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 3px 12px rgba(0,0,0,0.10)"
  },

  image: {
    width: "100%",
    height: "190px",
    objectFit: "cover"
  },

  cardContent: {
    padding: "18px"
  },

  description: {
    color: "#666",
    fontSize: "14px",
    minHeight: "40px",
    marginTop: "10px"
  },

  price: {
    color: "#174d32",
    fontWeight: "bold",
    fontSize: "19px",
    margin: "15px 0"
  },

  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#27834b",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  disabledButton: {
    backgroundColor: "#888",
    cursor: "not-allowed"
  }
};

export default ProductList;
