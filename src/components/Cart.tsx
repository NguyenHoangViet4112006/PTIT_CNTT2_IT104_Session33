import { useState } from 'react';
import type { CartItem } from '../index';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store/store';

export default function Cart() {
    const cart = useSelector((state: RootState) => state.cart);
    const dispatch = useDispatch();

    const updateQuantity = (id: number, quantity: number) => {
        if (quantity > 0) {
        dispatch({ type: "UPDATE_CART_ITEM", payload: { id, quantity } });
        }
    };

    const removeItem = (id: number) => {
        dispatch({ type: "REMOVE_FROM_CART", payload: { id } });
    };
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return (
        <div style={{ border: "1px solid #aaa", padding: "16px", width: "45%" }}>
        <h2>Shopping Cart</h2>

        {cart.length === 0 ? (
            <p>No products in cart</p>
        ) : (
            <>
            <table style={{ width: "100%", borderCollapse: "collapse" }} border={1}>
                <thead>
                <tr>
                    <th>#</th>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Action</th>
                </tr>
                </thead>
                <tbody>
                {cart.map((item, index) => (
                    <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.name}</td>
                    <td>{item.price} USD</td>
                    <td>
                        <input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) =>
                            updateQuantity(item.id, Number(e.target.value))
                        }
                        style={{ width: "50px" }}
                        />
                    </td>
                    <td>
                        <button onClick={() => updateQuantity(item.id, item.quantity)}>
                        Update
                        </button>
                        <button
                        onClick={() => removeItem(item.id)}
                        style={{ marginLeft: "5px" }}
                        >
                        Delete
                        </button>
                    </td>
                    </tr>
                ))}
                </tbody>
            </table>

            <div style={{ marginTop: "10px" }}>
                <p>There are {cart.length} items in your cart.</p>
                <h3>Total: {total} USD</h3>
            </div>
            </>
        )}
        </div>
    );
}