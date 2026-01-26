import { useDispatch, useSelector } from "react-redux";
import {
  addProduct,
  removeProduct,
  updateProduct
} from "../redux/productsSlice";
import { addToCart } from "../redux/cartSlice";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const ProductList = () => {
  const products = useSelector(state => state.products);
  const dispatch = useDispatch();
  const { role, isLoggedIn } = useContext(AuthContext);

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");

  const startEdit = product => {
    setEditId(product.id);
    setEditName(product.name);
    setEditPrice(product.price);
  };

  const saveEdit = id => {
    dispatch(updateProduct({ id, name: editName, price: Number(editPrice) }));
    setEditId(null);
  };

  return (
    <>
      <h3>Products</h3>

      {role === "admin" && (
        <button
          onClick={() =>
            dispatch(
              addProduct({
                id: Date.now(),
                name: "New Product",
                price: 1000
              })
            )
          }
        >
          ➕ Add Product
        </button>
      )}

      <ul>
        {products.map(p => (
          <li key={p.id} className="fade-in">
            {editId === p.id ? (
              <>
                <input
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                />
                <input
                  type="number"
                  value={editPrice}
                  onChange={e => setEditPrice(e.target.value)}
                />
                <button onClick={() => saveEdit(p.id)}>Save</button>
                <button
                  className="danger"
                  onClick={() => setEditId(null)}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span>
                  {p.name} – ₹{p.price}
                </span>

                {isLoggedIn && (
                  <button onClick={() => dispatch(addToCart(p))}>
                    Add to Cart
                  </button>
                )}

                {role === "admin" && (
                  <>
                    <button onClick={() => startEdit(p)}>Edit</button>
                    <button
                      className="danger"
                      onClick={() => dispatch(removeProduct(p.id))}
                    >
                      Delete
                    </button>
                  </>
                )}
              </>
            )}
          </li>
        ))}
      </ul>
    </>
  );
};

export default ProductList;
