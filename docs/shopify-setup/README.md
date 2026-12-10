# Dutch Craft — Shopify setup

Everything needed to set up the Dutch Craft catalog in Shopify. The website reads products, prices, sizes, availability, collections and product photos from Shopify, and takes specs and diagrams from its own code.

> **Import completed.** The product photos now live in Shopify and have been removed from the website, so the photo URLs below and in products.csv no longer work. Do not re-run the import.

## Rules that matter

1. **Wellington Copper is already in Shopify.** Do not recreate or overwrite it. It is the only product customers can buy.
2. **Every other product must NOT be purchasable.** For each variant: *Track quantity* ON, *Quantity* 0, *Continue selling when out of stock* OFF. Shopify then marks them unavailable and refuses them at checkout. (The website also blocks them in code, but this is a second lock.)
3. **Handles must match exactly** (listed below). The site matches Shopify products to its own pages by handle.
4. **Publish each product to both the Headless channel and the Shop channel** (taxes are Shopify-managed, which requires Shop). Do NOT publish to Online Store.
5. **Prices for the non-Wellington products are placeholders** from the site's data (the site's own file says "PRICES ARE PLACEHOLDERS"). Confirm real prices before relying on them; they are shown on the website.
6. **Photos come from Shopify.** The website shows a product's FIRST Shopify photo on product cards and its SECOND photo on the product page (if there is only one, it is used for both). So each product needs its photos in this order: 1) lifestyle/bedroom card photo, 2) mattress photo. The CSV already sets this order (Image Position 1 and 2). Do not reorder them. The photo URLs in the CSV point at the live website; keep those files online until Shopify has finished importing every photo.
7. Layer diagrams, icons and collection images are NOT stored in Shopify; they stay in the website code.
8. Wellington Copper is the only product with sizes (Twin, Full, Queen, King). Other products have only a Feel option for now, because size pricing hasn't been supplied.

## How to import

- `products.csv` (same folder) has the 35 other products in Shopify's product CSV format: Products → Import. Download Shopify's sample CSV from that dialog first and confirm the headers match; adjust if Shopify's template has changed.
- The CSV sets inventory to 0 / deny so none are purchasable, and pulls images from https://www.shopdutchcraft.com.
- The CSV leaves "Published" FALSE (that column controls Online Store only). After import: set every product's publishing to **Headless + Shop** (select all → Manage publishing), confirm status Active, and add Product category (Mattresses) if desired.

## Collections (create as *Automated* collections)

Rule for each: **Product tag is equal to** the collection handle. Every product already carries its collection handle as a tag. Publish each to **Headless** (and Shop).

| Handle | Title | Tagline | Description | Products |
|---|---|---|---|---|
| `comfort` | Comfort | Two-sided craftsmanship built to last | Classic comfort with reliable support for a restful night's sleep. | 2 |
| `comfort-response` | Comfort Response | Responsive cushioning that adapts to your body | Responsive cushioning that adapts to your body for personalized comfort. | 6 |
| `heirloom` | Heirloom | Premium handcrafted construction built for generations | Premium handcrafted construction built to last for generations. | 2 |
| `nightfall` | Nightfall | 1057 pocket coils with Phase Change Material | Plush layers designed for deep, uninterrupted sleep. | 15 |
| `posture-perfect` | Posture Perfect | Exclusive 504 coil system with foam encased edge support | Targeted support for proper spinal alignment and better posture. | 0 |
| `posture-perfect-gel` | Posture Perfect Gel | Gel-infused memory foam with removable zip covers | Gel-infused memory foam with posture support for a cooler sleep. | 4 |
| `posture-perfect-ice` | Posture Perfect ICE | Bio-based LURACOR® foam with SNŌ cooling technology | Advanced cooling technology paired with superior posture support. | 3 |
| `legacy-elite-hd` | Legacy Elite HD | Natural latex, Avena® foam, 20-year warranty | Premium high-density construction for lasting comfort and support. | 4 |

Nightfall also has sub-groups driven by product tags (`nightfall-standard`, `nightfall-two-sided`, `nightfall-resurgence-plus`). Keep those tags on the products. Keep the `featured` tag on products that have it; it drives the homepage.

Collection images stay in the website code. The Shopify collection only needs the title and description.

## Wellington Copper (already created — reference only)

Handle `wellington-copper`, collection `nightfall`, tags nightfall, nightfall-standard, ready-to-ship. Options: Feel (Firm, Luxury Firm, Plush, Pillow Top, Ultra Pillow Top) × Size (Twin, Full, Queen, King) = 20 variants. Inventory tracking off.

## All other products

Each has one option, **Feel**. Prices are per feel. "Specs" below are not stored in Shopify; they stay on the website. They are listed so the product copy is complete.

### Winfield

- **Handle:** `winfield`
- **Collection:** Comfort (`comfort`)
- **Tags:** comfort, flippable, featured
- **Short description:** Luxury Firm — also available in Firm. Flippable two-sided mattress with an open coil system and Aloe Vera fabric.
- **Description (use as Shopify description):** The Winfield is built on an open coil system designed for durability and consistent support. Two-sided construction lets you flip the mattress for extended longevity. The Aloe Vera cover fabric adds a soft, skin-friendly touch. Available in Luxury Firm and Firm. 10-Year Warranty.
- **Feels & prices:** Luxury Firm $899 · Firm $899
- **Construction:** Open coil construction for durability and consistent support
- **Features:** Durable, long-lasting open coil design that remains stable throughout the life of the mattress; Long-lasting sleep surface that springs back to its original shape after each use; Balanced support and comfort for everyday sleepers; Firm feel with responsive comfort layers
- **Specs:** Comfort Level: Luxury Firm; Height: 11.5"; Cover Fabric: Aloe Vera Fabric; Flippable: Yes (Two-Sided Design); Warranty: 10-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/comfort/comfort-winfield.png, https://www.shopdutchcraft.com/collections/comfort/winfield.png

### Crestview

