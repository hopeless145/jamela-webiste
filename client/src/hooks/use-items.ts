import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

// Define a local schema fallback just in case we need typing before DB is ready
export interface Item {
  id: number;
  category: string;
  title: string;
  description: string | null;
  content: string | null;
  imageUrl: string | null;
  icon: string | null;
  funFact: string | null;
  order: number | null;
}

export function useItems() {
  return useQuery({
    queryKey: [api.items.list.path],
    queryFn: async () => {
      const res = await fetch(api.items.list.path, { credentials: "include" });
      if (!res.ok) {
        // Fallback gracefully if endpoint isn't fully implemented yet
        console.warn("API not ready, returning empty array");
        return [];
      }
      const data = await res.json();
      return api.items.list.responses[200].parse(data);
    },
    // Adding default items in case the DB is completely empty (for the exact replica requirement)
    select: (data) => {
      if (data && data.length > 0) return data;
      
      // Exact mock replica data
      return [
        { id: 1, category: 'food', title: 'Burrito', description: 'a burrito is warm comfort wrapped up in one perfect bite. it’s simple but it always hits. soft tortilla, filling that feels rich and satisfying, and that cozy feeling like you’re eating something that actually makes your day better. and i love that you like burritos because it fits you in a weird way. warm, comforting, and always a win.', icon: '🌯', imageUrl: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=900&h=600&fit=crop', funFact: 'burritos became super popular in the united states through california and northern mexico style food, and now there are a million versions everywhere.', order: 1 },
        { id: 2, category: 'food', title: 'Steak', description: 'steak is simple but powerful. it’s all about flavor and that perfect balance between tenderness and richness. when it’s cooked right it’s juicy and deep and it feels like a real meal that makes you feel full and calm. i love that you like steak because it feels bold and classic, like something that never goes out of style.', icon: '🥩', imageUrl: 'https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=900&h=600&fit=crop', funFact: 'wagyu from japan is famous for its intense marbling and tenderness, and some cuts can cost hundreds because of the quality.', order: 2 },
        { id: 3, category: 'food', title: 'Chicken Burger', description: 'a chicken burger is comfort in sandwich form. crispy outside, soft and juicy inside, and the sauce makes everything ten times better. it’s the kind of food that feels fun and cozy at the same time. and i love that you like chicken burgers because it feels like a chill happy meal, like laughing and talking and just being comfy.', icon: '🍔', imageUrl: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=900&h=600&fit=crop', funFact: 'the chicken sandwich became a huge global thing when fast food places perfected crispy chicken recipes in the 80s and 90s.', order: 3 },
        { id: 4, category: 'snack', title: 'kinder eggs', description: 'kinder eggs are literally childhood happiness wrapped in chocolate. the chocolate is soft and sweet and the surprise inside makes it feel magical. i love that you like them because it feels playful and cute and just you.', icon: '🍫', imageUrl: null, funFact: 'kinder surprise was created in italy in 1974 and became famous because it combines candy and a toy in one.', order: 1 },
        { id: 5, category: 'snack', title: 'chips', description: 'chips are the ultimate comfort snack. salty and crunchy and addictive in the best way. perfect for late night talks, movie time, or just random snacking while you’re chilling.', icon: '🍟', imageUrl: null, funFact: 'potato chips were accidentally invented in 1853 when a chef sliced potatoes super thin and people ended up loving them.', order: 2 },
        { id: 6, category: 'snack', title: 'ice creams', description: 'ice cream feels like happiness in frozen form. sweet, creamy, and comforting. it’s the kind of thing that makes bad days better instantly, and i love that you love it.', icon: '🍦', imageUrl: null, funFact: 'the first ice cream cone got popular at the 1904 world’s fair and people went crazy for it.', order: 3 },
        { id: 7, category: 'game', title: 'Cookie Run Kingdom', description: 'cookie run kingdom is colorful and chaotic in the cutest way possible. it’s strategy and building and collecting characters that actually feel like their own little world. i love that you like it because it matches your vibe. cute but smart and lowkey intense when you get into it.', icon: null, imageUrl: null, funFact: 'cookie run started as a mobile endless runner before evolving into the full kingdom building rpg vibe.', order: 1 },
        { id: 8, category: 'game', title: 'Mo.co', description: 'mo.co feels fast and energetic and satisfying. it’s one of those games that keeps your brain locked in without it feeling stressful. i love that you enjoy it because it shows you like movement and action and that “okay one more game” feeling.', icon: null, imageUrl: null, funFact: 'mo.co is made by supercell, the same company behind clash of clans and brawl stars.', order: 2 },
        { id: 9, category: 'game', title: 'Minecraft', description: 'minecraft is basically endless creativity. you can build anything and make a whole world your own. i love that you like minecraft because it shows your creative side and that you can be chill but also adventurous whenever you want.', icon: null, imageUrl: null, funFact: 'minecraft is the best selling video game of all time with over 300 million copies sold.', order: 3 },
        { id: 10, category: 'game', title: 'Roblox', description: 'roblox is chaotic fun and infinite options. you can play thousands of different games and find something new every time. i love that you like roblox because it fits your playful side and the way you always find fun in random things.', icon: null, imageUrl: null, funFact: 'roblox launched in 2006 and got insanely huge because players can create their own games inside it.', order: 4 },
        { id: 11, category: 'band', title: 'Metallica', content: 'metallica is not just a band. it is power and fire and emotion turned into sound. their songs feel like strength when everything feels heavy and like courage when your chest is full of feelings you can’t explain. loud riffs mixed with real vulnerability. it’s the kind of music that makes you feel alive and understood at the same time.', icon: null, imageUrl: null, funFact: 'the black album is one of the best selling albums ever and it helped bring metal to a massive mainstream audience.', order: 1, description: null },
        { id: 12, category: 'band', title: 'Alice in Chains', content: 'alice in chains feels like late night thoughts turned into music. heavy but in a real way not just loud. their harmonies are haunting and honest and the songs feel like they sit with pain instead of hiding it. it’s music for people who overthink and overfeel and still find beauty in the dark.', icon: null, imageUrl: null, funFact: 'their mtv unplugged show is one of the most emotional and legendary acoustic performances in rock history.', order: 2, description: null },
        { id: 13, category: 'band', title: 'Radiohead', content: 'radiohead feels like atmosphere. like floating while your brain is running a thousand miles an hour. their music understands anxiety and love and the weird feeling of being human. it’s the kind of sound that makes you feel seen in places you never had words for.', icon: null, imageUrl: null, funFact: 'in rainbows was released with a pay what you want option and people could literally choose their own price.', order: 3, description: null },
        { id: 14, category: 'band', title: 'HIM', content: 'him feels like romance wrapped in darkness. love metal. dramatic in the best way. their songs feel like loving someone so much it almost hurts. heavy guitars but soft emotions underneath. it’s the perfect mix of passion and pain and beauty.', icon: null, imageUrl: null, funFact: 'the heartagram symbol became so iconic that fans all over the world tattooed it as a symbol of love and darkness together.', order: 4, description: null },
        { id: 15, category: 'gallery', title: 'Pic 1', description: null, content: null, icon: null, imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=900&h=1200&fit=crop', funFact: null, order: 1 },
        { id: 16, category: 'gallery', title: 'Pic 2', description: null, content: null, icon: null, imageUrl: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=900&h=1200&fit=crop', funFact: null, order: 2 },
        { id: 17, category: 'gallery', title: 'Pic 3', description: null, content: null, icon: null, imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&h=1200&fit=crop', funFact: null, order: 3 },
        { id: 18, category: 'gallery', title: 'Pic 4', description: null, content: null, icon: null, imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&h=900&fit=crop', funFact: null, order: 4 },
        { id: 19, category: 'letter', title: 'A Letter To You', description: null, content: 'my dearest jamela\n\ni don’t know what to say or start with because the second i try to write this my heart starts beating so fast and my mind goes blank even though i have a million things i want to tell you.\n\never since i met you my life has not been the same. you changed my life in the best way possible. you made everything feel softer and safer and you made me believe i am worth loving. and i need you to know this clearly you are more than enough. you always have been. even on the days you doubt yourself you are still enough and still worthy of all the love in the world.\n\ni love the way you talk and the way you laugh and the way you exist. i love the little things you do without realizing how cute they are. and i promise you i will always be here. i will always choose you. i will always remind you how special you are.', icon: null, imageUrl: null, funFact: null, order: 1 },
      ] as Item[];
    }
  });
}
