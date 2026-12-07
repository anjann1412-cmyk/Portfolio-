/**
 * ADSPARKSTUDIO -- CENTRAL CONTENT CONFIGURATION
 * Edit all copy, UGC ad videos, graphic design creatives, services, and contact details here.
 *
 * All portfolio work (videos + graphic design images) lives in `SITE_CONFIG.workItems`
 * with fields: id, type ('video' | 'image'), title, category, src.
 * - Hero slider automatically plays the first 5 video items.
 * - Work -> UGC Ads displays all video items with auto-generated category filter tabs.
 * - Work -> Graphic Design displays all image items with auto-generated category filter tabs.
 */

export interface NavLinkItem {
  label: string;
  href: string;
}

export type WorkItemType = 'video' | 'image';

export interface WorkItem {
  id: string;
  type: WorkItemType;
  title: string;
  category: string;
  src: string;
}

export interface MarqueeTileItem {
  id: string;
  imageUrl: string;
  alt: string;
  campaign: string;
  objectPosition?: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ServiceItem {
  number: string;
  name: string;
  description: string;
}

// Local high-resolution marquee showcase thumbnails
const MARQUEE_ASSETS = {
  skincareReel: '/src/assets/images/ugc_skincare_reel_1796588786678.jpg',
  fashionReel: '/src/assets/images/ugc_fashion_reel_1796588787544.jpg',
  skincareStudio: '/src/assets/images/ugc_skincare_studio_1796588788559.jpg',
  fashionCampaign: '/src/assets/images/ugc_fashion_campaign_1796588789762.jpg',
  spiceKitchen: '/src/assets/images/ugc_spice_kitchen_1796588790221.jpg',
} as const;

export const SITE_CONFIG = {
  brand: {
    name: 'Adsparkstudio',
    accentColor: '#FFB400',
    statement: 'We make ads people actually watch.',
    tagline: 'we create scroll-stopping ugc ads that make your brand sell',
    copyright: '© 2026 Adsparkstudio',
  },

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Work', href: '#work' },
    { label: 'Contact', href: '#contact' },
  ] as NavLinkItem[],

  contact: {
    heading: "Let's create your next ad",
    whatsappDisplay: '+91 8249077588',
    whatsappUrl: 'https://wa.me/918249077588',
    whatsappPrefilledUrl:
      'https://wa.me/918249077588?text=Hi%20Adsparkstudio%2C%20I%20want%20to%20create%20an%20ad.',
    email: 'adsparkstudio31@gmail.com',
    ctaLabel: 'Contact Us',
    projectTypes: ['Product Ads', 'Fashion', 'Food', 'Tech', 'Other'],
    socials: [
      {
        name: 'Instagram',
        url: 'https://instagram.com/adsparkstudio',
      },
      {
        name: 'LinkedIn',
        url: 'https://linkedin.com/company/adsparkstudio',
      },
    ],
  },

