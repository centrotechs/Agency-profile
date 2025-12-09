export interface Feature {
    text: string;
    included: boolean;
  }
  
  export interface PricingPlan {
    name: string;
    price: string;
    description: string;
    cta: string;
    highlighted: boolean;
    features: Feature[];
  }
  