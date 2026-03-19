import { useState } from "react";
import MenuItem from "./components/MenuItem";
import OrderList from "./components/OrderList";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [menu] = useState([
    { id: 1, name: "Burger", price: 50 },
    { id: 2, name: "Pizza", price: 80 },
    { id: 3, name: "Fries", price: 30 },
  ]);

  const [order, setOrder] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const addToOrder = (item) => {
    const existing = order.find((i) => i.id === item.id);

    if (existing) {
      setOrder(
        order.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      );
    } else {
      setOrder([...order, { ...item, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, amount) => {
    setOrder(
      order
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  return (
    <div className={darkMode ? "bg-dark text-light min-vh-100" : "bg-light text-dark min-vh-100"}>
      <div className="container-fluid py-4">
        
        <button
          className="btn btn-secondary mb-3"
          onClick={() => setDarkMode(!darkMode)}
        >
          Toggle Theme
        </button>

        <h2>Menu</h2>
        <div className="row">
          {menu.map((item) => (
            <MenuItem key={item.id} item={item} addToOrder={addToOrder} />
          ))}
        </div>

        <h2 className="mt-4">Your Order</h2>
        <OrderList order={order} updateQuantity={updateQuantity} />
      </div>
    </div>
  );
}

export default App;