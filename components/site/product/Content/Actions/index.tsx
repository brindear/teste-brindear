import React from 'react';
import { formatPrice } from '@/app/produto/[slug]/productHelpers';
import { Observations } from '../../Observations';
import { ProductColors } from '../../ProductColors';
import { ProductCustomization } from '../../ProductCustomization';
import { ProductPrices } from '../../ProductPrices';

interface Price {
  ColorDesc1: string;
  [key: `Price${number}`]: number | undefined;
  [key: `MinQt${number}`]: number | undefined;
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

interface PriceStep {
  price: number;
  minQt: number;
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

interface ActionsProps {
  product: Product;
  selectedColor: string | null;
  setSelectedColor: React.Dispatch<React.SetStateAction<string | null>>;
  customizations: Customization[];
  defaultType?: string;
  setSelectedCustomization: React.Dispatch<React.SetStateAction<Customization | null>>;
  priceSteps: PriceStep[];
  quantity: number;
  setQuantity: React.Dispatch<React.SetStateAction<number>>;
  observations: string;
  setObservations: React.Dispatch<React.SetStateAction<string>>;
  setSelectedPriceIndex: React.Dispatch<React.SetStateAction<number | null>>;
}

const Actions: React.FC<ActionsProps> = ({
  product,
  selectedColor,
  setSelectedColor,
  setSelectedPriceIndex,
  customizations,
  defaultType,
  setSelectedCustomization,
  priceSteps,
  quantity,
  setQuantity,
  observations,
  setObservations
}) => {

  return (
    <>
      <ProductColors colors={product.Colors.split(",")} selectedColor={selectedColor} setSelectedColor={setSelectedColor} setSelectedPriceIndex={setSelectedPriceIndex} />
      <ProductCustomization customizations={customizations} defaultType={defaultType} onChange={setSelectedCustomization} />
      <ProductPrices priceSteps={priceSteps} quantity={quantity} setQuantity={setQuantity} formatPrice={formatPrice} />
      <Observations value={observations} onChange={setObservations} />
    </>
  );
}

export default Actions;