- **Handle:** `crestview`
- **Collection:** Comfort (`comfort`)
- **Tags:** comfort, flippable, pillow-top
- **Short description:** Flippable two-sided pillow top with an open coil system and Aloe Vera fabric.
- **Description (use as Shopify description):** The Crestview brings a plush pillow-top feel to the Comfort collection's two-sided construction. Built on the same open coil system as the Winfield, the Crestview adds soft cushioning without sacrificing the durability of a flippable design. 10-year non-prorated warranty.
- **Feels & prices:** Pillow Top $1,149
- **Construction:** Open coil construction for long-lasting durability and stability
- **Features:** Durable, long-lasting open coil design that remains stable throughout the life of the mattress; Long-lasting sleep surface that springs back to its original shape after each use; Plush pillow-top feel combined with reliable underlying support; Designed for comfort without sacrificing durability
- **Specs:** Comfort Level: Pillow Top; Height: 13"; Cover Fabric: Aloe Vera Fabric; Flippable: Yes (Two-Sided Design); Warranty: 10-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/comfort/comfort-crestview.png, https://www.shopdutchcraft.com/collections/comfort/crestview.png

### Kinsley

- **Handle:** `kinsley`
- **Collection:** Comfort Response (`comfort-response`)
- **Tags:** comfort-response, featured
- **Short description:** Plush — also available in Firm. Dutch Craft's exclusive 768 pocketed coil system with foam encasement.
- **Description (use as Shopify description):** The Kinsley introduces Dutch Craft's proprietary 768 pocketed coil system encased in high-density foam for a firm 360-degree edge. Available in Plush and Firm. 15-Year Warranty.
- **Feels & prices:** Plush $1,099 · Firm $1,099
- **Construction:** Individually wrapped coils encased in high-density foam enclosure providing firm 360-degree durable and comfortable border
- **Features:** Enhanced edge-to-edge support for a more usable sleep surface; Plush comfort feel with strong underlying support; Designed for durability, comfort, and long-term performance
- **Specs:** Comfort Level: Plush; Height: 12.5"; Cover Fabric: Individually wrapped coils with foam encasement; Warranty: 15-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/comfort-response/comfort-response-kinsley.png, https://www.shopdutchcraft.com/collections/comfort-response/kinsley.png

### Olivia

- **Handle:** `olivia`
- **Collection:** Comfort Response (`comfort-response`)
- **Tags:** comfort-response
- **Short description:** Firm — Plush & Pillow Top models also available. 1" gel-infused memory foam on the 768 pocketed coil system.
- **Description (use as Shopify description):** The Olivia adds 1 inch of gel-infused memory foam to the Comfort Response platform for cooler, more pressure-relieving sleep. Available in Firm, Plush, and Pillow Top. 15-Year Warranty.
- **Feels & prices:** Firm $1,199 · Plush $1,199 · Pillow Top $1,349
- **Construction:** Individually wrapped coils encased in high-density foam enclosure with firm 360-degree border for durability and edge stability
- **Features:** Enhanced edge-to-edge support for maximum usable sleep surface; Cooling gel memory foam helps regulate temperature; Firm support feel with responsive comfort layers
- **Specs:** Comfort Level: Firm; Height: 14"; Cover Fabric: Individually wrapped coils with high-density foam encasement; Warranty: 15-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/comfort-response/comfort-response-olivia.png, https://www.shopdutchcraft.com/collections/comfort-response/olivia.png

### Alaina

- **Handle:** `alaina`
- **Collection:** Comfort Response (`comfort-response`)
- **Tags:** comfort-response, hybrid
- **Short description:** Hybrid construction combining pressure relief with responsive support on the 768 pocketed coil system.
- **Description (use as Shopify description):** The Alaina is a hybrid featuring 2 inches of HD Gel Flex over the 768 pocketed coil base. Gel Flex delivers responsive pressure relief with better airflow than standard memory foam. 15-Year Warranty.
- **Feels & prices:** Hybrid $1,299
- **Construction:** Hybrid construction combines pressure relief with responsive support
- **Features:** Firm 360-degree border for durability and enhanced edge support; Gel flex foam promotes comfort and temperature regulation; Designed for long-term durability and consistent performance
- **Specs:** Comfort Level: Hybrid (balanced comfort and support); Height: 13.5"; Cover Fabric: Individually wrapped coils with high-density foam encasement; Warranty: 15-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/comfort-response/comfort-response-alaina.png, https://www.shopdutchcraft.com/collections/comfort-response/alaina.png

### Sophia

- **Handle:** `sophia`
- **Collection:** Comfort Response (`comfort-response`)
- **Tags:** comfort-response, pillow-top
- **Short description:** Pillow Top. Deep pillow-top comfort with 2" HD Cool Gel on the 768 pocketed coil system.
- **Description (use as Shopify description):** The Sophia is a 16-inch pillow top featuring 2 inches of HD Cool Gel for superior cooling alongside the Comfort Response's 768 pocketed coil base. 15-Year Warranty.
- **Feels & prices:** Pillow Top $1,549
- **Construction:** Deep pillow-top comfort with enhanced pressure relief
- **Features:** Firm 360-degree border provides durable, edge-to-edge support; Gel flex foam helps regulate temperature while maintaining plush feel; Designed for long-term durability and consistent comfort
- **Specs:** Comfort Level: Pillow Top; Height: 16"; Cover Fabric: Individually wrapped coils with high-density foam encasement; Warranty: 15-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/comfort-response/comfort-response-sophia.png, https://www.shopdutchcraft.com/collections/comfort-response/sophia.png

### Julianna

- **Handle:** `julianna`
- **Collection:** Comfort Response (`comfort-response`)
- **Tags:** comfort-response, hybrid
- **Short description:** Hybrid construction delivering pressure relief with responsive support on the 768 pocketed coil system.
- **Description (use as Shopify description):** The Julianna is Dutch Craft's deeper hybrid in the Comfort Response line, featuring 4 inches of HD Gel Flex over the 768 pocketed coil system. 15-Year Warranty.
- **Feels & prices:** Hybrid $1,449
- **Construction:** Hybrid construction delivers pressure relief with responsive support
- **Features:** Firm 360-degree border for durable, edge-to-edge support; Gel flex foam enhances comfort and helps regulate temperature; Designed for long-term durability and consistent performance
- **Specs:** Comfort Level: Hybrid; Height: 13.5"; Cover Fabric: Individually wrapped coils with high-density foam encasement; Warranty: 15-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/comfort-response/comfort-response-julianna.png, https://www.shopdutchcraft.com/collections/comfort-response/julianna.png

### Makayla

