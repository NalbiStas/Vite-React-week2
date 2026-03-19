function OrderList({ order, updateQuantity }) {
  const total = order.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div>
      {order.length === 0 && <p>No items added</p>}

      {order.map((item) => (
        <div key={item.id} className="d-flex justify-content-between mb-2">
          <span>
            {item.name} ({item.quantity})
          </span>

          <div>
            <button
              className="btn btn-sm btn-danger me-2"
              onClick={() => updateQuantity(item.id, -1)}
            >
              -
            </button>

            <button
              className="btn btn-sm btn-success"
              onClick={() => updateQuantity(item.id, 1)}
            >
              +
            </button>
          </div>
        </div>
      ))}

      <h4>Total: {total} kr</h4>
    </div>
  );
}

export default OrderList;