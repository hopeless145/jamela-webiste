import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Seed database
  await seedDatabase();

  app.get(api.items.list.path, async (req, res) => {
    const allItems = await storage.getItems();
    res.json(allItems);
  });

  app.get(api.items.getByCategory.path, async (req, res) => {
    const categoryItems = await storage.getItemsByCategory(req.params.category);
    res.json(categoryItems);
  });

  return httpServer;
}

async function seedDatabase() {
  const allItems = await storage.getItems();
  
  const seedItems = [
    // Foods
    { category: 'food', title: 'Burrito', icon: '🌯', description: 'a burrito is warm comfort wrapped up in one perfect bite. it’s simple but it always hits. soft tortilla, filling that feels rich and satisfying, and that cozy feeling like you’re eating something that actually makes your day better. and i love that you like burritos because it fits you in a weird way. warm, comforting, and always a win.', funFact: 'fun fact: burritos became super popular in the united states through california and northern mexico style food, and now there are a million versions everywhere.', imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80', order: 1 },
    { category: 'food', title: 'Steak', icon: '🥩', description: 'steak is simple but powerful. it’s all about flavor and that perfect balance between tenderness and richness. when it’s cooked right it’s juicy and deep and it feels like a real meal that makes you feel full and calm. i love that you like steak because it feels bold and classic, like something that never goes out of style.', funFact: 'fun fact: wagyu from japan is famous for its intense marbling and tenderness, and some cuts can cost hundreds because of the quality.', imageUrl: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80', order: 2 },
    { category: 'food', title: 'Chicken Burger', icon: '🍔', description: 'a chicken burger is comfort in sandwich form. crispy outside, soft and juicy inside, and the sauce makes everything ten times better. it’s the kind of food that feels fun and cozy at the same time. and i love that you like chicken burgers because it feels like a chill happy meal, like laughing and talking and just being comfy.', funFact: 'fun fact: the chicken sandwich became a huge global thing when fast food places perfected crispy chicken recipes in the 80s and 90s.', imageUrl: 'https://images.unsplash.com/photo-1615486171448-4fb20bc5bd43?auto=format&fit=crop&w=800&q=80', order: 3 },
    
    // Snacks
    { category: 'snack', title: 'kinder eggs', icon: '🍫', description: 'kinder eggs are literally childhood happiness wrapped in chocolate. the chocolate is soft and sweet and the surprise inside makes it feel magical. i love that you like them because it feels playful and cute and just you.', funFact: 'fun fact: kinder surprise was created in italy in 1974 and became famous because it combines candy and a toy in one.', order: 1 },
    { category: 'snack', title: 'chips', icon: '🍟', description: 'chips are the ultimate comfort snack. salty and crunchy and addictive in the best way. perfect for late night talks, movie time, or just random snacking while you’re chilling.', funFact: 'fun fact: potato chips were accidentally invented in 1853 when a chef sliced potatoes super thin and people ended up loving them.', order: 2 },
    { category: 'snack', title: 'ice creams', icon: '🍦', description: 'ice cream feels like happiness in frozen form. sweet, creamy, and comforting. it’s the kind of thing that makes bad days better instantly, and i love that you love it.', funFact: 'fun fact: the first ice cream cone got popular at the 1904 world’s fair and people went crazy for it.', order: 3 },
    
    // Games
    { category: 'game', title: 'Cookie Run Kingdom', description: 'cookie run kingdom is colorful and chaotic in the cutest way possible. it’s strategy and building and collecting characters that actually feel like their own little world. i love that you like it because it matches your vibe. cute but smart and lowkey intense when you get into it.', imageUrl: '/images/cookie-run.png', funFact: 'fun fact: cookie run started as a mobile endless runner before evolving into the full kingdom building rpg vibe.', order: 1 },
    { category: 'game', title: 'Mo.co', description: 'mo.co feels fast and energetic and satisfying. it’s one of those games that keeps your brain locked in without it feeling stressful. i love that you enjoy it because it shows you like movement and action and that “okay one more game” feeling.', imageUrl: '/images/moco.png', funFact: 'fun fact: mo.co is made by supercell, the same company behind clash of clans and brawl stars.', order: 2 },
    { category: 'game', title: 'Minecraft', description: 'minecraft is basically endless creativity. you can build anything and make a whole world your own. i love that you like minecraft because it shows your creative side and that you can be chill but also adventurous whenever you want.', imageUrl: '/images/minecraft.png', funFact: 'fun fact: minecraft is the best selling video game of all time with over 300 million copies sold.', order: 3 },
    { category: 'game', title: 'Roblox', description: 'roblox is chaotic fun and infinite options. you can play thousands of different games and find something new every time. i love that you like roblox because it fits your playful side and the way you always find fun in random things.', imageUrl: '/images/roblox.png', funFact: 'fun fact: roblox launched in 2006 and got insanely huge because players can create their own games inside it.', order: 4 },

    // Bands
    { category: 'band', title: 'Metallica', description: 'metallica is not just a band. it is power and fire and emotion turned into sound. their songs feel like strength when everything feels heavy and like courage when your chest is full of feelings you can’t explain. loud riffs mixed with real vulnerability. it’s the kind of music that makes you feel alive and understood at the same time.', funFact: 'fun fact: the black album is one of the best selling albums ever and it helped bring metal to a massive mainstream audience.', order: 1 },
    { category: 'band', title: 'Alice in Chains', description: 'alice in chains feels like late night thoughts turned into music. heavy but in a real way not just loud. their harmonies are haunting and honest and the songs feel like they sit with pain instead of hiding it. it’s music for people who overthink and overfeel and still find beauty in the dark.', funFact: 'fun fact: their mtv unplugged show is one of the most emotional and legendary acoustic performances in rock history.', order: 2 },
    { category: 'band', title: 'Radiohead', description: 'radiohead feels like atmosphere. like floating while your brain is running a thousand miles an hour. their music understands anxiety and love and the weird feeling of being human. it’s the kind of sound that makes you feel seen in places you never had words for.', funFact: 'fun fact: in rainbows was released with a pay what you want option and people could literally choose their own price.', order: 3 },
    { category: 'band', title: 'HIM', description: 'him feels like romance wrapped in darkness. love metal. dramatic in the best way. their songs feel like loving someone so much it almost hurts. heavy guitars but soft emotions underneath. it’s the perfect mix of passion and pain and beauty.', funFact: 'fun fact: the heartagram symbol became so iconic that fans all over the world tattooed it as a symbol of love and darkness together.', order: 4 },

    // Letter
    { category: 'letter', title: 'A Letter To You', content: 'my dearest jamela\n\ni don’t know what to say or start with because the second i try to write this my heart starts beating so fast and my mind goes blank even though i have a million things i want to tell you.\n\never since i met you my life has not been the same. you changed my life in the best way possible. you made everything feel softer and safer and you made me believe i am worth loving. and i need you to know this clearly you are more than enough. you always have been. even on the days you doubt yourself you are still enough and still worthy of all the love in the world.\n\ni love the way you talk and the way you laugh and the way you exist. i love the little things you do without realizing how cute they are. and i promise you i will always be here. i will always choose you. i will always remind you how special you are.', order: 1 },

    // Gallery (just placeholder URLs)
    { category: 'gallery', title: 'Pic 1', imageUrl: '/images/pic1.jpg', order: 1 },
    { category: 'gallery', title: 'Pic 2', imageUrl: '/images/pic2.jpg', order: 2 },
    { category: 'gallery', title: 'Pic 3', imageUrl: '/images/pic3.jpg', order: 3 },
    { category: 'gallery', title: 'Pic 4', imageUrl: '/images/pic4.jpg', order: 4 }
  ];

  for (const item of seedItems) {
    const exists = allItems.find(i => i.category === item.category && i.title === item.title);
    if (!exists) {
      await storage.createItem(item);
    }
  }
}