- **Handle:** `makayla`
- **Collection:** Comfort Response (`comfort-response`)
- **Tags:** comfort-response, hybrid, pillow-top
- **Short description:** Pillow Top. Hybrid pillow top with Energex and Joma Wool on the 768 pocketed coil system.
- **Description (use as Shopify description):** The Makayla tops the Comfort Response line with a hybrid pillow top built from Energex foam and natural Joma Wool over the 768 pocketed coil system. Avena® foam delivers responsive cushioning with outstanding breathability. 15-Year Warranty.
- **Feels & prices:** Pillow Top $1,749
- **Construction:** Reduces motion transfer while maintaining a plush, responsive feel
- **Features:** Avena® foam provides cushioning support with greater bounce, durability, and breathability; Firm 360-degree border delivers durable edge-to-edge support; Designed for long-term comfort and structural integrity
- **Specs:** Comfort Level: Pillow Top; Height: 16"; Cover Fabric: Individually wrapped coils with high-density foam encasement; Warranty: 15-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/comfort-response/comfort-response-makayla.png, https://www.shopdutchcraft.com/collections/comfort-response/makayla.png

### Jade

- **Handle:** `jade`
- **Collection:** Heirloom (`heirloom`)
- **Tags:** heirloom, flippable, featured
- **Short description:** Pillow Top — Plush model also available. Two-sided flippable on the 805 Prodigy coil system.
- **Description (use as Shopify description):** The Jade features a quilted 1½" poly foam pillow top with 1¾" HD plush foam, a breathable cotton insulator pad, and a continuous coil system with double edge support in a two-sided flippable construction. Also available in Plush. 12-Year Non-Prorated Warranty.
- **Feels & prices:** Pillow Top $1,249 · Plush $1,099
- **Construction:** Quilted 1½" poly foam with 1¾" HD plush foam, breathable cotton insulator pad, and continuous coil system with double edge support in a two-sided flippable construction
- **Features:** Plush, quilted surface for added cushioning; Two-sided flippable design for extended mattress life; Double edge support for consistent edge-to-edge stability; High-density foam construction for lasting durability
- **Specs:** Comfort Level: Pillow Top; Cover Fabric: Quilted to 1½" Poly Foam; Flippable: Yes (Two-Sided Design); Warranty: 12-Year Non-Prorated Warranty
- **Images:** 

### Opal

- **Handle:** `opal`
- **Collection:** Heirloom (`heirloom`)
- **Tags:** heirloom, flippable
- **Short description:** Firm — Plush model also available. Two-sided flippable on the 805 Prodigy coil system.
- **Description (use as Shopify description):** The Opal features a quilted ¾" poly foam top with 1½" HD support foam, a breathable cotton insulator pad, and a continuous coil system with double edge support in a two-sided flippable construction. Available in Firm and Plush. 12-Year Non-Prorated Warranty.
- **Feels & prices:** Firm $999 · Plush $999
- **Construction:** Quilted ¾" poly foam with 1½" HD support foam, breathable cotton insulator pad, and continuous coil system with double edge support in a two-sided flippable construction
- **Features:** Firm, supportive feel with minimal sink; Two-sided flippable design for extended mattress life; Double edge support for consistent edge-to-edge stability; High-density foam construction for lasting durability
- **Specs:** Comfort Level: Firm; Cover Fabric: Quilted to ¾" Poly Foam; Flippable: Yes (Two-Sided Design); Warranty: 12-Year Non-Prorated Warranty
- **Images:** 

### Grace

- **Handle:** `grace`
- **Collection:** Nightfall (`nightfall`)
- **Tags:** nightfall, nightfall-standard
- **Short description:** Pillow Top — Firm and Plush models also available. 12" with the 1057 Pocket Coil system and 2" HD Comfort Foam.
- **Description (use as Shopify description):** The Grace is the entry point to the Nightfall collection, built on Dutch Craft's exclusive 1057 Pocket Coil system with 2" HD comfort foam and a 1" HD support base. Available in Pillow Top, Firm, and Plush. 10-Year Warranty.
- **Feels & prices:** Pillow Top $1,249 · Firm $1,099 · Plush $1,099
- **Construction:** 2" HD comfort foam with 1" HD support base and 8" Caliber Edge® coil unit
- **Features:** Balanced comfort and support; Improved edge-to-edge stability; Reduced feeling of roll-off; Consistent sleep surface
- **Specs:** Comfort Level: Pillow Top; Height: 12"; Cover Fabric: 2" HD Comfort Foam; Warranty: 10-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/nightfall/grace.png, https://www.shopdutchcraft.com/collections/nightfall/grace-mattress.png

### Hope

- **Handle:** `hope`
- **Collection:** Nightfall (`nightfall`)
- **Tags:** nightfall, nightfall-standard
- **Short description:** Pillow Top — Firm and Plush models also available. 13" with graphite memory foam on the 1057 Pocket Coil system.
- **Description (use as Shopify description):** The Hope adds 1 inch of graphite memory foam to the Grace's platform for cooler, more pressure-relieving sleep. Built on the 1057 Pocket Coil system. Available in Pillow Top, Firm, and Plush. 10-Year Warranty.
- **Feels & prices:** Pillow Top $1,349 · Firm $1,199 · Plush $1,199
- **Construction:** 1" graphite memory foam with 2" HD comfort foam, 1" HD support base, and 8" Caliber Edge® coil unit
- **Features:** Plush surface comfort with stable support; Improved edge durability; Consistent sleep surface; Reduced motion transfer
- **Specs:** Comfort Level: Pillow Top; Height: 13"; Cover Fabric: 1" Graphite Memory Foam; Warranty: 10-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/nightfall/nightfall-hope.png, https://www.shopdutchcraft.com/collections/nightfall/hope.png

### Zion

- **Handle:** `zion`
- **Collection:** Nightfall (`nightfall`)
- **Tags:** nightfall, nightfall-standard, pcm
- **Short description:** Firm — Plush model also available. Bronze PCM cooling fabric on the 1057 Pocket Coil system.
- **Description (use as Shopify description):** The Zion introduces Phase Change Material cooling fabric to the Nightfall standard line. Bronze PCM fabric actively manages heat while 1½" HD firm poly foam over an 8" elite pocket coil unit delivers consistent edge-to-edge support. Available in Firm and Plush. 15-Year Warranty.
- **Feels & prices:** Firm $1,299 · Plush $1,299
- **Construction:** Bronze PCM cooling fabric with 1½" HD firm poly foam and 8" elite pocket coil unit for consistent support and cooling
- **Features:** Consistent support from center to edge; Enhanced edge stability; Maximized usable sleep surface; Reduced motion transfer
- **Specs:** Comfort Level: Firm; Height: 12"; Cover Fabric: Bronze PCM Cooling Fabric; Warranty: 15-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/nightfall/nightfall-zion.png, https://www.shopdutchcraft.com/collections/nightfall/zion.png

