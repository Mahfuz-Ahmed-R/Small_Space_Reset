export const SITE_CONFIG = {
  "brand": "Small Space Reset",
  "slugName": "small-space-reset",
  "tagline": "Practical small-apartment declutter checklists, rental-friendly storage ideas, and calm reset routines.",
  "heroTitle": "Small Space Reset: Calm, Renter-Friendly Organization",
  "heroSubtitle": "Step-by-step declutter challenges, zero-drill storage ideas, and room-by-room cleaning checklists built for studios and small rentals.",
  "niche": "Small-Apartment & Renter Reset",
  "pinterest": "@getsmallspacereset",
  "postRoute": "posts",
  "privacyRoute": "privacy-policy",
  "extraLegal": null,
  "aboutSummary": "Small Space Reset publishes practical, renter-safe organization checklists, room reset routines, and storage layouts designed for studios and small apartments.",
  "honestyNote": "All checklists and budget figures are research-based planning examples. Renter rules vary by lease; always test adhesives on an inconspicuous spot first.",
  "categories": [
    {
      "name": "Small Apartment Declutter Challenge",
      "slug": "small-apartment-declutter-challenge"
    },
    {
      "name": "Rental-Friendly Storage Ideas",
      "slug": "rental-friendly-storage-ideas"
    },
    {
      "name": "Sunday Reset Checklists",
      "slug": "sunday-reset-checklists"
    },
    {
      "name": "Small Kitchen & Pantry Organization",
      "slug": "small-kitchen-pantry-organization"
    },
    {
      "name": "Spring Cleaning by Room",
      "slug": "spring-cleaning-by-room"
    }
  ]
} as const;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://small-space-reset.vercel.app').replace(/\/+$/, '');
