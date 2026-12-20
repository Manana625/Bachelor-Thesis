import "dotenv/config";
import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";

import * as schema from "../db/schema";

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql, { schema });

const main = async () => {
  try {
    console.log("Seeding database");

    await db.delete(schema.courses);
    await db.delete(schema.userProgress);
    await db.delete(schema.units);
    await db.delete(schema.lessons);
    await db.delete(schema.challenges);
    await db.delete(schema.challengeOptions);
    await db.delete(schema.challengeProgress);
    await db.delete(schema.userSubscription);
    await db.delete(schema.userBadges);
    await db.delete(schema.badges);

    await db.insert(schema.courses).values([
      {
        id: 1,
        title: "Mkhedruli",
        imageSrc: "/Mkhedruli.svg",
      },
      {
        id: 2,
        title: "Nuskhuri",
        imageSrc: "/Nuskhuri.svg",
      },
      {
        id: 3,
        title: "Asomtavruli",
        imageSrc: "/Asomtavruli.svg",
      },
    ]);

    await db.insert(schema.units).values([
      {
        id: 1,
        courseId: 1, // Mkhedruli
        title: "Unit 1",
        description: "Learn the vowels: ა, ე, ი, ო, უ",
        order: 1,
      }
    ]);

    await db.insert(schema.lessons).values([ // these are the quizzes (squares)
      {
        id: 1,
        unitId: 1, // Unit 1 
        order: 1,
        title: "L1",
      },
      {
        id: 2,
        unitId: 1, // Unit 1 
        order: 2,
        title: "L2",
      },
      {
        id: 3,
        unitId: 1, // Unit 1 
        order: 3,
        title: "L3",
      },
      {
        id: 4,
        unitId: 1, // Unit 1 
        order: 4,
        title: "L4",
      },
      {
        id: 5,
        unitId: 1, // Unit 1 
        order: 5,
        title: "L5",
      },
    ]);

    await db.insert(schema.challenges).values([
      {
        id: 1,
        lessonId: 1, // Nouns
        type: "SELECT",
        order: 1,
        question: 'Which one of these is the "the man"?',
      },
      {
        id: 2,
        lessonId: 1, // Nouns
        type: "ASSIST",
        order: 2,
        question: '"the man"',
      },
      {
        id: 3,
        lessonId: 1, // Nouns
        type: "SELECT",
        order: 3,
        question: 'Which one of these is the "the robot"?',
      },
    ]);

    await db.insert(schema.challengeOptions).values([
      {
        challengeId: 1, // Which one of these is "the man"?
        imageSrc: "/man.svg",
        correct: true,
        text: "el hombre",
        audioSrc: "/es_man.mp3",
      },
      {
        challengeId: 1,
        imageSrc: "/woman.svg",
        correct: false,
        text: "la mujer",
        audioSrc: "/es_woman.mp3",
      },
      {
        challengeId: 1,
        imageSrc: "/robot.svg",
        correct: false,
        text: "el robot",
        audioSrc: "/es_robot.mp3",
      },
    ]);

    await db.insert(schema.challengeOptions).values([
      {
        challengeId: 2, // "the man"?
        correct: true,
        text: "el hombre",
        audioSrc: "/es_man.mp3",
      },
      {
        challengeId: 2,
        correct: false,
        text: "la mujer",
        audioSrc: "/es_woman.mp3",
      },
      {
        challengeId: 2,
        correct: false,
        text: "el robot",
        audioSrc: "/es_robot.mp3",
      },
    ]);

    await db.insert(schema.challengeOptions).values([
      {
        challengeId: 3, // Which one of these is the "the robot"?
        imageSrc: "/man.svg",
        correct: false,
        text: "el hombre",
        audioSrc: "/es_man.mp3",
      },
      {
        challengeId: 3,
        imageSrc: "/woman.svg",
        correct: false,
        text: "la mujer",
        audioSrc: "/es_woman.mp3",
      },
      {
        challengeId: 3,
        imageSrc: "/robot.svg",
        correct: true,
        text: "el robot",
        audioSrc: "/es_robot.mp3",
      },
    ]);

    await db.insert(schema.challenges).values([
      {
        id: 4,
        lessonId: 2, // Verbs
        type: "SELECT",
        order: 1,
        question: 'Which one of these is the "the man"?',
      },
      {
        id: 5,
        lessonId: 2, // Verbs
        type: "ASSIST",
        order: 2,
        question: '"the man"',
      },
      {
        id: 6,
        lessonId: 2, // Verbs
        type: "SELECT",
        order: 3,
        question: 'Which one of these is the "the robot"?',
      },
    ]);

    await db.insert(schema.badges).values([
      {
        id: 1,
        title: "Khinkali",
        obtainType: "xp",
        value: 50,
        imageSrc: "/badges/khinkali.png",
        unlockCondition: "Earn 50 XP",
        description: "Khinkali is a dumpling in Georgian cuisine. The fillings of khinkali vary with the area. The original recipe, the so-called khevsuruli, consisted of only minced meat (lamb, beef or pork mixed), onions, chili pepper, salt, and cumin. However, the modern recipe used mostly especially in Georgian urban areas, the so-called kalakuri, uses herbs like parsley and coriander. Mushrooms, potatoes, or cheese may be used in place of meat as well.",
      },
      {
        id: 2,
        title: "Borjgali",
        obtainType: "xp",
        value: 200,
        imageSrc: "/badges/borjgala.png",
        unlockCondition: "Earn 200 XP",
        description: "Borjgali (also Borjgala or Borjgalo) is a Georgian symbol of the Sun and eternity. This pre-Christian symbol was widely used in both western and eastern Georgia as part of a Darbazi in the Kura–Araxes culture as a holy symbol. During the medieval period, this symbol was incorporated as a part of Christian symbolism. Nowadays, the symbol is used in Georgian IDs and passports, as well as on currency and by the Georgian Rugby Union. Georgian rugby team players are called \"Borjgalosnebi\", which means \"Men bearing Borjgali\".",
      },
      {
        id: 3,
        title: "Churchkhela",
        obtainType: "xp",
        value: 500,
        imageSrc: "/badges/churchkhela.png",
        unlockCondition: "Earn 500 XP",
        description: "Churchkhela is a traditional Georgian candle-shaped candy. The main ingredients of churchkhela are grape must, nuts, and flour. Almonds, walnuts, hazelnuts, and sometimes chocolate and raisins are threaded onto a string, dipped in thickened grape must, mulberry juice, or fruit juices and dried in the shape of a sausage. Commonly referred to as \"Georgian snickers,\" churchkhela are the country's favourite sweet!",
      },
      {
        id: 4,
        title: "Panduri",
        obtainType: "xp",
        value: 1000,
        imageSrc: "/badges/fanduri.png",
        unlockCondition: "Earn 1000 XP",
        description: "The panduri is a traditional Georgian three-string plucked instrument common in all regions of Eastern Georgia: such as Pshav-Khevsureti, Tusheti, Kakheti and Kartli. The panduri is generally used to accompany solo heroic, comic and love songs, as well as dance. Sometimes the panduri is also mistakenly called a \"chonguri\", which is a different instrument coming from western Georgia; it is fretless, and it has a fourth, half-length drone string.",
      },
      {
        id: 5,
        title: "Churches and Monasteries",
        obtainType: "xp",
        value: 5000,
        imageSrc: "/badges/eklesia.png",
        unlockCondition: "Earn 5000 XP",
        description: "According to the 'Territoriality of the Georgian Orthodox Church' project, there are at least 3,407 churches and monasteries in Georgia built from the 5th century to 2021, both operating and functionless churches or sites of cultural heritage. Although, this data does not cover the occupied territories of Abkhazia and South Ossetia. Georgia's churches and monasteries convey the nation's historical, religious, and cultural richness. They are not just religious sites but also crucial cultural landmarks, with many holding UNESCO World Heritage status. The Georgian Orthodox Church, one of the oldest in the world, deeply influences the nation's identity.",
      },
      {
        id: 6,
        title: "Adjarian khachapuri",
        obtainType: "streak",
        value: 7,
        imageSrc: "/badges/khachapuri.png",
        unlockCondition: "Reach a 7-day streak",
        description: "Khachapuri is a traditional Georgian dish of cheese-filled bread. Adjarian (Acharuli/Adjaruli) Khachapuri, named for Adjara, a region of Georgia on the Black Sea, is a boat-shaped khachapuri, with cheese, butter, and an egg yolk in the middle.",
      },
      {
        id: 7,
        title: "Kantsi",
        obtainType: "streak",
        value: 14,
        imageSrc: "/badges/yanwi.png",
        unlockCondition: "Reach a 14-day streak",
        description: "A drinking horn is the horn of a bovid used as a cup. Drinking horns are known from Classical Antiquity, especially the Balkans. They remained in use for ceremonial purposes throughout the Middle Ages and the Early Modern period in some parts of Europe, notably in Germanic Europe, and in the Caucasus. Drinking horns remain an important accessory in the culture of ritual toasting in Georgia in particular , where they are known by the local name of kantsi.",
      },
      {
        id: 8,
        title: "Georgian Dance",
        obtainType: "streak",
        value: 30,
        imageSrc: "/badges/chokha.png",
        unlockCondition: "Reach a 30-day streak",
        description: "Georgian folklore dance is not merely a form of entertainment. it is a vivid narrative of the country's past. Each region of Georgia has its unique style, costumes, and choreography, resulting in a diverse yet unified tradition. These dances have been passed down through generations, with each step and gesture preserving stories of ancient battles, romances, and everyday life. The costumes worn by Georgian dancers are as striking as the dances themselves. Male dancers typically wear chokha, a traditional wool coat adorned with bullet cartridges, symbolizing the warrior spirit. Female dancers don flowing dresses and veils, accentuating their elegance and grace.",
      },
    ]);

    console.log("Seeding finished");
  } catch (error) {
    console.error(error);
    throw new Error("Failed to seed the database");
  }
};

main();

