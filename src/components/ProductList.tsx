import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import type { Product } from "../index"
import type { RootState } from "../store/store"

export default function ListProduct() {
    const productList = useSelector((state: RootState) => state.listProducts) as Product[]
    const dispatch = useDispatch()
    const [inputValues, setInputValues] = useState<Record<number, number>>({})
    const [isAdded, setIsAdded] = useState(false)

    const changeQuantity = (productId: number, newValue: number) => {
        setInputValues(prev => ({
            ...prev,
            [productId]: newValue
        }))
    }

    const addCart = (product: Product) => {
        const qty = inputValues[product.id] ?? 1
        dispatch({
            type: "ADD_TO_CART",
            payload: {
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: qty,
                image: product.image
            }
        })
        setIsAdded(true)
        setTimeout(() => setIsAdded(false), 3000)
    }

    return (
        <div style={{ padding: "10px", border: "1px solid #ccc" }}>
            <h2>List Products</h2>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
                {productList.map(prod => (
                    <div 
                        key={prod.id} 
                        style={{ border: "1px solid #ddd", padding: "10px", width: "220px" }}
                    >
                        <div style={{ textAlign: "center" }}>
                            <img src={prod.image} alt={prod.name} width="150" />
                        </div>
                        <h3>{prod.name}</h3>
                        <p>{prod.detail}</p>
                        <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                            <input
                                type="number"
                                min={1}
                                value={inputValues[prod.id] ?? 1}
                                onChange={(e) => changeQuantity(prod.id, Number(e.target.value) || 1)}
                                style={{ width: "60px" }}
                            />
                            <span>{prod.price} USD</span>
                            <button onClick={() => addCart(prod)}>Add to Cart</button>
                        </div>
                    </div>
                ))}
            </div>

            {isAdded && (
                <div style={{ marginTop: "10px", color: "green" }}>
                    Add to cart successfully
                </div>
            )}
        </div>
    )
}