### Solace

- **Handle:** `solace`
- **Collection:** Nightfall (`nightfall`)
- **Tags:** nightfall, nightfall-standard, pcm
- **Short description:** Plush — also available in Firm. Bronze PCM cooling fabric with graphite memory foam on the 1057 Pocket Coil.
- **Description (use as Shopify description):** The Solace pairs Bronze PCM cooling fabric with 1 inch of graphite memory foam over 2" HD firm poly foam and an 8" elite pocket coil unit. Dual cooling technologies for a noticeably cooler sleep. Available in Plush and Firm. 15-Year Warranty.
- **Feels & prices:** Plush $1,399 · Firm $1,399
- **Construction:** Bronze PCM cooling fabric with 1" graphite memory foam, 2" HD firm poly foam, and 8" elite pocket coil unit
- **Features:** Consistent support from center to edge; Enhanced edge stability; Increased usable sleep surface; Reduced motion transfer
- **Specs:** Comfort Level: Plush; Height: 13.5"; Cover Fabric: Bronze PCM Cooling Fabric; Warranty: 15-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/nightfall/nightfall-solace.png, https://www.shopdutchcraft.com/collections/nightfall/solace.png

### Essence

- **Handle:** `essence`
- **Collection:** Nightfall (`nightfall`)
- **Tags:** nightfall, nightfall-standard, natural
- **Short description:** Plush — also available in Firm. Cool Touch fabric with natural latex and Joma Wool on the 1057 Pocket Coil.
- **Description (use as Shopify description):** The Essence takes a natural materials approach with Cool Touch fabric, 2" of HD foam and Joma Wool, and 2" natural latex over an 8" elite pocket coil unit. Available in Plush and Firm. 15-Year Warranty.
- **Feels & prices:** Plush $1,499 · Firm $1,499
- **Construction:** Cool touch fabric with 2" HD foam & Joma wool, 2" natural latex, and 8" elite pocket coil unit
- **Features:** Consistent support from center to edge; Enhanced edge stability; Increased usable sleep surface; Reduced motion transfer
- **Specs:** Comfort Level: Plush; Height: 13"; Cover Fabric: Cool Touch Fabric; Warranty: 15-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/nightfall/nightfall-essence.png, https://www.shopdutchcraft.com/collections/nightfall/essence.png

### Serenity

- **Handle:** `serenity`
- **Collection:** Nightfall (`nightfall`)
- **Tags:** nightfall, nightfall-standard, pcm, featured
- **Badge on site:** Best Seller
- **Short description:** Pillow Top — Firm and Plush models also available. Gold PCM cold fabric with NanoCoil® technology.
- **Description (use as Shopify description):** The Serenity features Gold PCM cold fabric with 1" graphite-infused gel foam and a NanoCoil® layer over an 8" elite pocket coil unit. Gold PCM is the top tier of PCM cooling in the Nightfall line. Available in Pillow Top, Firm, and Plush. 15-Year Warranty.
- **Feels & prices:** Pillow Top $1,749 · Firm $1,599 · Plush $1,599
- **Construction:** Gold PCM cold fabric with 1" graphite-infused gel foam, NanoCoil® layer, and 8" elite pocket coil unit
- **Features:** Enhanced pressure relief; Responsive, adaptive support; Improved edge stability; Reduced motion transfer
- **Specs:** Comfort Level: Pillow Top; Height: 16"; Cover Fabric: Gold PCM Cold Fabric; Warranty: 15-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/nightfall/nightfall-serenity.png, https://www.shopdutchcraft.com/collections/nightfall/serenity.png

### Ascend

- **Handle:** `ascend`
- **Collection:** Nightfall (`nightfall`)
- **Tags:** nightfall, nightfall-standard, pcm, natural
- **Short description:** Pillow Top. Gold PCM cold fabric with natural latex and HD plush foam on the 1057 Pocket Coil.
- **Description (use as Shopify description):** The Ascend combines Gold PCM cold fabric with 2" natural latex and 3" HD plush foam over an 8" elite pocket coil unit — a premium natural materials approach with active temperature regulation. 15-Year Warranty.
- **Feels & prices:** Pillow Top $1,849
- **Construction:** Gold PCM cold fabric with 2" natural latex, 3" HD plush foam, and 8" elite pocket coil unit
- **Features:** Consistent support from center to edge; Enhanced edge stability; Increased usable sleep surface; Reduced motion transfer
- **Specs:** Comfort Level: Pillow Top; Height: 16"; Cover Fabric: Gold PCM Cold Fabric; Warranty: 15-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/nightfall/nightfall-ascend.png, https://www.shopdutchcraft.com/collections/nightfall/ascend.png

### Peace

- **Handle:** `peace`
- **Collection:** Nightfall (`nightfall`)
- **Tags:** nightfall, nightfall-standard, hybrid, removable-cover
- **Short description:** Hybrid. Gold PCM cold fabric with removable zippered cover and graphite memory foam.
- **Description (use as Shopify description):** The Peace is a hybrid featuring Gold PCM cold fabric with a removable zippered cover and 2" graphite memory foam over an 8" elite pocket coil unit. The removable cover makes cleaning easy. 15-Year Warranty.
- **Feels & prices:** Hybrid $1,399
- **Construction:** Gold PCM cold fabric with removable zippered cover, 2" graphite memory foam, and 8" elite pocket coil unit
- **Features:** Consistent support from center to edge; Enhanced edge stability; Increased usable sleep surface; Reduced motion transfer
- **Specs:** Comfort Level: Hybrid; Height: 13"; Cover Fabric: Gold PCM Cold Fabric with Removable Zippered Cover; Warranty: 15-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/nightfall/nightfall-peace.png, https://www.shopdutchcraft.com/collections/nightfall/peace.png

### Patience

