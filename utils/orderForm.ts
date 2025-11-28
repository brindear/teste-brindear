export interface CartItem {
  id?: number;
  product_name: string;
  main_image: string;
  selected_color: string | null;
  customizations: Customization;
  quantity: number;
  total_value: number;
}

interface Customization {
  CustomizationTypeName: string;
  TableCode: string;
  TableCodeOption: string;
  PriceByColor: boolean;
  PriceByArea: boolean;
  PriceByStitches: boolean;
  MaxColors?: number;
  TableMaxAreaCM?: number;
  TableMaxAreaCM2?: number;
  MaxStitches?: number;
  AditionalStitches?: number;
  TableFullcode?: string;
  [key: `Price${number}` | `MinQt${number}`]: number;
}

const API_URL = "https://brindear-backend.onrender.com/order-form";

// Buscar todos os itens do carrinho
export async function getCartItems(): Promise<CartItem[]> {
  try {
    const res = await fetch(API_URL, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
    });

    if (!res.ok) throw new Error("Erro ao buscar carrinho");
    return await res.json();
  } catch (err) {
    console.error(err);
    return [];
  }
}

// Remover item pelo id
export async function removeCartItem(id: number) {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });

    if (!res.ok) throw new Error("Erro ao remover item do carrinho");
    return await res.json();
  } catch (err) {
    console.error(err);
    return null;
  }
}