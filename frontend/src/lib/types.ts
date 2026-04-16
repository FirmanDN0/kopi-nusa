export type Product = {
  id: string;
  title: string;
  slug: string;
  imageUrl: string;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  price: number;
  isFeatured: boolean;
};

export type CheckoutPayload = {
  productId: string;
  quantity: number;
  customer: {
    name: string;
    email: string;
    phone: string;
  };
};
