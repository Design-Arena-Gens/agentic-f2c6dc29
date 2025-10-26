import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('password123', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'la-dolce@kathmandu.com' },
    update: {},
    create: {
      email: 'la-dolce@kathmandu.com',
      name: 'Chef Alessandra',
      hashedPassword: password,
      phone: '+977-9801234567'
    }
  });

  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: 'pizzas' },
      update: {},
      create: {
        name: 'Pizzas',
        slug: 'pizzas'
      }
    }),
    prisma.category.upsert({
      where: { slug: 'pastas' },
      update: {},
      create: {
        name: 'Pastas',
        slug: 'pastas'
      }
    }),
    prisma.category.upsert({
      where: { slug: 'appetizers' },
      update: {},
      create: {
        name: 'Appetizers',
        slug: 'appetizers'
      }
    }),
    prisma.category.upsert({
      where: { slug: 'desserts' },
      update: {},
      create: {
        name: 'Desserts',
        slug: 'desserts'
      }
    }),
    prisma.category.upsert({
      where: { slug: 'drinks' },
      update: {},
      create: {
        name: 'Drinks',
        slug: 'drinks'
      }
    })
  ]);

  const [pizzaCat, pastaCat, appetizerCat, dessertCat, drinksCat] = categories;

  await prisma.menuItem.deleteMany();

  await prisma.menuItem.createMany({
    data: [
      {
        name: 'Himalayan Truffle Pizza',
        slug: 'himalayan-truffle-pizza',
        description: 'Porcini mushrooms, buffalo mozzarella, black truffle shavings, and yak cheese indulged on a charcoal crust.',
        price: 28.5,
        imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80',
        categoryId: pizzaCat.id,
        isFeatured: true
      },
      {
        name: 'Kathmandu Sunrise Margherita',
        slug: 'kathmandu-sunrise-margherita',
        description: 'San Marzano tomatoes, fresh basil, smoked Himalayan salt, and gold-dusted mozzarella.',
        price: 22.0,
        imageUrl: 'https://images.unsplash.com/photo-1548365328-9f547ff89d76?auto=format&fit=crop&w=1200&q=80',
        categoryId: pizzaCat.id,
        isFeatured: true
      },
      {
        name: 'Saffron Lobster Ravioli',
        slug: 'saffron-lobster-ravioli',
        description: 'Hand-folded ravioli with lobster, saffron infused cream, and timur pepper.',
        price: 34.0,
        imageUrl: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=1200&q=80',
        categoryId: pastaCat.id,
        isFeatured: true
      },
      {
        name: 'Mustang Smoked Burrata',
        slug: 'mustang-smoked-burrata',
        description: 'Rich burrata, roasted peppers, pickled lapsi, and basil oil.',
        price: 18.0,
        imageUrl: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=1200&q=80',
        categoryId: appetizerCat.id
      },
      {
        name: 'Gorkha Gold Tiramisu',
        slug: 'gorkha-gold-tiramisu',
        description: 'Espresso-soaked ladyfingers layered with mascarpone and khuwa crumble.',
        price: 16.5,
        imageUrl: 'https://images.unsplash.com/photo-1603297632629-3091fe3ba8fa?auto=format&fit=crop&w=1200&q=80',
        categoryId: dessertCat.id
      },
      {
        name: 'Spiced Chianti Negroni',
        slug: 'spiced-chianti-negroni',
        description: 'Chianti reduction, Campari, juniper gin, and orange zest with Nepalese cloves.',
        price: 14.0,
        imageUrl: 'https://images.unsplash.com/photo-1580915411954-282cb1c76cbd?auto=format&fit=crop&w=1200&q=80',
        categoryId: drinksCat.id
      }
    ]
  });

  await prisma.post.deleteMany();

  await prisma.post.createMany({
    data: [
      {
        title: 'Artisanal Pizza Meets Himalayan Heritage',
        slug: 'artisanal-pizza-meets-himalayan-heritage',
        excerpt: 'How our chefs marry traditional Italian techniques with Nepal\'s vibrant ingredients.',
        content: '# Artisanal Pizza Meets Himalayan Heritage\n\nExperience the alpine freshness of Nepal in every bite of our handcrafted pizzas. We source yak cheese and organic tomatoes from local farmers to create an unforgettable fusion.',
        coverImage: 'https://images.unsplash.com/photo-1506354666786-959d6d497f1a?auto=format&fit=crop&w=1400&q=80',
        authorId: admin.id
      },
      {
        title: 'The Story Behind Our Cellar',
        slug: 'the-story-behind-our-cellar',
        excerpt: 'A curated wine journey from Tuscany to the foothills of the Himalayas.',
        content: '# The Story Behind Our Cellar\n\nOur sommelier handpicks vintages that complement the earthy notes of Nepali spices, ensuring a harmonious pairing for every course.',
        coverImage: 'https://images.unsplash.com/photo-1510626176961-4b37d0d04b30?auto=format&fit=crop&w=1400&q=80',
        authorId: admin.id
      }
    ]
  });

  console.log('Database seeded with luxury menu, user, and posts.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
