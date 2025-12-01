export type Flashcard = {
    jp: string;
    romaji?: string;
    fr: string;
};

export type Deck = {
    id: string;
    name: string;
    cards: Flashcard[];
};

export const decks: Deck[] = [
    {
        id: "basic",
        name: "Bases (15 mots)",
        cards: [
            { jp: "猫", romaji: "neko", fr: "Chat" },
            { jp: "犬", romaji: "inu", fr: "Chien" },
            { jp: "食べる", romaji: "taberu", fr: "Manger" },
            { jp: "飲む", romaji: "nomu", fr: "Boire" },
            { jp: "本", romaji: "hon", fr: "Livre" },
            { jp: "水", romaji: "mizu", fr: "Eau" },
            { jp: "山", romaji: "yama", fr: "Montagne" },
            { jp: "川", romaji: "kawa", fr: "Rivière" },
            { jp: "今日", romaji: "kyou", fr: "Aujourd'hui" },
            { jp: "明日", romaji: "ashita", fr: "Demain" },
            { jp: "私", romaji: "watashi", fr: "Moi / Je" },
            { jp: "友達", romaji: "tomodachi", fr: "Ami" },
            { jp: "学校", romaji: "gakkou", fr: "École" },
            { jp: "美味しい", romaji: "oishii", fr: "Délicieux" },
            { jp: "ありがとう", romaji: "arigatou", fr: "Merci" }
        ]
    },
    {
        id: "food",
        name: "Nourriture",
        cards: [
            { jp: "ご飯", romaji: "gohan", fr: "Riz / Repas" },
            { jp: "パン", romaji: "pan", fr: "Pain" },
            { jp: "魚", romaji: "sakana", fr: "Poisson" },
            { jp: "肉", romaji: "niku", fr: "Viande" },
            { jp: "野菜", romaji: "yasai", fr: "Légumes" },
            { jp: "果物", romaji: "kudamono", fr: "Fruits" },
            { jp: "お茶", romaji: "ocha", fr: "Thé" },
            { jp: "コーヒー", romaji: "koohii", fr: "Café" },
            { jp: "ビール", romaji: "biiru", fr: "Bière" },
            { jp: "レストラン", romaji: "resutoran", fr: "Restaurant" }
        ]
    },
    {
        id: "travel",
        name: "Voyage",
        cards: [
            { jp: "電車", romaji: "densha", fr: "Train" },
            { jp: "駅", romaji: "eki", fr: "Gare" },
            { jp: "切符", romaji: "kippu", fr: "Billet" },
            { jp: "ホテル", romaji: "hoteru", fr: "Hôtel" },
            { jp: "空港", romaji: "kuukou", fr: "Aéroport" },
            { jp: "パスポート", romaji: "pasupooto", fr: "Passeport" },
            { jp: "地図", romaji: "chizu", fr: "Carte (plan)" },
            { jp: "観光", romaji: "kankou", fr: "Tourisme" },
            { jp: "お土産", romaji: "omiyage", fr: "Souvenir" },
            { jp: "写真", romaji: "shashin", fr: "Photo" }
        ]
    },
    {
        id: "verbs",
        name: "Verbes",
        cards: [
            { jp: "行く", romaji: "iku", fr: "Aller" },
            { jp: "来る", romaji: "kuru", fr: "Venir" },
            { jp: "見る", romaji: "miru", fr: "Voir" },
            { jp: "書く", romaji: "kaku", fr: "Écrire" },
            { jp: "読む", romaji: "yomu", fr: "Lire" },
            { jp: "話す", romaji: "hanasu", fr: "Parler" },
            { jp: "聞く", romaji: "kiku", fr: "Écouter / Demander" },
            { jp: "寝る", romaji: "neru", fr: "Dormir" },
            { jp: "起きる", romaji: "okiru", fr: "Se lever" },
            { jp: "する", romaji: "suru", fr: "Faire" }
        ]
    },
    {
        id: "adjectives",
        name: "Adjectifs",
        cards: [
            { jp: "大きい", romaji: "ookii", fr: "Grand" },
            { jp: "小さい", romaji: "chiisai", fr: "Petit" },
            { jp: "暑い", romaji: "atsui", fr: "Chaud (climat)" },
            { jp: "寒い", romaji: "samui", fr: "Froid (climat)" },
            { jp: "高い", romaji: "takai", fr: "Cher / Haut" },
            { jp: "安い", romaji: "yasui", fr: "Pas cher" },
            { jp: "新しい", romaji: "atarashii", fr: "Nouveau" },
            { jp: "古い", romaji: "furui", fr: "Vieux" },
            { jp: "いい", romaji: "ii", fr: "Bien / Bon" },
            { jp: "悪い", romaji: "warui", fr: "Mauvais" }
        ]
    },
    {
        id: "family",
        name: "Famille",
        cards: [
            { jp: "家族", romaji: "kazoku", fr: "Famille" },
            { jp: "父", romaji: "chichi", fr: "Père (le mien)" },
            { jp: "母", romaji: "haha", fr: "Mère (la mienne)" },
            { jp: "兄", romaji: "ani", fr: "Grand frère" },
            { jp: "姉", romaji: "ane", fr: "Grande soeur" },
            { jp: "弟", romaji: "otouto", fr: "Petit frère" },
            { jp: "妹", romaji: "imouto", fr: "Petite soeur" },
            { jp: "祖父", romaji: "sofu", fr: "Grand-père" },
            { jp: "祖母", romaji: "sobo", fr: "Grand-mère" },
            { jp: "子供", romaji: "kodomo", fr: "Enfant" }
        ]
    }
];

// Simple vocabulary (first deck) – named export
export const vocabulary: Flashcard[] = decks[0].cards;