  /**
   * Unified Portfolio Array (10 UGC Ad Videos + 25 Graphic Design Images).
   * Edit any `title` or `category` here — filter tabs update automatically.
   */
  workItems: [
    // ========================
    // UGC AD VIDEOS (10)
    // ========================
    {
      id: 'vid-01',
      type: 'video',
      title: 'Paradyse Mafia Oud',
      category: 'Perfume',
      src: '/assets/aistudio/Embrace_the_power__feel_the_intensity._Mafia_Oud_is_not_just_a_scent__it_s_a_statement._Strong__mysterious__and_unforgettable_are_you_ready_to_leave_your_mar_7217b0c4.mp4',
    },
    {
      id: 'vid-02',
      type: 'video',
      title: 'Creed Carmina Fragrance',
      category: 'Perfume',
      src: '/assets/aistudio/Creed_AI______A_storm_of_ingredients._One_perfectly_branded_story.__What_used_to_take_hours_of_compositing__retouching__and_motion_design_can_now_be_v__7cd3a0fa.mp4',
    },
    {
      id: 'vid-03',
      type: 'video',
      title: 'Plix Pomegranate Serum',
      category: 'Skincare',
      src: '/assets/aistudio/____AI_would_never_Me__watch_this____myplixlife__AI_beauty_ad___AI_product_photography___skincare_commercial___serum_campaign___beauty_advert_b136394d.mp4',
    },
    {
      id: 'vid-04',
      type: 'video',
      title: 'YSL Babycat Billboard',
      category: 'Perfume',
      src: '/assets/aistudio/AI_billboard_effect_tutorial_____What_if_a_luxury_fragrance_campaign_could_come_to_life_beyond_the_billboard___From_a_larger-than-life_YSL_Babycat_adve__a75b0e50.mp4',
    },
    {
      id: 'vid-05',
      type: 'video',
      title: 'Coffee Spill Freeze-Frame',
      category: 'Fashion',
      src: '/assets/aistudio/what_if_a_coffee_spill_became_a_full-blown_cinematic_moment___she_walks._someone_clips_her_shoulder._the_coffee_flies.__then_everything_freezes_at_2__speed.__c0967a0e.mp4',
    },
    {
      id: 'vid-06',
      type: 'video',
      title: 'Yoga Bar Protein Oats',
      category: 'Food',
      src: '/assets/aistudio/A_creative_take_on__yogabars.in___We_imagined_the_product_through_our_own_visual_language_and_brought_the_concept_to_life_as_a_video.__Brand____yogabars.in___f400e13c.mp4',
    },
    {
      id: 'vid-07',
      type: 'video',
      title: 'Bazana Trail Mix',
      category: 'Food',
      src: '/assets/aistudio/What_happens_when_5_super_ingredients_come_together__A_punch_you_ll_keep_coming_back_to.___Bazana__NutsAndSeeds__seeds__HealthySnacks__5in1_MP4__b14369c5.mp4',
    },
    {
      id: 'vid-08',
      type: 'video',
      title: 'HyFy Masala Masti Chips',
      category: 'Food',
      src: '/assets/aistudio/__This_isn_t_a_chips_ad._It_s_a_HyFy_ad_wearing_a_chips_packet._______We_took_an_everyday_snack_and_turned_it_into_a_cinematic__scroll-stopping_experi__53178d0f.mp4',
    },
    {
      id: 'vid-09',
      type: 'video',
      title: 'Hira Love Letters Perfume',
      category: 'Perfume',
      src: '/assets/aistudio/A_creative_take_on__hira.fragrances___We_imagined_the_perfume_through_our_own_visual_language_and_brought_the_concept_to_life_as_a_video.__Brand_-__hira.fra__a1ca9da1.mp4',
    },
    {
      id: 'vid-10',
      type: 'video',
      title: 'Comet Limited Edition',
      category: 'Fashion',
      src: '/assets/aistudio/A_creative_take_on__thecometuniverse_Limited_Edition.__We_imagined_the_product_through_our_own_visual_language_and_brought_the_concept_to_life_as_a_film._.___730ccf1a.mp4',
    },

    // ========================
    // GRAPHIC DESIGN IMAGES (25)
    // ========================
    {
      id: 'img-01',
      type: 'image',
      title: 'Bubble Cosmic Silk Studio',
      category: 'Skincare',
      src: '/assets/aistudio/1_product._6_luxury_campaigns_concepts.__Mood__typography__lighting__color_palatte_-_when_these_elements_align__you_aren_t_selling_a_product_anymore__You_re__9dcbc5b2.jpg',
    },
    {
      id: 'img-02',
      type: 'image',
      title: 'Melo Mango Sunrise',
      category: 'Food',
      src: '/assets/aistudio/Melo_Ice_Cream___a_fun_little_brand_world_made_for_creamy_moments____For_this_concept__I_wanted_the_visuals_to_feel_playful__colorful__and_instantly_hap_3_a5913f84.jpg',
    },
    {
      id: 'img-03',
      type: 'image',
      title: 'Caramel Cheesecake Poster',
      category: 'Food',
      src: '/assets/aistudio/Here_s_a_collection_of_some_of_my_recent_Canva_designs._Every_slide_represents_a_new_lesson__a_new_challenge__and_a_step_forward_in_my_creative_journey.___1_7221ad50.webp',
    },
    {
      id: 'img-04',
      type: 'image',
      title: 'ClayCo Rice & Sake Mask',
      category: 'Skincare',
      src: '/assets/aistudio/__Turning_imagination_into_scroll-stopping_visuals___From_skincare_to_fashion__watch_how_AI_creates_product_shots_that_feel_premium___unreal_at_the_s_4_c7b62816.webp',
    },
    {
      id: 'img-05',
      type: 'image',
      title: 'Crispy Chicken Burger',
      category: 'Food',
      src: '/assets/aistudio/Here_s_a_collection_of_some_of_my_recent_Canva_designs._Every_slide_represents_a_new_lesson__a_new_challenge__and_a_step_forward_in_my_creative_journey.___2_b957603e.webp',
    },
    {
      id: 'img-06',
      type: 'image',
      title: 'Harvest Gold Within Reach',
      category: 'Food',
      src: '/assets/aistudio/Harvest_Gold___Social_Media_Campaign_____creativepost__tranding__graphic__socialmediaagency__explorepage__JPG__1_8e8be92b.jpg',
    },
    {
      id: 'img-07',
      type: 'image',
      title: 'Melo Berry Bliss',
      category: 'Food',
      src: '/assets/aistudio/Melo_Ice_Cream___a_fun_little_brand_world_made_for_creamy_moments____For_this_concept__I_wanted_the_visuals_to_feel_playful__colorful__and_instantly_hap_4_25e75416.jpg',
    },
    {
      id: 'img-08',
      type: 'image',
      title: 'Bubble Pure Silk Energy',
      category: 'Skincare',
      src: '/assets/aistudio/1_product._6_luxury_campaigns_concepts.__Mood__typography__lighting__color_palatte_-_when_these_elements_align__you_aren_t_selling_a_product_anymore__You_r_2_e323b7e2.jpg',
    },
    {
      id: 'img-09',
      type: 'image',
      title: 'Dot & Key Moisturizer',
      category: 'Skincare',
      src: '/assets/aistudio/__Turning_imagination_into_scroll-stopping_visuals___From_skincare_to_fashion__watch_how_AI_creates_product_shots_that_feel_premium___unreal_at_the_sa__aba2c694.webp',
    },
    {
      id: 'img-10',
      type: 'image',
      title: 'Frutzy Brand Lineup',
      category: 'Food',
      src: '/assets/aistudio/Fruit__but_make_it_fun____From_crunchy_snacking_to_smoothies__desserts_to_baking__Frutzy_fits_right_into_every_craving.__Snack_it._Blend_it._Scoop_it.___7d7c50e3.jpg',
    },
    {
      id: 'img-11',
      type: 'image',
      title: 'Melo Strawberry Vibe',
      category: 'Food',
      src: '/assets/aistudio/Melo_Ice_Cream___a_fun_little_brand_world_made_for_creamy_moments____For_this_concept__I_wanted_the_visuals_to_feel_playful__colorful__and_instantly_hap_1_ec6216bd.jpg',
    },
    {
      id: 'img-12',
      type: 'image',
      title: 'Melo Sunny Vibe',
      category: 'Food',
      src: '/assets/aistudio/Melo_Ice_Cream___a_fun_little_brand_world_made_for_creamy_moments____For_this_concept__I_wanted_the_visuals_to_feel_playful__colorful__and_instantly_hap_2_a9049d4d.jpg',
    },
    {
      id: 'img-13',
      type: 'image',
      title: 'Vanilla Milkshake Poster',
      category: 'Food',
      src: '/assets/aistudio/Here_s_a_collection_of_some_of_my_recent_Canva_designs._Every_slide_represents_a_new_lesson__a_new_challenge__and_a_step_forward_in_my_creative_journey.___W_36d5dadf.webp',
    },
    {
      id: 'img-14',
      type: 'image',
      title: 'Special Egg Biryani',
      category: 'Food',
      src: '/assets/aistudio/Here_s_a_collection_of_some_of_my_recent_Canva_designs._Every_slide_represents_a_new_lesson__a_new_challenge__and_a_step_forward_in_my_creative_journey.___3_a26870d1.webp',
    },
    {
      id: 'img-15',
      type: 'image',
      title: 'SugarbearPRO Sleep Gummies',
      category: 'Product Ads',
      src: '/assets/aistudio/__Turning_imagination_into_scroll-stopping_visuals___From_skincare_to_fashion__watch_how_AI_creates_product_shots_that_feel_premium___unreal_at_the_s_2_cae64282.webp',
    },
    {
      id: 'img-16',
      type: 'image',
      title: 'EleGanz SPF 50 Spray',
      category: 'Skincare',
      src: '/assets/aistudio/__Turning_imagination_into_scroll-stopping_visuals___From_skincare_to_fashion__watch_how_AI_creates_product_shots_that_feel_premium___unreal_at_the_s_5_3977aa26.webp',
    },
    {
      id: 'img-17',
      type: 'image',
      title: 'Bubble Softness Campaign',
      category: 'Skincare',
      src: '/assets/aistudio/1_product._6_luxury_campaigns_concepts.__Mood__typography__lighting__color_palatte_-_when_these_elements_align__you_aren_t_selling_a_product_anymore__You_r_1_72f8d45f.jpg',
    },
    {
      id: 'img-18',
      type: 'image',
      title: 'Melo The Products',
      category: 'Food',
      src: '/assets/aistudio/Melo_Ice_Cream___a_fun_little_brand_world_made_for_creamy_moments____For_this_concept__I_wanted_the_visuals_to_feel_playful__colorful__and_instantly_happ__5d5224d7.jpg',
    },
    {
      id: 'img-19',
      type: 'image',
      title: 'Velva Sunscreen Splash',
      category: 'Skincare',
      src: '/assets/aistudio/__Turning_imagination_into_scroll-stopping_visuals___From_skincare_to_fashion__watch_how_AI_creates_product_shots_that_feel_premium___unreal_at_the_s_3_cb53f32b.webp',
    },
    {
      id: 'img-20',
      type: 'image',
      title: 'numbuz:n No.3 Essence',
      category: 'Skincare',
      src: '/assets/aistudio/__Turning_imagination_into_scroll-stopping_visuals___From_skincare_to_fashion__watch_how_AI_creates_product_shots_that_feel_premium___unreal_at_the_s_1_96d97352.webp',
    },
    {
      id: 'img-21',
      type: 'image',
      title: 'Harvest Gold Kept Close',
      category: 'Food',
      src: '/assets/aistudio/Harvest_Gold___Social_Media_Campaign_____creativepost__tranding__graphic__socialmediaagency__explorepage__JPG__46ccede4.jpg',
    },
    {
      id: 'img-22',
      type: 'image',
      title: 'Bubble Cosmic Silk Plinth',
      category: 'Skincare',
      src: '/assets/aistudio/1_product._6_luxury_campaigns_concepts.__Mood__typography__lighting__color_palatte_-_when_these_elements_align__you_aren_t_selling_a_product_anymore__You_r_3_1695bba1.jpg',
    },
    {
      id: 'img-23',
      type: 'image',
      title: 'Melo Pint Stack Editorial',
      category: 'Food',
      src: '/assets/aistudio/Melo_Ice_Cream___a_fun_little_brand_world_made_for_creamy_moments____For_this_concept__I_wanted_the_visuals_to_feel_playful__colorful__and_instantly_hap_5_0c068422.jpg',
    },
    {
      id: 'img-24',
      type: 'image',
      title: 'Frutzy Mix It Campaign',
      category: 'Food',
      src: '/assets/aistudio/Fruit__but_make_it_fun____From_crunchy_snacking_to_smoothies__desserts_to_baking__Frutzy_fits_right_into_every_craving.__Snack_it._Blend_it._Scoop_it._3_1e507fbf.jpg',
    },
    {
      id: 'img-25',
      type: 'image',
      title: 'Frutzy Snack It Campaign',
      category: 'Food',
      src: '/assets/aistudio/Fruit__but_make_it_fun____From_crunchy_snacking_to_smoothies__desserts_to_baking__Frutzy_fits_right_into_every_craving.__Snack_it._Blend_it._Scoop_it._1_759a308d.jpg',
    },
  ] as WorkItem[],