- **Handle:** `patience`
- **Collection:** Nightfall (`nightfall`)
- **Tags:** nightfall, nightfall-standard, hybrid, removable-cover
- **Short description:** Hybrid. Gold PCM cold fabric with removable zippered cover and graphite memory foam.
- **Description (use as Shopify description):** The Patience shares the same construction as the Peace — Gold PCM cold fabric with removable zippered cover, 2" graphite memory foam, and an 8" elite pocket coil unit — in a distinct comfort profile. 15-Year Warranty.
- **Feels & prices:** Hybrid $1,399
- **Construction:** Gold PCM cold fabric with removable zippered cover, 2" graphite memory foam, and 8" elite pocket coil unit
- **Features:** Consistent support from center to edge; Enhanced edge stability; Increased usable sleep surface; Reduced motion transfer
- **Specs:** Comfort Level: Hybrid; Height: 13"; Cover Fabric: Gold PCM Cold Fabric with Removable Zippered Cover; Warranty: 15-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/nightfall/nightfall-patience.png, https://www.shopdutchcraft.com/collections/nightfall/patience.png

### Bliss

- **Handle:** `bliss`
- **Collection:** Nightfall (`nightfall`)
- **Tags:** nightfall, nightfall-two-sided, flippable, hand-tufted
- **Short description:** Pillow Top — Firm and Plush models also available. Hand-tufted 16" with Gold PCM cold fabric.
- **Description (use as Shopify description):** The Bliss is a hand-tufted, two-sided flippable mattress featuring Gold PCM cold fabric and 1¾" HD plush poly foam over an 8" elite pocket coil unit. Hand tufting keeps layers secure and adds a refined finish. Available in Pillow Top, Firm, and Plush. 15-Year Warranty.
- **Feels & prices:** Pillow Top $1,749 · Firm $1,599 · Plush $1,599
- **Construction:** Hand tufted construction with Gold PCM cold fabric, 1¾" HD plush poly foam, and 8" elite pocket coil unit
- **Features:** Even support from center to edge; Enhanced edge stability; Reduced motion transfer; Durable, long-lasting comfort
- **Specs:** Comfort Level: Pillow Top; Height: 16"; Cover Fabric: Gold PCM Cold Fabric; Warranty: 15-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/nightfall/nightfall-bliss.png, https://www.shopdutchcraft.com/collections/nightfall/bliss.png

### Cambridge

- **Handle:** `cambridge`
- **Collection:** Nightfall (`nightfall`)
- **Tags:** nightfall, nightfall-two-sided, flippable, pcm
- **Short description:** Pillow Top — Firm and Plush models also available. Two-sided flippable 16" with PCM cool fabric.
- **Description (use as Shopify description):** The Cambridge brings PCM cool fabric to the Nightfall two-sided flippable lineup, with 1¾" plush poly foam, 1" HD support foam, and an 8" elite pocket coil unit in a flippable construction. Available in Pillow Top, Firm, and Plush. 15-Year Warranty.
- **Feels & prices:** Pillow Top $1,849 · Firm $1,699 · Plush $1,699
- **Construction:** PCM cool fabric with 1¾" plush poly foam, 1" HD support foam, and 8" elite pocket coil unit in a two-sided flippable construction
- **Features:** Flippable construction for extended durability; Consistent support across the sleep surface; Reduced edge roll-off; Balanced comfort and stability
- **Specs:** Comfort Level: Pillow Top; Height: 16"; Cover Fabric: PCM Cool Fabric; Flippable: Yes (Two-Sided Design); Warranty: 15-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/nightfall/nightfall-cambridge.png, https://www.shopdutchcraft.com/collections/nightfall/cambridge.png

### Allure

- **Handle:** `allure`
- **Collection:** Nightfall (`nightfall`)
- **Tags:** nightfall, nightfall-two-sided, flippable
- **Short description:** Pillow Top — Firm and Plush models also available. Two-sided flippable 16" on the Caliber Edge® coil unit.
- **Description (use as Shopify description):** The Allure is the entry-level two-sided flippable model in the Nightfall collection, featuring 1¾" plush poly foam with 5⁄8" comfort foam and an 8" Caliber Edge® coil unit. Available in Pillow Top, Firm, and Plush. 10-Year Warranty.
- **Feels & prices:** Pillow Top $1,649 · Firm $1,499 · Plush $1,499
- **Construction:** 1¾" plush poly foam with 5⁄8" comfort foam and 8" Caliber Edge® coil unit in a two-sided flippable construction
- **Features:** Flippable design for longer mattress life; Improved edge stability; Balanced comfort and support; Reduced motion transfer
- **Specs:** Comfort Level: Pillow Top; Height: 16"; Cover Fabric: 1¾" Plush Poly Foam; Flippable: Yes (Two-Sided Design); Warranty: 10-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/nightfall/nightfall-allure.png, https://www.shopdutchcraft.com/collections/nightfall/allure.png

### Regena Firm

- **Handle:** `regena-firm`
- **Collection:** Nightfall (`nightfall`)
- **Tags:** nightfall, nightfall-resurgence-plus, premium
- **Badge on site:** 20-Year Warranty
- **Short description:** Firm. Aarogy fabric, Joma Wool, copper memory foam, and natural latex over Quantum Edge® coils. 20-Year Warranty.
- **Description (use as Shopify description):** The Regena Firm is part of the Nightfall Resurgence Plus tier, featuring Aarogy antimicrobial fabric, Joma Wool, 1½" copper memory foam, and 3" firm natural latex over an 8" Quantum Edge® coil unit. Copper-infused memory foam adds antimicrobial properties and enhanced cooling. 20-Year Warranty.
- **Feels & prices:** Firm $1,999
- **Construction:** Aarogy fabric with Joma wool, 1½" copper memory foam, 3" firm natural latex, and 8" Quantum Edge® coil unit
- **Features:** Strong, stable support; Enhanced edge durability; Reduced motion transfer; Long-term structural integrity
- **Specs:** Comfort Level: Firm; Height: 14.5"; Cover Fabric: Aarogy Fabric with Joma Wool; Warranty: 20-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/nightfall/nightfall-resurgence-regena-firm.png, https://www.shopdutchcraft.com/collections/nightfall/regena-firm.png

### Regena Plush

