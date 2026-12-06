export interface BannerItem {
  id: string;
  imageUrl: string;
  mobileImageUrl?: string;
  imageFit?: "cover" | "contain";
  heading: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  active: boolean;
}

export interface BannerConfig {
  banners: BannerItem[];
  showBanner: boolean;
  autoPlayInterval: number; // In milliseconds, default 5000 (5 seconds)
}

// Backward compatibility single banner interface
export interface BannerData {
  imageUrl: string;
  heading: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  showBanner: boolean;
}

export const defaultBanners: BannerItem[] = [
  {
    "id": "banner-1",
    "imageUrl": "/banners/jaipur-blue-landscape.png",
    "mobileImageUrl": "/banners/jaipur-blue-portrait.jpeg",
    "imageFit": "contain",
    "heading": "गोपालगंज से जयपुर • शाम 4:00 बजे",
    "description": "नीली Maa Laxmi Luxury AC Sleeper Coach • प्रतिदिन प्रस्थान • बुकिंग: 7488202225",
    "buttonText": "Book Ticket",
    "buttonLink": "#booking-form",
    "active": true
  },
  {
    "id": "banner-2",
    "imageUrl": "/banners/jaipur-yellow-landscape.png",
    "mobileImageUrl": "/banners/jaipur-yellow-portrait.jpeg",
    "imageFit": "contain",
    "heading": "गोपालगंज से जयपुर • शाम 4:00 बजे",
    "description": "पीली Maa Laxmi Luxury AC Sleeper Coach • प्रतिदिन प्रस्थान • बुकिंग: 7488202225",
    "buttonText": "Reserve Seat",
    "buttonLink": "#booking-form",
    "active": true
  },
  {
    "id": "banner-3",
    "imageUrl": "/banners/maa-laxmi-routes-landscape.png",
    "mobileImageUrl": "/banners/maa-laxmi-routes-portrait.jpeg",
    "imageFit": "contain",
    "heading": "माँ लक्ष्मी ट्रैवल्स • दिल्ली और जयपुर",
    "description": "गोपालगंज से डेली शाम 5:00 बजे • प्रमुख स्टॉप: बनारस, सिलीगुड़ी, कोलकाता, लखनऊ, आगरा, दिल्ली, जयपुर • बुकिंग: 7488202225",
    "buttonText": "Enquire Routes",
    "buttonLink": "#booking-form",
    "active": true
  }
];

export const defaultBannerConfig: BannerConfig = {
  banners: defaultBanners,
  showBanner: true,
  autoPlayInterval: 3000,
};

export const defaultBannerData: BannerData = {
  imageUrl: defaultBanners[0].imageUrl,
  heading: defaultBanners[0].heading,
  description: defaultBanners[0].description,
  buttonText: defaultBanners[0].buttonText,
  buttonLink: defaultBanners[0].buttonLink,
  showBanner: true,
};
