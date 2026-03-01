
import { Destination, SafetyRating, Experience, JournalEntry } from './types';

export const IMAGES = {
  LAAS_GEEL: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1f56INlhKui_FUB9RFS-GrT-XF8yQ_3IJ_bwIOUbYl3PjAHUBzMslm5C-d0yscwnq54s4VlrhRu5rlMAjTi3n3Ou_lyEzBVUXtdbaK8y19igeyDM_6DyDwbxvkf-FbGUMmNOUlONzFdgk-uK1RuWX0U-JSWdSmsHAEm_Dy-GFeU1TaBHXhy_ygugCeMid6q4W0jtl6xUfnUyoLINyOOtwILMWYlY5E2CPfGUICCulWXSp1duFAjI0GWEGu_GTQngGgoJf8V8idLU',
  LIIDO: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDWHSLoDKtWmP-ZcynlHQly5F23yX1ZHDB8OhWRoSlKv9HIzT6WhSngJ4b7fWeVK4h1624rj96w2RdqF6fnCFfLBj8sPkhe6NLW5Z8fg4LHRBwV3_6-4XpYBLe-F9I1JXlsAAbLqh4HQC8P878j6WV522SoUGlrTFd1O98zzqC_zS7mfVH3mRkAy4BlDLVHzHlUNARCIh-GwCukhPwv4Elv-DhRgEOsA-4Wvib-oqCNe0SWGn33xc-0l_bbk4KwdcJNyjmXAfleJI',
  LAG_BADANA: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA8JdfuvihRxf99Pr_kQGYd74WFTNISPG3cHC6FrEdUY1O-srwUJ6UkXU3w-MSZEG1zIlGoJt7sDm8ed3up2tD6cLcM8DS7uV9VGPIT8Kjh5Q66OtlAzL8IbBhQPvY4o11xV-Evs527p2UNPztKDgDNN6TiMbBAR3oQ9gKomgBIY1BcZ8nnCcE9KYnzlTErKatqhFlljW7cjR079Ltq30jscFQesT5uQ7l3Y0DVNy7OA5jYgruGdd1SvH5rr-ZHxcIondaZXIWr-qw',
  CAL_MADOW: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0wyO6YmBjSkQXhnm1wO4P2EiDDtjrsyD1ogM3Y0YsnTqbzcq6iyuNWMXwkCHUVVIhUOmb5uCzdlxI7IwfM6JGYghPmewXWKCYg1XuKR7mGC4V_KQ5EqxoS01SJXZ_AsNM91GnhVoa2s_C1o9lcL0BlqfeZvluPvsZQazamg8THuVWpaPYFbqihQ3Uh0SrU61E0eCiwSZ-qd1iV7KH2622yKt9U1EiAYvygnAHjmJdQmnxfbxyUyQSw7J9GiZETDA8sVU7KJASijg',
  ZEILA: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYSbRapR6yDRRZJiNFewYOLC2JjXHTBpPaxftF4PurUVogpttM8DbiZZImfP7BPYKnSl9d3nvG8jIQZvcWN-ndhdHB5UNprkAypfkGDaOWqmaehKQAkCLid2WSRSqzgPlWBBkb4VUBqPIgDT-D31BJGgub3FPgJfMGUuF3M7hKg0IjrvBs-pYQ25tYu6Or7z228rrrO8PqSfvWP1g45bER_ylG3etkzNIVVQRR3Wx74Vt7EmeUnQC4kulo-2BpLmS_7PmUEtUfrIY',
  WARSHEIKH: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0envcJtcO6scieUxoI1lU_j2mqEERAoFus4fay1soLSUKAzn47aiu9Hh4myjdoyWDLq0mqUCSBul_seFeIuFXqv7m5FYISxKTWpNc8KKP3-yy7YwNr35ZOAcj7oJmsDc0UboWyRvbIlmhyYmkSzo-SAoeQBXid1xWTjRbeBsNcaedqv1myMmk2yHDUqFR157TA7WLeWhQqMyZnEPcPzxbdgEGNdMsh0htbMwY9VF5QWVk3T4kz1wzff88-0SYESONn956ieztoU0',
  HERO_MAIN: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvKeo5w0qnwkUMVlkjPESpj_8e9joZa9F4ZZ4uBripA9U8yyrcSu9C6FkCtfmE5F9YiSS5C0HTwBBlAFEbs8kRW7GHysI-TuYj_jwId7jV0X_jjN_c0mAGE2zMu0_jM_Bm7WNAAp6O96v52VsK42H6GdGfxJCK1j9atAhGlJDEElWdLFmkmEfndLcm5L1ItKZrnKUNQzQHXW_UJT6nNvIKlCj19GGYLiK5bCrVjMreVMK0-MRdsL-DNANT3QwBrwDq3ok5GO3rKMM',
};