- **Handle:** `regena-plush`
- **Collection:** Nightfall (`nightfall`)
- **Tags:** nightfall, nightfall-resurgence-plus, premium
- **Badge on site:** 20-Year Warranty
- **Short description:** Plush. Aarogy fabric, Joma Wool, copper memory foam, and natural latex over Quantum Edge® coils. 20-Year Warranty.
- **Description (use as Shopify description):** The Regena Plush shares the Resurgence Plus construction with the Regena Firm — Aarogy fabric, Joma Wool, copper memory foam, and 3" natural latex over Quantum Edge® coils — in a plush comfort profile. 20-Year Warranty.
- **Feels & prices:** Plush $1,999
- **Construction:** Aarogy fabric with Joma wool, 1½" copper memory foam, 3" firm natural latex, and 8" Quantum Edge® coil unit
- **Features:** Naturally breathable comfort; Enhanced edge stability; Responsive, pressure-relieving support; Reduced partner disturbance
- **Specs:** Comfort Level: Plush; Height: 14.5"; Cover Fabric: Aarogy Fabric with Joma Wool; Warranty: 20-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/nightfall/nightfall-resurgence-regena-plush.png, https://www.shopdutchcraft.com/collections/nightfall/regena-plush.png

### Silverthorne

- **Handle:** `silverthorne`
- **Collection:** Posture Perfect Gel (`posture-perfect-gel`)
- **Tags:** posture-perfect-gel, removable-cover
- **Short description:** Plush — also available in Firm. 10" graphite-infused memory foam with removable zipper cover.
- **Description (use as Shopify description):** The Silverthorne features 2" of graphite-infused memory foam over an 8" high-density foam core with a removable zipper cover for easy cleaning. Available in Plush and Firm. 12-Year Warranty.
- **Feels & prices:** Plush $799 · Firm $799
- **Construction:** 2" graphite-infused memory foam, 8" high-density foam with removable zipper cover
- **Features:** 100% graphite-infused memory foam for enhanced heat dissipation; Cool Sleep Nitro cover for temperature regulation; Outstanding support with high-density foam core; Reduced motion transfer for undisturbed sleep
- **Specs:** Comfort Level: Plush; Height: 10"; Cover Fabric: Removable Zipper Cover; Warranty: 12-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/posture-perfect-gel/posture-perfect-gel-silverthorne.png, https://www.shopdutchcraft.com/collections/posture-perfect-gel/silverthorne.png

### Aurora

- **Handle:** `aurora`
- **Collection:** Posture Perfect Gel (`posture-perfect-gel`)
- **Tags:** posture-perfect-gel, removable-cover
- **Short description:** Plush — also available in Firm. 12" graphite-infused memory foam with removable zipper cover.
- **Description (use as Shopify description):** The Aurora steps up from the Silverthorne with 3" of graphite-infused memory foam, a 2" transitional foam layer, and a 7" high-density foam core with a removable zipper cover. Available in Plush and Firm. 12-Year Warranty.
- **Feels & prices:** Plush $899 · Firm $899
- **Construction:** 3" graphite-infused memory foam, 2" transitional foam, and 7" high-density foam with removable zipper cover
- **Features:** 100% graphite-infused memory foam for enhanced heat dissipation; Cool Sleep Nitro cover for temperature regulation; Outstanding support with high-density foam core; Reduced motion transfer for undisturbed sleep
- **Specs:** Comfort Level: Plush; Height: 12"; Cover Fabric: Removable Zipper Cover; Warranty: 12-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/posture-perfect-gel/posture-perfect-gel-aurora.png, https://www.shopdutchcraft.com/collections/posture-perfect-gel/aurora.png

### Glenwood Springs

- **Handle:** `glenwood-springs`
- **Collection:** Posture Perfect Gel (`posture-perfect-gel`)
- **Tags:** posture-perfect-gel, quantum-edge
- **Short description:** Plush. 12.5" with Quantum Edge® coils and Cool Touch cover.
- **Description (use as Shopify description):** The Glenwood Springs introduces Quantum Edge® individually encased coils to the Posture Perfect Gel line with a Cool Touch cover and graphite-infused memory foam for temperature regulation. Plush only. 12-Year Warranty.
- **Feels & prices:** Plush $999
- **Construction:** Individually encased coils with Quantum Edge® design for edge-to-edge support
- **Features:** Cool touch cover helps regulate surface temperature; Graphite-infused memory foam assists with heat dissipation and pressure relief; Individually encased coil system minimizes motion transfer; Quantum Edge® design enhances edge-to-edge support and reduces roll-off; Plush feel with balanced underlying support
- **Specs:** Comfort Level: Plush; Height: 12.5"; Cover Fabric: Cool Touch Cover; Warranty: 12-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/posture-perfect-gel/posture-perfect-gel-glenwood-springs.png, https://www.shopdutchcraft.com/collections/posture-perfect-gel/glenwood-springs.png

### Estes Park

- **Handle:** `estes-park`
- **Collection:** Posture Perfect Gel (`posture-perfect-gel`)
- **Tags:** posture-perfect-gel, quantum-edge
- **Short description:** Plush. 13.5" with Quantum Edge® coils and Cool Touch cover.
- **Description (use as Shopify description):** The Estes Park is the flagship Posture Perfect Gel model at 13.5 inches, featuring Quantum Edge® coils with a Cool Touch cover and graphite-infused memory foam for maximum pressure relief and temperature regulation. Plush only. 12-Year Warranty.
- **Feels & prices:** Plush $1,099
- **Construction:** Individually encased coils with Quantum Edge® coil system for edge-to-edge support
- **Features:** Cool touch cover helps regulate surface temperature; Graphite-infused memory foam aids in heat dissipation and pressure relief; Individually encased coils minimize motion transfer; Reduces the feeling of roll-off while maximizing usable sleep surface
- **Specs:** Comfort Level: Plush; Height: 13.5"; Cover Fabric: Cool Touch Cover; Warranty: 12-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/posture-perfect-gel/posture-perfect-gel-estes-park.png, https://www.shopdutchcraft.com/collections/posture-perfect-gel/estes-park.png

### Hybrid HD

