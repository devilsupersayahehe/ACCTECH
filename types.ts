import React from 'react';

export type Language = 'vi' | 'en';

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
}

export interface ProductItem {
  id: number;
  name: string;
  category: string;
  image: string;
  desc: string;
}

export interface ArticleItem {
  id: number;
  image: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
}

export interface ReviewItem {
  name: string;
  role: string;
  company: string;
  content: string;
}

export interface Translation {
  nav: {
    home: string;
    features: string;
    services: string;
    products: string;
    stats: string;
    news: string;
    contact: string;
    login: string;
    process: string;
    utilities: string;
    premium: string;
  };
  hero: {
    badge_states: string[];
    title1: string;
    title2: string;
    subtitle: string;
    cta: string;
    demo: string;
    stat_speed: string;
    stat_security: string;
    stat_users: string;
    stat_partners: string;
  };
  features: {
    section_sub: string;
    section_title: string;
    card1_title: string;
    card1_desc: string;
    card2_title: string;
    card2_desc: string;
    card3_title: string;
    card3_desc: string;
    card4_title: string;
    card4_desc: string;
    card5_title: string;
    card5_desc: string;
    card6_title: string;
    card6_desc: string;
    view_more: string;
  };
  products: {
    title: string;
    subtitle: string;
    view_all: string;
    items: ProductItem[];
    transactions: string[];
  };
  contact: {
    title: string;
    subtitle: string;
    name: string;
    email: string;
    message: string;
    submit: string;
    info_title: string;
  };
  services: {
    title: string;
    subtitle: string;
    s1_title: string;
    s1_desc: string;
    s2_title: string;
    s2_desc: string;
    s3_title: string;
    s3_desc: string;
    features: {
      s1: string[];
      s2: string[];
      s3: string[];
    }
  };
  process: {
    title: string;
    subtitle: string;
    step1_title: string;
    step1_desc: string;
    step2_title: string;
    step2_desc: string;
    step3_title: string;
    step3_desc: string;
    step4_title: string;
    step4_desc: string;
  };
  testimonials: {
    title: string;
    subtitle: string;
    items: ReviewItem[];
  };
  stats: {
    title_pre: string;
    title_highlight: string;
    description: string;
    box1_label: string;
    box2_label: string;
    chart_title: string;
    live_label: string;
  };
  news: {
    title: string;
    subtitle: string;
    read_more: string;
    breaking_label: string;
    breaking_items: string[];
    items: ArticleItem[];
  };
  newsletter: {
    title: string;
    subtitle: string;
    placeholder: string;
    button: string;
    success: string;
    note: string;
  };
  footer: {
    desc: string;
    quick_links_title: string;
    quick_links: string[];
    legal_title: string;
    legal_links: string[];
    contact_title: string;
    address: string;
    rights: string;
    design_by: string;
  };
  utilities: {
    title: string;
    subtitle: string;
    tool1_name: string;
    tool1_desc: string;
    tool1_input_ph: string;
    tool1_compare_ph: string;
    tool1_action: string;
    tool2_name: string;
    tool2_desc: string;
    tool2_input_ph: string;
    tool2_action_enc: string;
    tool2_action_dec: string;
    tool3_name: string;
    tool3_desc: string;
    tool3_input_ph: string;
    tool3_action_uuid: string;
    tool3_action_json: string;
    copy: string;
    copied: string;
    match: string;
    no_match: string;
  };
  premium: {
    title: string;
    subtitle: string;
    tab1: string;
    tab2: string;
    tab3: string;
    
    // Metadata
    meta_title: string;
    meta_desc: string;
    meta_drop: string;
    meta_scanning: string;
    meta_risk: string;
    meta_safe: string;
    meta_clean: string;
    
    // AI Security
    ai_title: string;
    ai_desc: string;
    ai_placeholder: string;
    ai_analyze: string;
    ai_detect: string;
    
    // Crypto
    crypto_title: string;
    crypto_desc: string;
    crypto_input: string;
    crypto_output: string;
    crypto_mode: string;

    // Premium Gate
    gate_title: string;
    gate_desc: string;
    gate_btn: string;
    gate_link: string;

    // Safety
    safe_title: string;
    safe_desc: string;
    safe_verified: string;
  };
}