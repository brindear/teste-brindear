import React, { useState, useEffect } from 'react';
import styles from '../../../../../src/app/produto/[slug]/styles.module.scss';
import { Button } from '@mui/material';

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

interface BuyButtonProps {
    product: Product | null;
    setQuantity: React.Dispatch<React.SetStateAction<number>>;
    quantity: number;
    selectedColor: string | null;
    selectedCustomization: Customization | null;
    observations: string;
    price: number;
    setCartOpen: React.Dispatch<React.SetStateAction<boolean>>;
    minQuantity: number;
    formatPrice: (value: number) => string;
}

interface CartItem {
    id: string;
    ProdReference: string;
    Name: string;
    MainImage?: string;
    selected_color: string | null;
    customizations: { type: string } | null;
    observations: string;
    quantity: number;
    total_value: number;
}

const BuyButton: React.FC<BuyButtonProps> = ({
    product,
    setQuantity,
    quantity,
    selectedColor,
    selectedCustomization,
    observations,
    price,
    setCartOpen,
    minQuantity,
    formatPrice
}) => {
    const [inputQuantity, setInputQuantity] = useState<string>(quantity.toString());

    useEffect(() => {
        setInputQuantity(quantity.toString());
    }, [quantity]);

    const handleAddToCart = () => {
        if (!product) return;

        const item: CartItem = {
            id: product.id,
            ProdReference: product.ProdReference,
            Name: product.Name,
            MainImage: product.MainImage,
            selected_color: selectedColor,
            customizations: selectedCustomization
                ? {
                    type: selectedCustomization.CustomizationTypeName,
                }
                : null,
            observations,
            quantity,
            total_value: price * quantity,
        };

        const orderForm = JSON.parse(localStorage.getItem("orderForm") || "[]");
        orderForm.push(item);
        localStorage.setItem("orderForm", JSON.stringify(orderForm));

        const updatedCartCount = orderForm.length;
        localStorage.setItem("cartCount", String(updatedCartCount));

        window.dispatchEvent(new CustomEvent("cartUpdated", { detail: { count: updatedCartCount } }));

        setCartOpen(true);
    };

    const handleBuyWhatsapp = () => {
        if (!product) return;

        const msgLines = [
            "Olá, gostei desse produto que vi no site:",
            "",
            `ID do produto: ${product.ProdReference}`,
            `Nome: ${product.Name}`,
            `Cor: ${selectedColor || "Não selecionada"}`,
            `Personalização: ${selectedCustomization?.CustomizationTypeName || "Nenhuma"}`,
            `Observações: ${observations || "Nenhuma"}`,
            `Quantidade: ${minQuantity}`,
            `Total: R$ ${formatPrice(price * minQuantity)}`,
            "",
            "Poderia criar um orçamento pra mim, por favor?"
        ];

        const message = encodeURIComponent(msgLines.join("\n"));

        const phoneNumber = "5511914001700";

        window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
    };

    return (
        <div className={styles.actions}>
            <div className={styles.quantitySelector}>
                <button
                    className={styles.qtyButtonLeft}
                    onClick={() => setQuantity((q) => Math.max(minQuantity, q - 1))}
                >
                    -
                </button>

                <input
                    type="number"
                    className={styles.qtyInput}
                    value={inputQuantity}
                    min={minQuantity}
                    onChange={(e) => {
                        const value = e.target.value;
                        if (value === "") {
                            setInputQuantity("");
                            return;
                        }

                        const numericValue = parseInt(value, 10);
                        if (!isNaN(numericValue)) {
                            setInputQuantity(value);
                            setQuantity(numericValue);
                        }
                    }}
                />

                <button
                    className={styles.qtyButtonRight}
                    onClick={() => setQuantity((q) => q + 1)}
                >
                    +
                </button>
            </div>
            <Button variant="contained" className={styles.buyButton} onClick={handleAddToCart}>
                Adicionar ao carrinho
            </Button>
            <Button variant="contained" className={styles.whatsappButton} onClick={handleBuyWhatsapp}>
                Comprar pelo Whatsapp
            </Button>
        </div>
    );
}

export default BuyButton;