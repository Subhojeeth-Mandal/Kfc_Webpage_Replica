let topfooditems=[
    {
        foodImage: "https://images.ctfassets.net/wtodlh47qxpt/4AcPJzGNNxfXiF1rWvlydj/2a8548a717ff678fbfb0d881b7367ba8/KFC-Gold-Burger-White-Category-23MAY_4.jpg?fm=webp&fit=fill",
        name: "GOLD EDITION"
    },
   {
        foodImage: "https://images.ctfassets.net/wtodlh47qxpt/7zQ4a4xD9BW9Qyl03WlTqR/bbcea04b544b8700ea7fe7834d85feb7/KFC-Box-Meals.jpg?fm=webp&fit=fill",
        name: "BOX MEALS"
    },
    {
        foodImage: "https://images.ctfassets.net/wtodlh47qxpt/5iYMlSgO8gr09Rjbn185qs/8f330ee5eb94ba4eff4f4552e361218d/KFC-Variety-Bucket.jpg?fm=webp&fit=fill",
        name: "VARIETY BUCKET"
    },
    {
        foodImage: "https://images.ctfassets.net/wtodlh47qxpt/169o6qKazOgakFLMKkHUGY/d9d657af816a140bdaf3f5a7d64e3ef7/KFC-Veg.jpg?fm=webp&fit=fill",
        name: "VEG"
    }
]
let middlefooditems=[
    {
        foodImage: "https://images.ctfassets.net/wtodlh47qxpt/2A4wJjZ8ZvCyj7RSxI3iTk/f403b8ceb2f120bf7ef36d5a913ddf6f/KFC-White-Chicken-Bucket.jpg?fm=webp&fit=fill",
        name: "CHICKEN BUCKETS"
    },
    {
        foodImage: "https://images.ctfassets.net/wtodlh47qxpt/3NdeHBtjjYPHMAoOTpEZ0w/d6c6fadd15bcfa8f6bc969aa02207f0c/KFC-Burger.jpg?fm=webp&fit=fill",
        name: "BURGERS"
    },
    {
        foodImage: "https://images.ctfassets.net/wtodlh47qxpt/5VQAImh8fghx8cYtmjRBxu/050c6b65545546ecca314321a5dddc15/CAT89?fm=webp&fit=fill",
        name: "SNACKS"
    },
    {
        foodImage: "https://images.ctfassets.net/wtodlh47qxpt/7tEmaFwdTOKmVNf724nD21/cb386eac4c508bce817d3daa22a1d3b6/KFC-rice-bowl.jpg?fm=webp&fit=fill",
        name: "RICE BOWLZ"
    }
]
let bottomfooditems={
        foodImage: "https://images.ctfassets.net/wtodlh47qxpt/1cS5c1DDcmYuwT0g2edC3f/48712d8b753b8cb6c6abd662398fec70/KFC-Beverages.jpg?fm=webp&fit=fill",
        name: "BEVERAGE & DESSERTS"
    }

const voucherdata = [
  {
    id: 1,
    bannerImage: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/CHKZINGER.jpg?ver=76.58",
    title: "FREE CLASSIC ZINGER",
    minOrderValue: "Min. Order Value 499",
    ctaText: "Apply Offer",
    detailsLink: "View Details"
  },
  {
    id: 2,
    bannerImage: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/ADDCHK99.jpg?ver=76.58",
    title: "2 PC HOT & CRISPY CHICKEN @ RS 99",
    minOrderValue: "Min. Order Value 499",
    ctaText: "Apply Offer",
    detailsLink: "View Details"
  },
  {
    id: 3,
    bannerImage: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/BIGSAVE.jpg?ver=76.58",
    title: "UPTO RS 100 OFF",
    minOrderValue: "Min. Order Value 699",
    ctaText: "Apply Offer",
    detailsLink: "View Details"
  },
  {
    id: 4,
    bannerImage: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/PHP75.jpg?ver=76.58",
    title: "RS 75 OFF",
    minOrderValue: "Min. Order Value 399",
    ctaText: "Apply Offer",
    detailsLink: "View Details"
  },
  {
    id: 5,
    bannerImage: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/VEGZINGER.jpg?ver=76.58",
    title: "FREE VEG ZINGER",
    minOrderValue: "Min. Order Value 499",
    ctaText: "Apply Offer",
    detailsLink: "View Details"
  },
  {
    id: 6,
    bannerImage: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/FREEROLL.jpg?ver=76.58",
    title: "FREE DOUBLE CHICKEN ROLL",
    minOrderValue: "Min. Order Value 999",
    ctaText: "Apply Offer",
    detailsLink: "View Details"
  },
  {
    id: 7,
    bannerImage: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/KFC50.jpg?ver=76.58",
    title: "DELIVERY COUPON",
    minOrderValue: "UPTO RS 100 OFF",
    ctaText: "Apply Offer",
    detailsLink: "View Details"
  },
  {
    id: 8,
    bannerImage: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/KFC50.jpg?ver=76.58",
    title: "50 % OFF ON DELIVERY",
    minOrderValue: "Min. Order Value 250",
    ctaText: "Apply Offer",
    detailsLink: "View Details"
  },
  {
    id: 9,
    bannerImage: "https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/KFC50.jpg?ver=76.58",
    title: "DELIVERY COUPON",
    minOrderValue: "Order From KFC50 Menu",
    ctaText: "Apply Offer",
    detailsLink: "View Details"
  }
]; 

