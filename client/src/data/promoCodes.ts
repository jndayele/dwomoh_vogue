export interface PromoCode {
  code: string;
  label: string;
  type: "percentage" | "fixed" | "shipping";
  value: number;
  minOrder: number;
}

export const promoCodes: PromoCode[] = [
  { code: "WELCOME10", label: "10% off", type: "percentage", value: 10, minOrder: 0 },
  { code: "GHANA20", label: "20% off", type: "percentage", value: 20, minOrder: 200 },
  { code: "SAVE50", label: "GH₵50 off", type: "fixed", value: 50, minOrder: 300 },
  { code: "FREESHIP", label: "Free shipping", type: "shipping", value: 0, minOrder: 0 },
  { code: "BIRKENS15", label: "15% off", type: "percentage", value: 15, minOrder: 150 },
];
