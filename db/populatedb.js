#! /usr/bin/env node

require("dotenv").config();

const { Client } = require("pg");

const SQL = `
TRUNCATE TABLE
    items,
    conditions,
    promotions,
    wrestlers,
    categories
RESTART IDENTITY CASCADE;

INSERT INTO conditions (name)
VALUES
    ('Brand New'),
    ('Excellent'),
    ('Good'),
    ('Fair'),
    ('Used'),
    ('Refurbished');

INSERT INTO promotions (name)
VALUES
    ('WWE'),
    ('AEW'),
    ('WCW'),
    ('NJPW'),
    ('CMLL'),
    ('JP'),
    ('ROH'),
    ('Other');

INSERT INTO wrestlers (name)
VALUES
    ('Rey Mysterio'),
    ('Mistico'),
    ('Penta'),
    ('Bandido'),
    ('Cactus Jack'),
    ('Stone Cold Steve Austin'),
    ('Big Daddy'),
    ('Undertaker'),
    ('Kane'),
    ('Kemonito'),
    ('Samoa Joe'),
    ('Sting'),
    ('Macho Man Randy Savage'),
    ('CM Punk'),
    ('Roman Reigns'),
    ('AJ Styles'),
    ('Bret Hart'),
    ('Will Ospreay'),
    ('Cody Rhodes'),
    ('Kenny Omega'),
    ('Kazuchika Okada'),
    ('Hiroshi Tanahashi'),
    ('Maxwell Jacob Friedman');

INSERT INTO categories (name, slug)
VALUES
    ('Masks', 'masks'),
    ('Media', 'media'),
    ('Clothes', 'clothes'),
    ('Toys', 'toys'),
    ('Posters', 'posters'),
    ('Trading Cards', 'trading_cards'),
    ('Belts', 'belts'),
    ('Jewellery', 'jewellery'),
    ('Other', 'other');

INSERT INTO items (name, description, category_id, wrestler_id, autographed, promotion_id, condition_id, stock, price)
VALUES
    ('Rey Mysterio Mask', 'Rey Mysterio Mexican flag coloured mask', 1, 1, FALSE, 1, 3, 1, 19.99),
    ('Mistico Mask', 'Mistico white and gold mask', 1, 2, FALSE, 5, 3, 1, 19.99),
    ('Penta Mask', 'Penta black and white mask', 1, 3, FALSE, 1, 1, 1, 49.99),
    ('Bandido Mask', 'Black Bandido mask', 1, 4, FALSE, 7, 2, 1, 19.99),
    ('IWA Kawasaki Dream VHS', 'IWA Kawasaki Dream aka King of the Deathmatch 1995 VHS where Cactus Jack beat Terry Funk in the final', 2, NULL, FALSE, 8, 1, 1, 149.99),
    ('Best of WrestleMania Main Events 2 Disc Set', 'The last decade in WWE was filled with some of the most breath-taking, epic main events in history. Shawn Michaels and The Undertaker battled in the emotional Streak vs. Career match. The Rock and John Cena clashed in a battle of generations that we never thought we would see. Brock Lesnar and Roman Reigns faced off in the main event of WrestleMania 31, but neither man left with the championship! Charlotte Flair and Sasha Banks made history in first ever women''s Hell in a Cell match. And history was made again when women main evented WrestleMania for the first time, as Ronda Rousey, Charlotte Flair, and Becky Lynch battled to take home all the gold. Plus many more epic main events- featuring Triple H, Seth Rollins, AJ Styles, Braun Strowman, Drew McIntyre, and more.', 2, NULL, FALSE, 1, 4, 1, 14.99),
    ('WWE: Austin 3:16 - Best of Stone Cold Steve Austin', 'ARRIVE. RAISE HELL. LEAVE. When the glass shatters, "Stone Cold" Steve Austin strikes. This collection features The Rattlesnake''s definitive matches and moments from his storied career, including battling Bret Hart at WrestleMania XIII, brawling with Booker T in a supermarket and stunningly defying Mr. McMahon. So kick back, open a cold can of Steveweiser and enjoy the greatest Stone Cold matches and moments including: WrestleMania XIII - Stone Cold vs. Bret ‘Hit Man’ Hart, WrestleMania XIV - Stone Cold vs. Shawn Michaels, WrestleMania XV - Stone Cold vs. The Rock', 2, 6, FALSE, 1, 4, 1, 9.99),
    ('AEW All In 2024 Turnbuckle Signed by Maxwell Jacob Friedman', 'AEW All In 2024 Turnbuckle Signed by Maxwell Jacob Friedman', 9, 23, TRUE, 2, 2, 1, 349.99),
    ('Vintage 90s WCW black and purple cap', 'Vintage 90s WCW black and purple cap', 3, NULL, FALSE, 3, 3, 1, 199.99),
    ('nWo T-Shirt', 'WWE/WCW now (black & white) T-Shirt - Big & Tall - Mens - Size Large', 3, NULL, FALSE, 3, 1, 13, 19.99),
    ('Cactus Jack Wanted Dead or Alive T-Shirt', 'WWE Cactus Jack Mick Foley Wanted T-Shirt Mens - Size Large', 3, 5, FALSE, 1, 1, 18, 19.99),
    ('Austin 3:16 T-Shirt', 'WWE Stone Cold Steve Austin 3:16 T-Shirt - Mens - Size X-Large', 3, 6, FALSE, 1, 1, 4, 19.99),
    ('Big Daddy 2022 Chella Toys Figurine', 'Limited Edition 2022 Chella Toys Wrestling Megastars Series 2 Big Daddy - UNBOXED AND LOOSE', 4, 7, FALSE, 6, 5, 1, 14.99),
    ('Vintage 1991 WWF Undertaker Figurine', 'Vintage 1991 WWF Hasbro Undertaker Figure Retro 90s Collectible - UNBOXED', 4, 8, FALSE, 1, 5, 1, 24.99),
    ('Kane WWE Basics Series #145 Figurine', 'Recreate the in-ring action with WWE® Superstar action figures! This 6-inch scale Kane figure is ready for kids and collectors to play out matches seen on Monday Night Raw, Friday Night Smackdown, NXT, and WWE® Network Premium Live Events. With multiple articulation points, authentic ring gear, and detailed TrueFX™ technology, this Kane figure is ready to rock the WWE® Universe.', 4, 9, FALSE, 1, 1, 1, 24.99),
    ('WWF Raw is WAR toy ring', 'Loose Attitude Era Monday Night Raw is War Ring.', 4, NULL, FALSE, 1, 5, 1, 34.99),
    ('Kemonito Plushie', 'Kemonito plushie toy, Mexican Lucha Libre CMLL mascot - Hypoallergenic plush', 4, 10, FALSE, 5, 2, 4, 24.99),
    ('Samoa Joe Figurine', 'Samoa Joe - AEW Unrivaled Collection Series #15', 4, 11, FALSE, 2, 1, 1, 34.99),
    ('Sting Figurine', 'Sting - AEW Luminaries Collection Series', 4, 12, TRUE, 2, 1, 1, 199.99),
    ('Macho Man Randy Savage Figurine', 'Macho Man Randy Savage Wrestle-Something Wrestlers Series 2 Figurine (PINK)', 4, 13, FALSE, 1, 2, 1, 24.99),
    ('CM Punk Figurine', 'Mattel CM Punk Elite Collection Series 115 Action Figure', 4, 14, FALSE, 1, 1, 1, 29.99),
    ('Roman Reigns Figurine', 'Roman Reigns WWE Elite Collection Series #126', 4, 15, FALSE, 1, 1, 1, 14.99),
    ('AJ Styles 8x10 poster', 'AJ Styles Signed Photo Autographed WWE 8x10, The Phenomenal One Wrestling Memorabilia Custom Matted, Sports Fan Cave Gift, Collectible Decor', 5, 16, TRUE, 1, 2, 1, 59.99),
    ('Bret Hart 8x10 poster', 'WWE Print - Bret Hart in Ring Poster', 5, 17, FALSE, 1, 2, 1, 11.99),
    ('Will Ospreay 24x36 Poster Print', 'Will Ospreay 24x36 Poster Print', 5, 18, FALSE, 2, 1, 1, 28.99),
    ('Cody Rhodes 8x10 Poster Print', 'Official Cody Rhodes WWE poster print', 5, 19, FALSE, 1, 1, 1, 11.99),
    ('CM Punk 8x10 Poster Print', 'WWE Print - CM Punk Black and White Graphic Poster Wrestling Wall Art ', 5, 14, FALSE, 1, 1, 1, 11.99),
    ('Kenny Omega Trading Card', '2022 AEW Kenny Omega Dynamite /299 Trading Card Upper Deck Mint #77859', 6, 20, FALSE, 2, 3, 1, 12.99),
    ('Kazuchika Okada Trading Card', 'Kazuchika Okada New Beginning 2012 Trading Card - AUTOGRAPHED', 6, 21, TRUE, 4, 2, 1, 49.99),
    ('Hiroshi Tanahashi Trading Card', 'Hiroshi Tanahashi Signed New Japan Pro Wrestling Trading Card WWE NJPW', 6, 22, TRUE, 4, 2, 1, 49.99),
    ('Roman Reigns Trading Card', 'WWE Roman Reigns Panini Select 2023 #44 Wrestling Trading Card 160/249 Blue', 6, 15, FALSE, 1, 2, 1, 9.99),
    ('Stone Cold Smoking Skull Replica Belt', 'Stone Cold Smoking Skull Championship Replica Title Belt (5mm)', 7, 6, FALSE, 1, 1, 3, 359.99),
    ('Big Gold World Heavyweight Championship Replica Belt', 'WWE Big Gold World Heavyweight Championship Replica Title Belt', 7, NULL, FALSE, 1, 1, 2, 499.99),
    ('AEW World Championship Replica Belt', 'This Official Replica version was created from the same art as the actual AEW World Championship. Simulated Leather straps made from polyurethane. Features 868 simulated jewels. Total weight is approximately 9 pounds. Approximately 50" x 12.5". Fits up to a 45 inch waist Comes in a black cloth bag with the All Elite Wrestling Logo on it.', 7, NULL, FALSE, 2, 1, 1, 799.99),
    ('NJPW IWGP World Heavyweight Championship Replica Belt', 'NJPW IWGP World Heavyweight Championship Replica Belt', 7, NULL, FALSE, 4, 1, 1, 199.99),
    ('AEW Dynamite Diamond Ring Replica', 'Simply dynamite! Ring size: 11 (MJF''s ring size for MAXimum authenticity) Designed by the Diamond Sheik of Luxe Jewelers', 8, NULL, FALSE, 2, 1, 1, 149.99);
`;

async function main() {
  console.log("Seeding...");
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("Done");
}

main();
