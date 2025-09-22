import type { Product } from "../index"
import type { ActionType } from "../store/store"

const defaultProducts: Product[] = [
    {
        id: 1,
        name: "Pizza",
        detail: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut delenitil",
        price: 30,
        quantity: 1,
        image: "https://pizzahut.vn/_next/image?url=https%3A%2F%2Fcdn.pizzahut.vn%2Fimages%2FWeb_V3%2FProducts_MenuTool%2FPesto%20H%E1%BA%A3i%20S%E1%BA%A3n._20250317172201GL5.webp&w=1170&q=75"
    },
    {
        id: 2,
        name: "Pizza",
        detail: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut delenitil",
        price: 30,
        quantity: 1,
        image: "https://pizzahut.vn/_next/image?url=https%3A%2F%2Fcdn.pizzahut.vn%2Fimages%2FWeb_V3%2FProducts_MenuTool%2FPesto%20H%E1%BA%A3i%20S%E1%BA%A3n._20250317172201GL5.webp&w=1170&q=75"
    },
    {
        id: 3,
        name: "Pizza",
        detail: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut delenitil",
        price: 30,
        quantity: 1,
        image: "https://pizzahut.vn/_next/image?url=https%3A%2F%2Fcdn.pizzahut.vn%2Fimages%2FWeb_V3%2FProducts_MenuTool%2FPesto%20H%E1%BA%A3i%20S%E1%BA%A3n._20250317172201GL5.webp&w=1170&q=75"
    },
    {
        id: 4,
        name: "Pizza",
        detail: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut delenitil",
        price: 30,
        quantity: 1,
        image: "https://pizzahut.vn/_next/image?url=https%3A%2F%2Fcdn.pizzahut.vn%2Fimages%2FWeb_V3%2FProducts_MenuTool%2FPesto%20H%E1%BA%A3i%20S%E1%BA%A3n._20250317172201GL5.webp&w=1170&q=75"
    },
    {
        id: 5,
        name: "Pizza",
        detail: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut delenitil",
        price: 30,
        quantity: 1,
        image: "https://pizzahut.vn/_next/image?url=https%3A%2F%2Fcdn.pizzahut.vn%2Fimages%2FWeb_V3%2FProducts_MenuTool%2FPesto%20H%E1%BA%A3i%20S%E1%BA%A3n._20250317172201GL5.webp&w=1170&q=75"
    }
]

export function listProductsReducer(state: Product[] = defaultProducts, _action: ActionType): Product[] {
    // hiện tại chưa có action nào thay đổi danh sách
    // nên reducer chỉ trả về state ban đầu
    return state
}