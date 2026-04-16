import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const products = [
  {
    title: "Biji Kopi Arabika Gayo Premium 1kg",
    slug: "arabika-gayo-premium-1kg",
    imageUrl:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
    shortDescription: "Single origin Aceh Gayo roast medium untuk cafe dan rumahan.",
    fullDescription:
      "Biji kopi arabika Gayo premium dengan profil rasa cokelat, citrus ringan, dan body seimbang. Cocok untuk espresso maupun manual brew.",
    benefits: "Fresh roast maksimal H+2\nCocok untuk espresso dan manual brew\nKemasan valve bag food grade",
    price: 245000,
    isFeatured: true
  },
  {
    title: "House Blend Signature 1kg",
    slug: "house-blend-signature-1kg",
    imageUrl:
      "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&w=1200&q=80",
    shortDescription: "Blend andalan untuk menu susu dengan crema tebal.",
    fullDescription:
      "House blend signature racikan arabika dan robusta pilihan yang menghasilkan rasa nutty, cokelat pekat, dan aftertaste manis.",
    benefits: "Stabil untuk menu latte dan cappuccino\nRasa konsisten antar batch\nHarga ekonomis untuk bisnis F&B",
    price: 198000,
    isFeatured: true
  },
  {
    title: "Manual Brew Starter Kit",
    slug: "manual-brew-starter-kit",
    imageUrl:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1200&q=80",
    shortDescription: "Paket lengkap V60 set untuk pemula.",
    fullDescription:
      "Satu paket berisi dripper, server, filter, timbangan digital, dan panduan brewing. Solusi praktis memulai kopi manual brew di rumah.",
    benefits: "Alat lengkap dalam satu paket\nPanduan resep brewing bahasa Indonesia\nGaransi produk 30 hari",
    price: 499000,
    isFeatured: true
  },
  {
    title: "Kelas Barista Dasar Online (3 Sesi)",
    slug: "kelas-barista-dasar-online",
    imageUrl:
      "https://images.unsplash.com/photo-1459755486867-b55449bb39ff?auto=format&fit=crop&w=1200&q=80",
    shortDescription: "Program pelatihan barista untuk pemula hingga siap kerja.",
    fullDescription:
      "Kelas live interaktif membahas teori kopi, ekstraksi espresso, steaming susu, dan workflow kedai. Termasuk evaluasi praktik dan e-certificate.",
    benefits: "Live class via Zoom\nMateri rekaman dapat diakses 30 hari\nSertifikat penyelesaian",
    price: 650000,
    isFeatured: false
  },
  {
    title: "Mesin Espresso Home Pro 15 Bar",
    slug: "mesin-espresso-home-pro-15-bar",
    imageUrl:
      "https://images.unsplash.com/photo-1521302200778-33500795e128?auto=format&fit=crop&w=1200&q=80",
    shortDescription: "Mesin espresso rumahan dengan tekanan 15 bar.",
    fullDescription:
      "Mesin espresso compact dengan steam wand, portafilter 58mm, dan pemanas cepat. Cocok untuk pengguna rumah yang ingin kualitas cafe.",
    benefits: "Tekanan stabil 15 bar\nSteam wand untuk latte art\nGaransi resmi 1 tahun",
    price: 2899000,
    isFeatured: false
  },
  {
    title: "Subscription Kopi Bulanan (4 x 200g)",
    slug: "subscription-kopi-bulanan",
    imageUrl:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1200&q=80",
    shortDescription: "Langganan kopi fresh roast kirim 4 kali per bulan.",
    fullDescription:
      "Setiap minggu Anda menerima 200g kopi fresh roast dengan origin berbeda. Cocok untuk pecinta kopi yang ingin eksplor rasa secara rutin.",
    benefits: "4 pengiriman dalam 1 bulan\nOrigin berganti setiap minggu\nPrioritas akses varian seasonal",
    price: 375000,
    isFeatured: false
  }
];

const run = async (): Promise<void> => {
  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product
    });
  }

  console.log(`Seed complete: ${products.length} products upserted.`);
};

run()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
