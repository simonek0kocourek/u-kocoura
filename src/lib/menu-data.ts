export interface MenuItem {
  name: { en: string; cz: string };
  description: { en: string; cz: string };
  price: string;
  image?: string;
  badge?: { en: string; cz: string };
}

export interface MenuCategory {
  id: string;
  label: { en: string; cz: string };
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: "platters",
    label: { en: "Platters", cz: "Teplé mísy" },
    items: [
      {
        name: { en: "Hot Plate for Two", cz: "Teplá mísa pro dvě osoby" },
        description: {
          en: "2x Smoked chicken drumsticks, 200g red pepper sausage, 100g smoked meat, 300g potato dumplings stuffed with smoked meat, 150g bread dumplings, 4x potato pancakes, boiled potatoes, 200g red cabbage. Garnish: mustard, horse-radish, roasted onion, hot pepper.",
          cz: "2 ks uzené kuřecí stehno, 200 g papriková klobása, 100 g moravské uzené, 300 g bramborový knedlík plněný uzeným masem, 150 g houskový knedlík, 4 ks bramboráčky, vařené brambory, 200 g červené zelí. Příloha: hořčice, křen, smažená cibulka, feferonka.",
        },
        price: "620 Kč",
        image: "/food/platters/hot_plate_for_two.png",
        badge: { en: "Includes 2x FREE Beer!", cz: "V ceně 2x PIVO ZDARMA!" },
      },
      {
        name: { en: "Hot Plate (Single)", cz: "Teplá mísa (pro jednu osobu)" },
        description: {
          en: "1x Smoked chicken drumstick, 100g red pepper sausage, 300g potato dumplings stuffed with smoked meat, 75g bread dumplings, 1x potato pancake, 200g red cabbage. Garnish: mustard, horse-radish, roasted onion.",
          cz: "1 ks uzené kuřecí stehno, 100 g papriková klobása, 300 g bramborový knedlík plněný uzeným masem, 75 g houskový knedlík, 1 ks bramboráček, 200 g červené zelí. Příloha: hořčice, křen, smažená cibulka.",
        },
        price: "290 Kč",
        image: "/food/platters/hot_plate_single.png",
      },
    ],
  },
  {
    id: "mains",
    label: { en: "Main Courses", cz: "Hlavní jídla" },
    items: [
      {
        name: { en: "Smoked Chicken & Stuffed Dumplings", cz: "Uzené stehno a plněné knedlíky" },
        description: {
          en: "225g potato dumplings stuffed with smoked meat, served with a smoked chicken drumstick, stewed red cabbage, and roasted onion.",
          cz: "225 g bramborové knedlíky plněné uzeným masem, uzené kuřecí stehno, dušené zelí a smažená cibulka.",
        },
        price: "190 Kč",
        image: "/food/main_courses/smoked_chicken_stuffed_dumplings.png",
        badge: { en: "House Specialty", cz: "Specialita podniku" },
      },
      {
        name: { en: "Stuffed Potato Dumplings", cz: "Plněné bramborové knedlíky" },
        description: {
          en: "300g potato dumplings stuffed with smoked meat, served with stewed white and red cabbage and roasted onion.",
          cz: "300 g bramborové knedlíky plněné uzeným masem, dušené červené a bílé zelí, smažená cibulka.",
        },
        price: "140–150 Kč",
        image: "/food/main_courses/stuffed_potato_dumplings.png",
      },
      {
        name: { en: "Smoked Chicken with Potato Pancakes", cz: "Uzené kuřecí stehno s bramboráčky" },
        description: {
          en: "1pc smoked chicken drumstick served with 3 potato pancakes and red cabbage.",
          cz: "1 ks uzené kuřecí stehno, 3 ks bramboráčky, červené zelí.",
        },
        price: "170 Kč",
        image: "/food/main_courses/smoked_chicken_potato_pancakes.png",
      },
      {
        name: { en: "Smoked Chicken with Bread Dumplings", cz: "Uzené kuřecí stehno s houskovým knedlíkem" },
        description: {
          en: "1pc smoked chicken drumstick served with bread dumplings, red cabbage, and roasted onion.",
          cz: "1 ks uzené kuřecí stehno, houskový knedlík, červené zelí a smažená cibulka.",
        },
        price: "150 Kč",
        image: "/food/main_courses/smoked_chicken_bread_dumplings.png",
      },
    ],
  },
  {
    id: "cheese",
    label: { en: "Cheese", cz: "Sýry" },
    items: [
      {
        name: { en: "Cheese Plate", cz: "Sýrový talíř" },
        description: {
          en: "100g beer cheese, 100g piquant Hermelín, 100g Romadur, 100g Camembert. Served with butter, onion, mustard, and red cabbage.",
          cz: "100 g pivní sýr, 100 g pikantní hermelín, 100 g Romadur, 100 g Camembert. Podáváno s máslem, cibulí, hořčicí a červeným zelím.",
        },
        price: "290 Kč",
        image: "/food/cheese_menu/cheese_plate.png",
      },
      {
        name: { en: "Beer Cheese Specialty", cz: "Pivní sýr" },
        description: {
          en: "100g beer cheese served with butter, onion, mustard, sardine, and hot pepper.",
          cz: "100 g pivní sýr, máslo, hořčice, cibule, olejovka, feferonka.",
        },
        price: "100 Kč",
        image: "/food/cheese_menu/beer_cheese_specialty.png",
      },
      {
        name: { en: "Piquant Pickled Hermelín", cz: "Pikantní nakládaný hermelín" },
        description: {
          en: "100g pickled cheese with onion.",
          cz: "100 g nakládaný sýr s cibulkou.",
        },
        price: "100 Kč",
        image: "/food/cheese_menu/pickled_hermelin.png",
      },
      {
        name: { en: "Camembert or Romadur", cz: "Camembert nebo Romadur" },
        description: {
          en: "100g portion served with butter, mustard, and onion.",
          cz: "100 g sýra, máslo, hořčice, cibule.",
        },
        price: "90 Kč",
        image: "/food/cheese_menu/camembert_romadur_plate.png",
      },
    ],
  },
  {
    id: "appetizers",
    label: { en: "Appetizers", cz: "Chuťovky" },
    items: [
      {
        name: { en: "Cold Plate", cz: "Obložená mísa" },
        description: {
          en: "100g smoked meat, 100g sausage, 100g Romadur, 100g Camembert, butter, cucumber, mustard, and hot pepper.",
          cz: "100 g uzené maso, 100 g papriková klobása, 100 g Romadur, 100 g Camembert, máslo, okurka, hořčice, feferonka.",
        },
        price: "290 Kč",
        image: "/food/appetizers/cold_appetizer_plate.png",
      },
      {
        name: { en: "Smoked Meat & Romadur", cz: "Uzené maso a Romadur" },
        description: {
          en: "100g smoked meat + 100g Romadur cheese, mustard, cucumber, and horse-radish.",
          cz: "100 g uzené maso + 100 g sýr Romadur, hořčice, okurka, křen.",
        },
        price: "150 Kč",
        image: "/food/appetizers/smoked_meat_romadur.png",
      },
      {
        name: { en: "Smoked Meat Plate", cz: "Uzené maso" },
        description: {
          en: "100g smoked meat served with mustard, cucumber, and horse-radish.",
          cz: "100 g uzené maso, hořčice, okurka, křen.",
        },
        price: "90 Kč",
        image: "/food/appetizers/smoked_meat_plate.png",
      },
      {
        name: { en: "Tlačenka (Headcheese)", cz: "Tlačenka s octem a cibulí" },
        description: {
          en: "100g presswurst with onion and vinegar.",
          cz: "100 g tlačenka, cibule, ocet.",
        },
        price: "70 Kč",
        image: "/food/appetizers/tlacenka.png",
      },
      {
        name: { en: "Red Pepper Sausage", cz: "Papriková klobása" },
        description: {
          en: "1pc (150g) sausage served with mustard, horse-radish, and red cabbage.",
          cz: "1 ks (150 g) klobása s hořčicí, křenem a zelím.",
        },
        price: "90 Kč",
        image: "/food/appetizers/red_pepper_sausage.png",
      },
    ],
  },
  {
    id: "drinks",
    label: { en: "Drinks", cz: "Nápoje" },
    items: [
      {
        name: { en: "Radegast 12°", cz: "Radegast 12°" },
        description: {
          en: "Light lager — 0.5l / 0.3l",
          cz: "Světlý ležák — 0,5 l / 0,3 l",
        },
        price: "45 Kč",
        image: "/food/drinks/radegast_beer.png",
      },
      {
        name: { en: "Pilsner Urquell", cz: "Pilsner Urquell" },
        description: {
          en: "Premium Czech lager — 0.5l: 60 Kč / 0.3l: 45 Kč",
          cz: "Prémiový český ležák — 0,5 l: 60 Kč / 0,3 l: 45 Kč",
        },
        price: "45–60 Kč",
        image: "/food/drinks/pilsner_urquell.png",
      },
      {
        name: { en: "Kozel 10° Dark", cz: "Kozel 10° Tmavý" },
        description: {
          en: "Dark lager — 0.5l: 60 Kč / 0.3l: 45 Kč",
          cz: "Tmavý ležák — 0,5 l: 60 Kč / 0,3 l: 45 Kč",
        },
        price: "45–60 Kč",
      },
      {
        name: { en: "Birell Non-Alcoholic", cz: "Birell Nealkoholické" },
        description: {
          en: "Non-alcoholic beer — 0.5l",
          cz: "Nealkoholické pivo — 0,5 l",
        },
        price: "60 Kč",
      },
      {
        name: { en: "Wine (White/Red)", cz: "Víno (bílé/červené)" },
        description: {
          en: "1dl: 40 Kč / 2dl: 55 Kč",
          cz: "1 dl: 40 Kč / 2 dl: 55 Kč",
        },
        price: "40–55 Kč",
      },
      {
        name: { en: "Spirits", cz: "Lihoviny" },
        description: {
          en: "Becherovka, Slivovice, Absinth, Tullamore Dew, Fernet Stock, Vodka, Tuzemák, Myslivec. 5cl.",
          cz: "Becherovka, Slivovice, Absinth, Tullamore Dew, Fernet Stock, Vodka, Tuzemák, Myslivec. 5 cl.",
        },
        price: "55 Kč",
      },
      {
        name: { en: "Soft Drinks", cz: "Nealkoholické nápoje" },
        description: {
          en: "Juice, Tonic, Cola, Sprite, Fanta, Ice Tea (0.5l), Water",
          cz: "Juice, Tonic, Cola, Sprite, Fanta, Ledový čaj (0,5 l), Voda",
        },
        price: "40–50 Kč",
      },
    ],
  },
];
