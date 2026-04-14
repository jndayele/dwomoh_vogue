export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqCategory {
  name: string;
  items: FaqItem[];
}

export const faqCategories: FaqCategory[] = [
  {
    name: "Ordering",
    items: [
      { question: "How do I place an order?", answer: "Browse our shop, add items to your cart, and proceed to checkout. You can check out as a guest or create an account for faster future purchases." },
      { question: "Can I modify or cancel my order?", answer: "You can modify or cancel your order within 1 hour of placing it. After that, the order enters our fulfilment process. Contact us at hello@dwomohvogue.com for assistance." },
      { question: "Do you offer gift wrapping?", answer: "Yes! We offer complimentary gift wrapping on all orders. Simply select the gift wrap option at checkout and add a personalised message." },
    ],
  },
  {
    name: "Shipping & Delivery",
    items: [
      { question: "How long does delivery take?", answer: "Delivery times vary by location: Same day for Accra CBD (order by 12pm), 1-2 business days for Greater Accra, 3-5 business days for other regions, and 7-14 business days for international orders." },
      { question: "Do you offer same-day delivery?", answer: "Yes! Same-day delivery is available within Accra CBD for orders placed before 12:00 PM, Monday to Saturday. Standard rate is GH₵30 or free on orders over GH₵500." },
      { question: "How much does shipping cost?", answer: "Standard shipping is free on orders over GH₵500. Otherwise, it's GH₵30 for Accra, GH₵45 for other regions, and calculated at checkout for international orders." },
      { question: "Can I track my order?", answer: "Yes! Use our Track Order page with your order ID and email address. You can also track orders from your account dashboard." },
    ],
  },
  {
    name: "Returns & Refunds",
    items: [
      { question: "What is your return policy?", answer: "We accept returns within 30 days of delivery for unworn shoes in original packaging with all tags attached. Sale items marked as Final Sale are not eligible." },
      { question: "How do I start a return?", answer: "Log in to your account, go to the Returns page, and select the order you'd like to return. We'll email you a prepaid return label." },
      { question: "When will I receive my refund?", answer: "Refunds are processed within 5-7 business days after we receive and inspect the returned item. The refund will be credited to your original payment method." },
    ],
  },
  {
    name: "Sizing & Fit",
    items: [
      { question: "How do I find my size?", answer: "Use our Size Guide on any product page. We recommend measuring your foot in the evening when feet are at their largest. Our sizes follow UK sizing standards." },
      { question: "Do your shoes run true to size?", answer: "Most of our shoes run true to size. Some styles like the Ahenema may run slightly large — check the specific product page for fit notes." },
      { question: "What widths are available?", answer: "Most styles come in standard width. Select styles are available in wide fit — look for the 'Wide' option on the product page." },
    ],
  },
  {
    name: "Payments",
    items: [
      { question: "What payment methods do you accept?", answer: "We accept Visa, Mastercard, MTN Mobile Money, Vodafone Cash, PayPal, and Apple Pay / Google Pay." },
      { question: "Is my payment information secure?", answer: "Absolutely. All payment data is encrypted using industry-standard SSL/TLS encryption. We never store your full card details on our servers." },
      { question: "Can I pay on delivery?", answer: "Pay on delivery is currently available for orders within Accra CBD only. Select 'Pay on Delivery' at checkout if eligible." },
    ],
  },
  {
    name: "Account",
    items: [
      { question: "Do I need an account to shop?", answer: "No, you can check out as a guest. However, creating an account gives you access to order tracking, wishlist, loyalty points, and faster checkout." },
      { question: "How do I reset my password?", answer: "Click 'Forgot Password' on the login page and enter your email. We'll send you a link to reset your password." },
    ],
  },
  {
    name: "Product Care",
    items: [
      { question: "Are your shoes genuine leather?", answer: "Yes, all our leather shoes use 100% genuine leather sourced from local Ghanaian tanneries. We also offer select styles in premium vegan materials." },
      { question: "How should I care for my shoes?", answer: "Clean regularly with a soft brush, condition the leather every 2-3 weeks, protect from moisture, and store with shoe trees. Check our Leather Care Guide on the blog for detailed tips." },
      { question: "Can I customise a pair?", answer: "Custom orders are available for select styles. Contact us at hello@dwomohvogue.com with your requirements and we'll provide a quote." },
    ],
  },
];
