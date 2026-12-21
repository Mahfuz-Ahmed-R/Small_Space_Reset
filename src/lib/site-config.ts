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
  "lively": {
      "eyebrow": "From small rentals",
      "headline": "Small space,",
      "accent": "calm mind.",
      "cover": "Cover 01 / 02",
      "promise": "10-minute zones, zero-drill storage, room-by-room resets — made for studios and first rentals.",
      "gallery": [
          {
              "src": "/images/lively/lively-1.webp",
              "alt": "A calm, plant-filled small living room with woven baskets and a round coffee table",
              "caption": "The reset look: clear surfaces, baskets with a job, light coming in."
          },
          {
              "src": "/images/lively/lively-2.webp",
              "alt": "A tidy rental entryway with hooks, a slim shoe tray and a key bowl",
              "caption": "Entryway first: one drop zone stops the whole-home pile-up."
          }
      ],
      "methodTitle": "The reset method",
      "methodIntro": "No marathon cleaning days. Small zones, timed sessions, and storage that leaves walls exactly as you found them.",
      "steps": [
          {
              "title": "Pick one zone",
              "text": "Entryway, one drawer, one shelf. A zone you can finish beats a whole-home promise you abandon."
          },
          {
              "title": "Sort in 10 minutes",
              "text": "Keep, relocate, donate, trash. Measure before you buy a single basket or hook."
          },
          {
              "title": "Give it a home",
              "text": "Label it, photograph the finished zone, and reset it nightly in under two minutes."
          }
      ]
  },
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
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://small-space-reset.pages.dev').replace(/\/+$/, '');