- **Handle:** `pp-ice-hybrid-hd`
- **Collection:** Posture Perfect ICE (`posture-perfect-ice`)
- **Tags:** posture-perfect-ice, hybrid, quantum-edge, luracor, featured
- **Short description:** Available in Firm, Medium, and Plush. SNŌ zipper cover with LURACOR® foam and Quantum foam encased coils.
- **Description (use as Shopify description):** The Hybrid HD is the premium ICE hybrid, featuring LURACOR® bio-based foam, HD memory foam, and Quantum foam encased coils under the SNŌ cool-to-the-touch zipper cover with inner-cool PCM. Each comfort level has a distinct layer stack. 12-Year Warranty.
- **Feels & prices:** Firm $1,299 · Medium $1,299 · Plush $1,299
- **Features:** SNŌ cool-to-the-touch cover with advanced PE cooling fibers; Inner-cool phase change material regulates temperature throughout the night; 6 lb memory foam provides ultimate durability, highest density, comfort & support; LURACOR® foam delivers deep, responsive support for proper alignment; Quantum foam encased coils provide a 360-degree comfortable border with great edge support
- **Specs:** Comfort Level: Firm / Medium / Plush; Height: 14"; Cover Fabric: SNŌ Zipper Cover; Warranty: 12-Year Warranty
  - *Firm:* SNŌ zipper cover with inner-cool PCM layer, 1½" 4 lb memory foam, 1½" 6 lb memory foam, 2" LURACOR® firm foam, 8" Quantum foam encased coils, and 1½" base foam | performance: SNŌ cool-to-the-touch cover with advanced PE cooling fibers; Inner-cool PCM regulates temperature throughout the night; 6 lb memory foam provides ultimate durability, highest density, comfort & support; LURACOR® firm foam delivers deep, responsive support for proper alignment; Quantum foam encased coils provide 360-degree edge support
  - *Medium:* SNŌ zipper cover with inner-cool PCM layer, 1½" 4 lb memory foam, 1½" 6 lb memory foam, 2" LURACOR® soft foam, 8" Quantum foam encased coils, and 1½" base foam | performance: SNŌ cool-to-the-touch cover with advanced PE cooling fibers; Inner-cool PCM regulates temperature throughout the night; 6 lb memory foam provides ultimate durability, highest density, comfort & support; LURACOR® soft foam provides adaptive support with gentle responsiveness; Quantum foam encased coils provide 360-degree edge support
  - *Plush:* SNŌ zipper cover with inner-cool PCM layer, 2" graphite-infused memory foam, 2" 4 lb memory foam, 2" LURACOR® soft foam, 8" Quantum foam encased coils, and 1½" base foam | performance: SNŌ cool-to-the-touch cover with advanced PE cooling fibers; Inner-cool PCM regulates temperature throughout the night; Graphite-infused memory foam dissipates heat for a cooler, more durable sleep; LURACOR® soft foam provides adaptive support with gentle responsiveness; Quantum foam encased coils provide 360-degree edge support
- **Images:** 

### Foam HD

- **Handle:** `pp-ice-foam-hd`
- **Collection:** Posture Perfect ICE (`posture-perfect-ice`)
- **Tags:** posture-perfect-ice, all-foam, luracor
- **Short description:** Available in Firm, Medium, and Plush. SNŌ zipper cover with LURACOR® foam and high-density foam core.
- **Description (use as Shopify description):** The Foam HD is an all-foam ICE mattress combining LURACOR® bio-based foam with an 8" HD foam core under the SNŌ zipper cover with inner-cool PCM. Each comfort level has a distinct layer stack. 15-Year Warranty.
- **Feels & prices:** Firm $1,099 · Medium $1,099 · Plush $1,099
- **Features:** SNŌ cool-to-the-touch cover with advanced PE cooling fibers; Inner-cool phase change material regulates temperature throughout the night; LURACOR® foam delivers deep, responsive support for proper alignment; High-density foam core provides strength, durability, comfort & support
- **Specs:** Comfort Level: Firm / Medium / Plush; Height: 12"; Cover Fabric: SNŌ Zipper Cover; Warranty: 15-Year Warranty
  - *Firm:* SNŌ zipper cover with inner-cool PCM layer, 2" 4 lb memory foam, 2" LURACOR® firm foam, 8" high-density foam core, and 1½" base foam | performance: SNŌ cool-to-the-touch cover with advanced PE cooling fibers; Inner-cool PCM regulates temperature throughout the night; LURACOR® firm foam delivers deep, responsive support for proper alignment; 8" high-density foam core provides strength, durability, comfort & support
  - *Medium:* SNŌ zipper cover with inner-cool PCM layer, 2" 4 lb memory foam, 2" LURACOR® soft foam, 8" high-density foam core, and 1½" base foam | performance: SNŌ cool-to-the-touch cover with advanced PE cooling fibers; Inner-cool PCM regulates temperature throughout the night; LURACOR® soft foam provides adaptive support with gentle responsiveness; 8" high-density foam core provides strength, durability, comfort & support
  - *Plush:* SNŌ zipper cover with inner-cool PCM layer, 2" graphite-infused memory foam, 2" 4 lb memory foam, 2" Avena soft foam, 6" HD foam core, and 1½" base foam | performance: SNŌ cool-to-the-touch cover with advanced PE cooling fibers; Inner-cool PCM regulates temperature throughout the night; Graphite-infused memory foam dissipates heat for a cooler, more durable sleep; Avena soft foam provides a buoyant, springy, responsive feel
- **Images:** 

### Hybrid

- **Handle:** `pp-ice-hybrid`
- **Collection:** Posture Perfect ICE (`posture-perfect-ice`)
- **Tags:** posture-perfect-ice, hybrid, quantum-edge
- **Short description:** Available in Firm, Medium, and Plush. SNŌ zipper cover with LURACOR® foam and Quantum Edge pocket coil.
- **Description (use as Shopify description):** The Hybrid is the mid-range ICE hybrid option featuring Quantum Edge pocket coils with LURACOR® bio-based foam under the SNŌ zipper cover with inner-cool PCM. Each comfort level has a distinct layer stack. 12-Year Warranty.
- **Feels & prices:** Firm $1,199 · Medium $1,199 · Plush $1,199
- **Features:** SNŌ cool-to-the-touch cover with advanced PE cooling fibers; Inner-cool phase change material regulates temperature throughout the night; LURACOR® foam delivers deep, responsive support for proper alignment; Quantum Edge pocket coil provides premium individually encased edge-to-edge support
- **Specs:** Comfort Level: Firm / Medium / Plush; Height: 13.5"; Cover Fabric: SNŌ Zipper Cover; Warranty: 12-Year Warranty
  - *Firm:* SNŌ zipper cover with inner-cool PCM layer, 2" 4 lb memory foam, 2" LURACOR® firm foam, 8" Quantum Edge pocket coil, and 1½" base foam | performance: SNŌ cool-to-the-touch cover with advanced PE cooling fibers; Inner-cool PCM regulates temperature throughout the night; LURACOR® firm foam delivers deep, responsive support for proper alignment; Quantum Edge pocket coil provides premium individually encased edge-to-edge support
  - *Medium:* SNŌ zipper cover with inner-cool PCM layer, 2" 4 lb memory foam, 2" LURACOR® soft foam, 8" Quantum Edge pocket coil, and 1½" base foam | performance: SNŌ cool-to-the-touch cover with advanced PE cooling fibers; Inner-cool PCM regulates temperature throughout the night; LURACOR® soft foam provides adaptive support with gentle responsiveness; Quantum Edge pocket coil provides premium individually encased edge-to-edge support
  - *Plush:* SNŌ zipper cover with inner-cool PCM layer, 2" graphite-infused memory foam, 2" 4 lb memory foam, 8" Quantum Edge pocket coil, and 1½" base foam | performance: SNŌ cool-to-the-touch cover with advanced PE cooling fibers; Inner-cool PCM regulates temperature throughout the night; Graphite-infused memory foam dissipates heat for a cooler, more durable sleep; Quantum Edge pocket coil provides premium individually encased edge-to-edge support