export const DESTINATIONS: Destination[] = [
  {
    id: '1',
    name: 'Laas Geel Caves',
    location: 'Hargeisa, Somaliland',
    region: 'Somaliland',
    category: 'History',
    description: "Explore the world's most vivid and oldest rock art, dating back over 5,000 years, perfectly preserved in natural granite caves.",
    history: "Laas Geel, which translates to 'Camel Well' in Somali, is a site of unparalleled Neolithic significance...",
    price: '$45/Day',
    safety: SafetyRating.HIGH,
    imageUrl: IMAGES.LAAS_GEEL,
    coordinates: { lat: 9.600, lng: 44.117 }
  },
  {
    id: '2',
    name: 'Liido Beach',
    location: 'Mogadishu, Banadir',
    region: 'Banadir',
    category: 'Coastal',
    description: 'A vibrant coastal escape known for its turquoise waters, white sands, and local seafood cuisine at sunset.',
    history: "Liido Beach is more than just a coastline; it is the spiritual and social pulse of Mogadishu...",
    price: '$30/Day',
    safety: SafetyRating.MODERATE,
    imageUrl: IMAGES.LIIDO,
    coordinates: { lat: 2.033, lng: 45.333 }
  },
  {
    id: '3',
    name: 'Lag Badana Park',
    location: 'Lower Juba, Jubaland',
    region: 'Jubaland',
    category: 'Nature',
    description: "Somalia's first national park, where tropical forests meet untouched coral reefs in a biodiversity hotspot.",
    history: "Lag Badana-Bushbush National Park is a rare ecological jewel sitting at the intersection...",
    price: '$60/Day',
    safety: SafetyRating.HIGH,
    imageUrl: IMAGES.LAG_BADANA,
    coordinates: { lat: -1.000, lng: 41.500 }
  },
  {
    id: '4',
    name: 'Cal Madow Peaks',
    location: 'Sanaag, Puntland',
    region: 'Puntland',
    category: 'Nature',
    description: 'Misty mountain ranges featuring ancient cedar forests, waterfalls, and rare endemic flora found nowhere else on earth.',
    history: "The Cal Madow mountains are the jagged, misty spine of the Sanaag region...",
    price: '$55/Day',
    safety: SafetyRating.HIGH,
    imageUrl: IMAGES.CAL_MADOW,
    coordinates: { lat: 10.700, lng: 47.300 }
  },
  {
    id: '5',
    name: 'Zeila Ancient Port',
    location: 'Zeila, Somaliland',
    region: 'Somaliland',
    category: 'History',
    description: 'A historic center of trade for centuries, home to the Al-Qiblatayn Mosque and remnants of the Adal Empire.',
    history: "Zeila (Saylac) is perhaps the most historically layered city in the Horn of Africa...",
    price: '$40/Day',
    safety: SafetyRating.HIGH,
    imageUrl: IMAGES.ZEILA,
    coordinates: { lat: 11.350, lng: 43.467 }
  },
  {
    id: '6',
    name: 'Warsheikh Coast',
    location: 'Warsheikh, Middle Shabelle',
    region: 'Banadir',
    category: 'Coastal',
    description: 'A peaceful coastal town offering majestic views of the Indian Ocean and traditional fishing village charm.',
    history: "Warsheikh is a town where time seems to have slowed to the pace of the tides...",
    price: '$35/Day',
    safety: SafetyRating.HIGH,
    imageUrl: IMAGES.WARSHEIKH,
    coordinates: { lat: 2.300, lng: 45.883 }
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp1',
    title: 'Nomadic Desert Trek',
    duration: '5 Days',
    difficulty: 'Advanced',
    description: 'Traverse the ancient caravan routes of the Bari region, living with nomadic families under the starlit sky.',
    price: '$1,200',
    imageUrl: IMAGES.LAAS_GEEL,
    tag: 'Bestseller',
  },
  {
    id: 'exp2',
    title: 'Coastal Dhow Sailing',
    duration: '3 Days',
    difficulty: 'Easy',
    description: 'Navigate the crystal waters of the Benadir coast on a traditional handcrafted dhow. Fresh seafood and hidden coves.',
    price: '$850',
    imageUrl: IMAGES.LIIDO,
  },
  {
    id: 'exp3',
    title: 'The Ruins of Zeila',
    duration: '7 Days',
    difficulty: 'Moderate',
    description: 'A deep dive into the medieval Sultanate era. Explore the silent coral-stone mosques and the legendary Adal kingdom heritage.',
    price: '$1,550',
    imageUrl: IMAGES.ZEILA,
  }
];

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'j1',
    title: 'Whispers of the Cal Madow: Above the Clouds.',
    category: 'Photography Essay',
    date: 'Oct 20, 2023',
    author: 'Ahmed Duale',
    readTime: '12 Min Read',
    excerpt: 'A journey into the misty peaks where the ancient frankincense trees breathe, documenting a side of the Sanaag region rarely seen by the outside world.',
    imageUrl: IMAGES.CAL_MADOW,
  },
  {
    id: 'j2',
    title: 'The Silent Sentinels: Decoding the Neolithic Art of Laas Geel.',
    category: 'History',
    date: 'Oct 12, 2023',
    excerpt: 'Deep in the rocky hills of Hargeisa lie the most vivid prehistoric paintings in Africa. We explore the meaning behind the cattle and the gods painted ten millennia ago.',
    imageUrl: IMAGES.LAAS_GEEL,
  },
  {
    id: 'j3',
    title: 'Zeila: The Lost Port of the Adal Empire.',
    category: 'Culture',
    date: 'Oct 08, 2023',
    excerpt: 'Once a thriving hub of the Indian Ocean trade, Zeila now sits as a quiet witness to history. A walk through the salt-crusted ruins of the Masjid al-Qiblatayn.',
    imageUrl: IMAGES.ZEILA,
  }
];
