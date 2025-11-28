export interface PriceSource {
  [key: `Price${number}` | `MinQt${number}`]: number;
}

export interface PriceStep {
  price: number;
  minQt: number;
}

export interface CartItem {
  id: string;
  ProdReference: string;
  Name: string;
  MainImage?: string;
  selected_color: string | null;
  customizations: unknown | null;
  observations: string;
  quantity: number;
  total_value: number;
}

/**
 * Gera as faixas de preço (steps) a partir de um objeto de origem
 */
export const getPriceSteps = (source: PriceSource): PriceStep[] => {
  const steps: PriceStep[] = [];
  for (let i = 1; i <= 15; i++) {
    const price = source[`Price${i}`];
    const minQt = source[`MinQt${i}`];
    if (price != null && minQt != null) {
      steps.push({ price, minQt });
    }
  }
  return steps;
};

/**
 * Formata valores monetários no padrão pt-BR
 */
export const formatPrice = (value?: number): string =>
  value != null
    ? new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value)
    : "0,00";

/**
 * Formata quantidades numéricas
 */
export const formatQuantity = (value?: number): string =>
  value != null ? new Intl.NumberFormat("pt-BR").format(value) : "0";

/**
 * Adiciona item ao carrinho (localStorage + evento global)
 */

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

interface Product {
    id: string;
    Name: string;
    MainImage?: string;
    AllImageList?: string;
    ProdReference: string;
    Type: string;
    Colors: string;
    Description?: string;
    Prices?: Price[];
    CustomizationDefaultType?: string;
}

interface Price {
    ColorDesc1: string;
    [key: `Price${number}`]: number | undefined;
    [key: `MinQt${number}`]: number | undefined;
}

export const handleAddToCart = (
   product: Product,
  selectedColor: string | null,
  selectedCustomization: Customization | null,
  observations: string,
  price: number,
  minQuantity: number,
  setCartOpen: (open: boolean) => void
) => {
  if (!product) return;

  const item: CartItem = {
    id: product.id,
    ProdReference: product.ProdReference,
    Name: product.Name,
    MainImage: product.MainImage,
    selected_color: selectedColor,
    customizations: selectedCustomization
      ? { type: selectedCustomization.CustomizationTypeName }
      : null,
    observations,
    quantity: minQuantity,
    total_value: price * minQuantity,
  };

  const orderForm = JSON.parse(localStorage.getItem("orderForm") || "[]");
  orderForm.push(item);
  localStorage.setItem("orderForm", JSON.stringify(orderForm));

  const updatedCartCount = orderForm.length;
  localStorage.setItem("cartCount", String(updatedCartCount));

  window.dispatchEvent(new CustomEvent("cartUpdated", { detail: { count: updatedCartCount } }));

  setCartOpen(true);
};