  // 21 thumbnail tiles (Row 1 uses first 11, Row 2 uses remaining 10)
  marqueeThumbnails: [
    { id: 'm-01', imageUrl: MARQUEE_ASSETS.skincareStudio, alt: 'Botanical serum flatlay ad', campaign: 'Glow Skincare', objectPosition: 'center center' },
    { id: 'm-02', imageUrl: MARQUEE_ASSETS.fashionCampaign, alt: 'Rooftop streetwear campaign', campaign: 'Urban Threads', objectPosition: 'center 20%' },
    { id: 'm-03', imageUrl: MARQUEE_ASSETS.spiceKitchen, alt: 'Chili drizzle food ad', campaign: 'Spice Route Kitchen', objectPosition: 'center center' },
    { id: 'm-04', imageUrl: MARQUEE_ASSETS.skincareReel, alt: 'Creator skincare application UGC frame', campaign: 'Glow Skincare', objectPosition: 'center 22%' },
    { id: 'm-05', imageUrl: MARQUEE_ASSETS.fashionReel, alt: 'Creator streetwear outfit check reel', campaign: 'Urban Threads', objectPosition: 'center 25%' },
    { id: 'm-06', imageUrl: MARQUEE_ASSETS.spiceKitchen, alt: 'Artisanal flatbread and spiced bowl close-up', campaign: 'Spice Route Kitchen', objectPosition: 'right bottom' },
    { id: 'm-07', imageUrl: MARQUEE_ASSETS.skincareStudio, alt: 'Amber dropper bottles in morning sunbeams', campaign: 'Glow Skincare', objectPosition: 'left center' },
    { id: 'm-08', imageUrl: MARQUEE_ASSETS.fashionCampaign, alt: 'Golden hour architectural fashion reel', campaign: 'Urban Threads', objectPosition: 'right 20%' },
    { id: 'm-09', imageUrl: MARQUEE_ASSETS.skincareReel, alt: 'Natural light beauty testimonial hook', campaign: 'Glow Skincare', objectPosition: 'center 35%' },
    { id: 'm-10', imageUrl: MARQUEE_ASSETS.spiceKitchen, alt: 'Steaming gourmet fusion bowl pour shot', campaign: 'Spice Route Kitchen', objectPosition: 'left top' },
    { id: 'm-11', imageUrl: MARQUEE_ASSETS.fashionReel, alt: 'Industrial loft creator try-on haul', campaign: 'Urban Threads', objectPosition: 'center 15%' },
    // Row 2 (10 tiles)
    { id: 'm-12', imageUrl: MARQUEE_ASSETS.fashionCampaign, alt: 'Minimalist neutral outerwear street campaign', campaign: 'Urban Threads', objectPosition: 'center 30%' },
    { id: 'm-13', imageUrl: MARQUEE_ASSETS.spiceKitchen, alt: 'Crispy flatbread and chili crisp tasting ad', campaign: 'Spice Route Kitchen', objectPosition: 'center 60%' },
    { id: 'm-14', imageUrl: MARQUEE_ASSETS.skincareStudio, alt: 'Dewy travertine serum showcase frame', campaign: 'Glow Skincare', objectPosition: 'right center' },
    { id: 'm-15', imageUrl: MARQUEE_ASSETS.fashionReel, alt: 'Sneaker and utility jacket styling reel', campaign: 'Urban Threads', objectPosition: 'center 70%' },
    { id: 'm-16', imageUrl: MARQUEE_ASSETS.skincareReel, alt: 'Morning bathroom mirror UGC skincare routine', campaign: 'Glow Skincare', objectPosition: 'center 18%' },
    { id: 'm-17', imageUrl: MARQUEE_ASSETS.spiceKitchen, alt: 'Warm kitchen chef pour culinary hook', campaign: 'Spice Route Kitchen', objectPosition: 'center 25%' },
    { id: 'm-18', imageUrl: MARQUEE_ASSETS.fashionCampaign, alt: 'City concrete terrace editorial lookbook', campaign: 'Urban Threads', objectPosition: 'left 25%' },
    { id: 'm-19', imageUrl: MARQUEE_ASSETS.skincareStudio, alt: 'Night repair elixir product ad thumbnail', campaign: 'Glow Skincare', objectPosition: 'center 40%' },
    { id: 'm-20', imageUrl: MARQUEE_ASSETS.fashionReel, alt: 'Creator handheld fashion story creative', campaign: 'Urban Threads', objectPosition: 'center 40%' },
    { id: 'm-21', imageUrl: MARQUEE_ASSETS.spiceKitchen, alt: 'Fresh herb garnish food brand ad frame', campaign: 'Spice Route Kitchen', objectPosition: 'left bottom' },
  ] as MarqueeTileItem[],

