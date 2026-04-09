export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: 'Hair Products' | 'Beard Products' | 'Styling Tools' | 'Skincare' | 'Smart Perfume';
  image: string;
  description: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Dari Mooch Beard Oil',
    price: 3000,
    category: 'Beard Products',
    image: 'https://theneeds.pk/cdn/shop/files/Beard_Oil.jpg',
    description: 'Premium beard oil for a healthy, nourished beard. Features rare cedar scent and comes with a grooming comb and precision tool.'
  },
  {
    id: '2',
    name: 'Keratin Hair Serum',
    price: 2500,
    category: 'Hair Products',
    image: 'https://cdn.shopify.com/s/files/1/0276/5317/7437/products/ArganMoroccoOilDamageRepairTherapySerum80ml.jpg',
    description: 'Professional salon keratin system. Full of natural ingredients to repair damaged hair, increase volume, and make hair thicker.'
  },
  {
    id: '3',
    name: 'Keratin Hair Mask',
    price: 3500,
    category: 'Hair Products',
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg1LH-NhtsaP-HZfsU5AkkBxipkTun3TxwIGf1CVLFj9yCDyEAF3D14RBeZ82mlYloZ9b0fYn9sy-ML8Qad56v4xGWoRcmMidD58VqBPtqcIWqlrU9YxTjmeLdeG0ZQXKyDmMzcD2QSKH8ViPMxRy0na7bXOYbegharO2vq3kg6BOJ6SnufFTv7uKf9YTbn/s320/Gemini_Generated_Image_v5u4dov5u4dov5u4.png',
    description: 'Hair care balance hair mask for a healthy scalp. Rapidly repairs and nourishes damaged and coarse hair with natural plant essence.'
  },
  {
    id: '4',
    name: 'Gatsby Hair Wax',
    price: 1500,
    category: 'Hair Products',
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgBDxHMb-k_JWDt7m-IHjr8zI5pvRhgogD4puiGJP4QWJ82qybx6ZrOZDZxllby57uSe69uOF3E5qrOKHwOAkK5FAaVi-9LLVbLd07T1otP2oIknJZ2IFt_Ih-BfxZX5xg3JFrERsBKt8nTLSQyZbG-YOf8KTeqY7LeQtSseVczgofb2ZLyG0mH0QLj9f0Y/s320/Gatsby_Hair_Wax_M_H_75gm_f747a2e6-d8c7-4b2d-97ed-242658fb64d7.webp',
    description: 'Premium hair wax for a strong hold and matte finish. Perfect for styling, texturizing, and keeping your hair in place all day.'
  },
  {
    id: '5',
    name: 'OFFICE POUR HOMME',
    price: 4000,
    originalPrice: 5000,
    category: 'Smart Perfume',
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhIKVPYFiN0g1zH2F8BOw-buo4Btw0ojhu-bFcXHULdeGnZYPiW61F38SlkpluiV37-CWIW9X44T1XKDlDbjvk1NBC5ppI2pRum6pJhJdmFNuOz1D9YPG5OrvFwAP6BaRsXpFnuVpoYSTFYdt1o9OR0qTtSpP6GfTwO0yiQ_E20xMQkTMozXtsyUzB_iXjY/s320/1.jpg',
    description: 'A powerful, fresh, and long-lasting fragrance designed for the modern professional. Command the room with confidence.'
  },
  {
    id: '6',
    name: 'FRESH VIBE',
    price: 4000,
    originalPrice: 4500,
    category: 'Smart Perfume',
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEi0_4bLSrcn2G5IniKd9rFkCnBGXomekyCxnBcj63-lVu-7yPFrAh1rzfDN-9SJPl-xCru-_vSQyW0DMx_Z6fgrgSaa7dVhfCstd2viFXnJLRQqU376dohKl9pn2f3y-rmbV1oWi3UH_msYvPSNJwiGQtugnzbcAFOPz52c__jP4JAfxpXwaRAIE06eD0mU/s320/3.jpg',
    description: 'An uplifting and energetic scent with citrus notes. Perfect for daily wear and an active lifestyle.'
  },
  {
    id: '7',
    name: 'NATURE EDGE',
    price: 4500,
    originalPrice: 5500,
    category: 'Smart Perfume',
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEghDVFfcJRqthD2iKW3nAg075wBLWw9PcDzHkEQHX4_E372Du0okBXaZomCUKQRhDTTGtfkU3Vd71jH5fplx9G1ESSiB5A_4DtdnM7vjEFiQVGfQwDbdvo0YeQcNa2y_yH94DAJm80_xdKU5cOFCI5DWXjI3a2cD4LrUxRPbLUXrEvcJ9MUdZxaD87WQXgT/s320/2.jpg',
    description: 'Earthy, woody, and adventurous. A fragrance that connects you with the raw elements of nature.'
  },
  {
    id: '8',
    name: 'OFFICE POUR FEMME',
    price: 4000,
    originalPrice: 4500,
    category: 'Smart Perfume',
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiARpxWbLVJXnnAooUaRZ3A6jYc5Sl4e3jTRjc7JliloYvxFyf4q4MR2MyD9STWBGjKdy36DkvHbmrj67OSLD1Fk9bNuBMurTYxyokGILoafKlSMzXynO3XZuvLd1Dg6_cnwqQw9BJr6ILHQW82cok4neDnCFzm_hFEBkDo2uy1cBNr-9zqun6LN80C7g0L/s320/22.jpg',
    description: 'Elegant, sophisticated, and empowering. The perfect signature scent for the professional woman.'
  },
  {
    id: '9',
    name: 'BLUE ELEGANCE',
    price: 4000,
    originalPrice: 5000,
    category: 'Smart Perfume',
    image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg2wwKG-87gQwSjFd47PoxlyxI9n_IOwteGeAwuSY_slY52AIkgcGYo6y-c4WzOATKWCrRAC_uqSOSISR2u50FahDO6AX6d4boEY4dljfnu-gaqNTbnZOBotRO3d9b6zCVN2bIHN2f2rKTigilQd70__6FfXcxt_PTQ0UfhEI38enTY3gh9aVCNhCaqHvZf/s320/662472206_897155283284349_3308336418748025879_n.jpg',
    description: 'A deep, mysterious, and captivating fragrance for evening wear and special occasions.'
  }
];