const footerData = {
  brand: {
    name: "KFC",
    logo: "https://images.ctfassets.net/wtodlh47qxpt/25FSYFuEtGct8NSrtpKe6d/b602f6fe0bf294e6a6dff5d7648bf594/KFC_Logo.svg?h=120&w=120&fm=webp&fit=fill"
  },

  columns: [
    {
      heading: "Legal",
      links: [
        "Terms and Conditions",
        "Privacy Center",
        "Disclaimer",
        "Caution Notice"
      ]
    },
    {
      heading: "KFC India",
      links: [
        "About KFC",
        "KFC Care",
        "Careers",
        "Our Golden Past",
        "Responsible Disclosure"
      ]
    },
    {
      heading: "KFC Food",
      links: [
        "Menu",
        "Order Lookup",
        "Gift Card",
        "Nutrition & Allergen"
      ]
    },
    {
      heading: "Support",
      links: [
        "Get Help",
        "Contact Us",
        "KFC Feedback",
        "Privacy Center"
      ]
    }
  ],

  extras: {
    findStore: {
      text: "Find a KFC",
      icon: "location"
    },
    appLinks: [
      {
        name: "Google Play",
        icon: "https://images.ctfassets.net/wtodlh47qxpt/6BdZsyjLn64c06uCIE73d1/fb530f5d5231533b049463f6c7e8a2b1/google_play.svg?h=90&w=266&fm=webp&fit=fill",
        url: "https://play.google.com/store/apps/details?id=com.yum.kfc"
      },
      {
        name: "App Store",
        icon: "https://images.ctfassets.net/wtodlh47qxpt/em3mcMuAdXWlgucSJiTbS/d3ae7e51ed101d829e459355e255c47f/apple.svg?h=90&w=266&fm=webp&fit=fill",
        url: "https://apps.apple.com/in/app/kfc-india-online-ordering-app/id915824379"
      }
    ]
  },

  socialLinks: [
    { name: "Instagram", 
      icon: "https://images.ctfassets.net/wtodlh47qxpt/4ZHyPA2EeaoP3aqtNDriBA/463462a9c27b0aa585e12b21ce3766e0/Social_Insta_White.svg?h=60&w=60&fm=webp&fit=fill",
      url: "https://www.instagram.com/kfcindia_official/" },
    { name: "Facebook", 
      icon: "https://images.ctfassets.net/wtodlh47qxpt/dKiu2meLcfz2DNwsg7nZw/7194830b1ba6f25b158a23d6b2c4752c/Social_Facebook_White.svg?h=60&w=60&fm=webp&fit=fill", 
      url: "https://www.facebook.com/KFCIndia" },
    { name: "Twitter", 
      icon: "https://images.ctfassets.net/wtodlh47qxpt/78z9x0WwdkdXwGVK726EKX/6599ca34ec88e2a6f46d7d94ed85a8ad/Social_Twitter_White.svg?h=60&w=60&fm=webp&fit=fill", 
      url: "https://x.com/KFC_India" }
  ],

  copyright:
    "Copyright © KFC Corporation 2025 All rights reserved build pwa-2504-0-9_53cdc423"
}; 
export {topfooditems , middlefooditems, bottomfooditems,voucherdata, footerData};