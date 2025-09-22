import type { CartItem } from "../index"
import type { ActionType } from "../store/store"

const initialCart: CartItem[] = []

export function cartReducer(state: CartItem[] = initialCart, action: ActionType): CartItem[] {
    switch (action.type) {
        case "ADD_TO_CART": {
            const product = action.payload as CartItem
            const itemFound = state.find(it => it.id === product.id)

            if (itemFound) {
                return state.map(it =>
                    it.id === product.id
                        ? { ...it, quantity: it.quantity + product.quantity }
                        : it
                )
            }
            return [...state, product]
        }

        case "UPDATE_CART_ITEM": {
            const { id, quantity } = action.payload as { id: number; quantity: number }
            return state.map(it =>
                it.id === id ? { ...it, quantity } : it
            )
        }

        case "REMOVE_FROM_CART": {
            const { id } = action.payload as { id: number }
            return state.filter(it => it.id !== id)
        }

        case "CLEAR_CART":
            return []

        default:
            return state
    }
}