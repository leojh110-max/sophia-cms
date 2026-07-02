import type { Schema, Struct } from '@strapi/strapi';

export interface AdBannerAdBanner extends Struct.ComponentSchema {
  collectionName: 'components_ad_banner_ad_banners';
  info: {
    displayName: 'ad_banner';
  };
  attributes: {
    banner_text: Schema.Attribute.String;
  };
}

export interface SectionsAboutUsCraftmanship extends Struct.ComponentSchema {
  collectionName: 'components_sections_about_us_craftmanships';
  info: {
    displayName: 'About Us Craftmanship';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    subtitle: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SectionsAboutUsHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_about_us_heroes';
  info: {
    displayName: 'About Us Hero';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsAboutUsJourney extends Struct.ComponentSchema {
  collectionName: 'components_sections_about_us_journeys';
  info: {
    displayName: 'About Us Journey';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    subtitle: Schema.Attribute.Text;
  };
}

export interface SectionsAboutUsManifesto extends Struct.ComponentSchema {
  collectionName: 'components_sections_about_us_manifestos';
  info: {
    displayName: 'About Us Manifesto';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.Text;
  };
}

export interface SectionsHomeCategory extends Struct.ComponentSchema {
  collectionName: 'components_sections_home_categories';
  info: {
    displayName: 'Home Category';
  };
  attributes: {
    category_list: Schema.Attribute.Component<
      'shared.home-category-item',
      true
    >;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SectionsHomeCelebrate extends Struct.ComponentSchema {
  collectionName: 'components_sections_home_celebrates';
  info: {
    displayName: 'Home Celebrate';
  };
  attributes: {
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsHomeEvent extends Struct.ComponentSchema {
  collectionName: 'components_sections_home_events';
  info: {
    displayName: 'Home Event';
  };
  attributes: {
    description: Schema.Attribute.Text;
    end_date: Schema.Attribute.Date;
    start_date: Schema.Attribute.Date;
    tag: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface SectionsHomeFeaturedSection extends Struct.ComponentSchema {
  collectionName: 'components_sections_home_featured_sections';
  info: {
    displayName: 'Home Featured Section';
  };
  attributes: {
    buttonText: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SectionsHomeLatestCreations extends Struct.ComponentSchema {
  collectionName: 'components_sections_home_latest_creations';
  info: {
    displayName: 'Home Latest Creations';
  };
  attributes: {
    buttonText: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SectionsHomeStory extends Struct.ComponentSchema {
  collectionName: 'components_sections_home_stories';
  info: {
    displayName: 'Home Story';
  };
  attributes: {
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface SectionsHomeVisitUs extends Struct.ComponentSchema {
  collectionName: 'components_sections_home_visit_uses';
  info: {
    displayName: 'Home Visit Us';
  };
  attributes: {
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    facebookIconUrl: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    imageLink: Schema.Attribute.String;
  };
}

export interface SectionsPromotionDialog extends Struct.ComponentSchema {
  collectionName: 'components_sections_promotion_dialogs';
  info: {
    displayName: 'Promotion Dialog';
  };
  attributes: {
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface SharedCarouselItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_carousel_items';
  info: {
    displayName: 'Carousel Item';
  };
  attributes: {
    buttonLink: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    description: Schema.Attribute.Text;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

export interface SharedHomeCategoryItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_home_category_items';
  info: {
    displayName: 'Home Category Item';
  };
  attributes: {
    href: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    label: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'ad-banner.ad-banner': AdBannerAdBanner;
      'sections.about-us-craftmanship': SectionsAboutUsCraftmanship;
      'sections.about-us-hero': SectionsAboutUsHero;
      'sections.about-us-journey': SectionsAboutUsJourney;
      'sections.about-us-manifesto': SectionsAboutUsManifesto;
      'sections.home-category': SectionsHomeCategory;
      'sections.home-celebrate': SectionsHomeCelebrate;
      'sections.home-event': SectionsHomeEvent;
      'sections.home-featured-section': SectionsHomeFeaturedSection;
      'sections.home-latest-creations': SectionsHomeLatestCreations;
      'sections.home-story': SectionsHomeStory;
      'sections.home-visit-us': SectionsHomeVisitUs;
      'sections.promotion-dialog': SectionsPromotionDialog;
      'shared.carousel-item': SharedCarouselItem;
      'shared.home-category-item': SharedHomeCategoryItem;
    }
  }
}
