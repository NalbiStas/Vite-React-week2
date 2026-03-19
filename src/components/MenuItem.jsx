function MenuItem({ item, addToOrder }) {
  return (
    <div className="col-md-4 mb-3">
      <div className="card p-3">
        <h5>{item.name}</h5>
        <p>{item.price} kr</p>
        <button
          className="btn btn-primary"
          onClick={() => addToOrder(item)}
        >
          Add to Order
        </button>
      </div>
    </div>
  );
}

export default MenuItem;