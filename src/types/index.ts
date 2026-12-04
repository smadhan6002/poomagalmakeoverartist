export type ServiceCategory =
  | 'Bridal'
  | 'Occasion'
  | 'Technique'
  | 'Editorial';

export interface ServiceItem {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategory;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  startingPrice: number;
  priceLabel: string;
  duration: string;
  image: string;
  imageFocus?: string;
  inclusions: string[];
  idealFor: string;
  relatedSlugs: string[];
  featured?: boolean;
}

export type ProductCategory =
  | 'Necklaces'
  | 'Earrings'
  | 'Chokers'
  | 'Bangles'
  | 'Maangtikka'
  | 'Bridal Sets'
  | 'Skincare & Prep'
  | 'Complexion'
  | 'Lips & Cheeks'
  | 'Eyes'
  | 'Bridal Kits';

export type ProductCraftStyle =
  | 'Jadau Kundan'
  | 'Victorian Polki'
  | 'Chandbali'
  | 'Jhumkas'
  | 'Studs'
  | 'Temple Gold'
  | 'Atelier Beauty';

export interface ProductVariant {
  id: string;
  name: string;
  swatchHex: string;
  priceDelta?: number;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  sku?: string;
  name: string;
  category: ProductCategory;
  craftStyle: ProductCraftStyle;
  subtitle: string;
  description: string;
  ritualNote: string;
  price: number;
  originalPrice?: number;
  discountLabel?: string;
  tag?: string;
  image: string;
  secondaryImage: string;
  imageFocus?: string;
  variants: ProductVariant[];
  specs?: ProductSpec[];
  rating?: number;
  reviewCount?: number;
  inStock: boolean;
  isNewArrival?: boolean;
  featured?: boolean;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  variantId: string;
  variantName: string;
  swatchHex: string;
  quantity: number;
}

export type GalleryCategory =
  | 'Bridal'
  | 'Engagement'
  | 'Reception'
  | 'Party'
  | 'Transformations';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  lookNotes: string;
  image: string;
  imageFocus?: string;
  serviceSlug?: string;
  isTransformation?: boolean;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  occasion: string;
  location: string;
  quote: string;
  serviceName: string;
}