  about: {
    heading: 'About us',
    paragraph:
      "At Adsparkstudio we create UGC ads that look real, feel relatable, and turn viewers into customers. From product ads to fashion, food and tech brands, we help businesses stand out with fast delivery and affordable pricing. Let's build something incredible together!",
    stats: [
      { value: '50+', label: 'Ads Created' },
      { value: '20+', label: 'Brands' },
      { value: '48hr', label: 'Delivery' },
    ] as StatItem[],
  },

  services: {
    heading: 'Services',
    items: [
      {
        number: '01',
        name: 'UGC Video Ads',
        description:
          'Authentic, creator-style video ads that feel real and make people stop scrolling, built to convert on Instagram, Facebook and TikTok.',
      },
      {
        number: '02',
        name: 'Product Ads',
        description:
          'Eye-catching product showcase ads with strong hooks, clean visuals and clear calls to action that drive sales.',
      },
      {
        number: '03',
        name: 'Reels & Shorts',
        description:
          'Short-form vertical content made for Reels, Shorts and TikTok that grows reach and keeps viewers watching.',
      },
      {
        number: '04',
        name: 'Scripts & Hooks',
        description:
          'Powerful scripts and opening hooks written to grab attention in the first 3 seconds and keep the viewer till the end.',
      },
      {
        number: '05',
        name: 'Brand Creatives',
        description:
          'Cohesive ad creatives, thumbnails and visuals that give your brand a clear, memorable and consistent look.',
      },
    ] as ServiceItem[],
  },

  work: {
    heading: 'Our Work',
    ugcHeading: 'UGC Ads',
    graphicHeading: 'Graphic Design',
  },
} as const;