- **Images:** 

### Endurance

- **Handle:** `endurance`
- **Collection:** Legacy Elite HD (`legacy-elite-hd`)
- **Tags:** legacy-elite-hd, natural, premium, featured
- **Badge on site:** 20-Year Warranty
- **Short description:** Firm — Plush and Pillow Top models also available. Natural latex with Quantum foam encased coils. 20-Year Warranty.
- **Description (use as Shopify description):** The Endurance is the entry point into the Legacy Elite HD collection. Natural latex comfort layers are paired with Quantum foam encased coils for edge-to-edge support. Height and construction vary by comfort level. 20-Year Warranty.
- **Feels & prices:** Firm $1,699 · Plush $1,749 · Pillow Top $1,849
- **Features:** Natural latex provides responsive, breathable comfort; Quantum foam encased core delivers edge-to-edge support; Available in three comfort levels for personalized feel; 20-year warranty for lasting durability
- **Specs:** Comfort Level: Firm / Plush / Pillow Top; Height: 12½" / 14½" / 16½"; Warranty: 20-Year Warranty
  - *Firm:* height 12½" | 12½" — 1" Natural Latex, 2" Support Foam, 8" Quantum Foam Encased
  - *Plush:* height 14½" | 14½" — 2" Natural Latex, 2" Comfort Foam, 8" Quantum Foam Encased
  - *Pillow Top:* height 16½" | 16½" — 2" Natural Latex, 3" Comfort Foam, 8" Quantum Foam Encased
- **Images:** https://www.shopdutchcraft.com/collections/legacy-elite-hd/endurance.png, https://www.shopdutchcraft.com/collections/legacy-elite-hd/endurance-firm.png

### Courage

- **Handle:** `courage`
- **Collection:** Legacy Elite HD (`legacy-elite-hd`)
- **Tags:** legacy-elite-hd, natural, premium
- **Badge on site:** 20-Year Warranty
- **Short description:** Pillow Top. 16½" with Avena® foam, natural latex, and NanoCoil®. 20-Year Warranty.
- **Description (use as Shopify description):** The Courage features 2" Avena® foam, 1" natural latex, and 1" NanoCoil® over an 8" Quantum foam encased support core. Avena® delivers exceptional breathability and a buoyant feel, while NanoCoil® adds targeted pressure relief. 20-Year Warranty.
- **Feels & prices:** Pillow Top $2,249
- **Construction:** 16½" pillow top with 2" Avena® foam, 1" natural latex, and 1" NanoCoil® over an 8" Quantum foam encased support core
- **Features:** Avena® foam provides enhanced airflow and responsive comfort; Natural latex layer adds durable, buoyant support; NanoCoil® technology delivers targeted pressure relief; Quantum foam encased core for edge-to-edge support
- **Specs:** Comfort Level: Pillow Top; Height: 16½"; Warranty: 20-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/legacy-elite-hd/courage.png, https://www.shopdutchcraft.com/collections/legacy-elite-hd/courage-pt.png

### Paramount

- **Handle:** `paramount`
- **Collection:** Legacy Elite HD (`legacy-elite-hd`)
- **Tags:** legacy-elite-hd, natural, premium
- **Badge on site:** 20-Year Warranty
- **Short description:** Pillow Top. 16½" with 4-lb memory foam, natural latex, and comfort foam. 20-Year Warranty.
- **Description (use as Shopify description):** The Paramount features 2" of 4-lb memory foam, 2" natural latex, and 2" comfort foam over an 8" Quantum foam encased support core. 4-lb memory foam maintains its shape for decades. 20-Year Warranty.
- **Feels & prices:** Pillow Top $2,449
- **Construction:** 16½" pillow top with 2" 4-lb memory foam, 2" natural latex, and 2" comfort foam over an 8" Quantum foam encased support core
- **Features:** 4-lb memory foam contours to the body for pressure relief; Natural latex provides responsive, breathable support; Comfort foam adds an extra layer of cushioning; Quantum foam encased core for edge-to-edge support
- **Specs:** Comfort Level: Pillow Top; Height: 16½"; Warranty: 20-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/legacy-elite-hd/courage.png, https://www.shopdutchcraft.com/collections/legacy-elite-hd/courage-pt.png

### Harmony Hybrid

- **Handle:** `harmony-hybrid`
- **Collection:** Legacy Elite HD (`legacy-elite-hd`)
- **Tags:** legacy-elite-hd, hybrid, premium, featured
- **Badge on site:** 20-Year Warranty
- **Short description:** Luxury Firm — Plush model also available. 15" hybrid with 4-lb memory foam. 20-Year Warranty.
- **Description (use as Shopify description):** The Harmony Hybrid combines 2" of 4-lb memory foam and 2" comfort foam over an 8" Quantum foam encased support core at 15 inches. Available in Luxury Firm and Plush. 20-Year Warranty.
- **Feels & prices:** Luxury Firm $1,999 · Plush $1,999
- **Construction:** 15" hybrid design with 2" 4-lb memory foam and 2" comfort foam over an 8" Quantum foam encased support core
- **Features:** 4-lb memory foam contours to the body for pressure relief; Comfort foam adds cushioning and responsiveness; Quantum foam encased core for edge-to-edge support; Available in Luxury Firm and Plush comfort levels
- **Specs:** Comfort Level: Luxury Firm / Plush; Height: 15"; Warranty: 20-Year Warranty
- **Images:** https://www.shopdutchcraft.com/collections/legacy-elite-hd/courage.png, https://www.shopdutchcraft.com/collections/legacy-elite-hd/courage-pt.png

