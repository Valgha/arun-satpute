/* EDIT THIS FILE to change contact details and products. */
window.SITE = {
  // Digits only with country code, e.g. "919876543210". While empty, the site says the number is coming soon.
  phone: "919986748019",
  // Second number, shown for calls only. WhatsApp enquiries go to the first number.
  phone2: "44745954505025",
  email: "",
  contact: "Arun H Satpute",
};

/* photo: a name from photos.js. tint: the photo can be recoloured; [cloth colour in the photo, thread colour or null].
   Products with a photo and a tint appear in the colour studio, and list extra shades as [name, colour].
   Products without a photo fall back to a drawn preview: [name, body, border, zari].
   cap: a caption shown on the photo when it comes from elsewhere. thread: what the metallic thread is called, if not zari.
   size "l" and "w" make bigger tiles. */
(() => {
const S={shape:'drape',bw:.12,pl:.24,sheen:1,shot:.5};
const F={shape:'swirl',sheen:.35,shot:.1};
window.PRODUCTS = [
 {id:'art-brocade',cat:'Sarees',name:'Art silk brocade saree',fibre:'Art silk (viscose or polyester filament)',spec:'5.5 m saree with 0.8 m blouse piece',size:'l',
  note:'The bridal look at a volume price. Metallic medallions and lattice, corner to corner.',photo:'shawl',tint:["#4a1530","#b09a68"],
  colours:[["Sindoor red","#b5121f"],["Peacock","#04606c"],["Royal blue","#1b2f8c"]]},
 {id:'art-butti',cat:'Sarees',name:'Art silk butti saree',fibre:'Art silk',spec:'5.5 m saree with 0.8 m blouse piece',
  note:'Rows of small woven flowers with a fine contrast border.',photo:'surat'},
 {id:'mulberry',cat:'Sarees',name:'Mulberry silk wedding saree',fibre:'Mulberry silk with zari',spec:'5.5 m saree with 0.8 m blouse piece',size:'w',
  note:'Heavy silk with a wide zari border and a large mango in the corner.',photo:'konia',tint:["#5b3d8c","#b39a78"],
  colours:[["Temple maroon","#8a1028"],["Bottle green","#0b5a3c"],["Rani pink","#c2185b"]]},
 {id:'banarasi',cat:'Sarees',name:'Banarasi medallion saree',fibre:'Silk or art silk with zari',spec:'5.5 m saree with 0.8 m blouse piece',size:'w',
  note:'Large gold medallions joined by leafy chains, in the Varanasi manner.',photo:'medallion',tint:["#5a4f9c","#a8946c"],
  colours:[["Sindoor red","#b5121f"],["Bottle green","#0b5a3c"],["Rani pink","#c2185b"]]},
 {id:'soft-silk',cat:'Sarees',name:'Soft silk saree',fibre:'Silk or silk blend',spec:'5.5 m saree with 0.8 m blouse piece',
  note:'Light on the shoulder, with round zari motifs and a contrast border.',photo:'pink'},
 {id:'cotton-plain',cat:'Sarees',name:"Pure cotton handloom saree",fibre:"100% cotton",spec:"5.5 m, with or without blouse piece",size:'w',
  note:"Breathable everyday cotton. Ask for Koppal cotton, the traditional saree of Bhagyanagar in Karnataka.",photo:'tant',cap:"Photo: cotton sarees from Phulia, Bengal"},
 {id:'cotton-check',cat:'Sarees',name:'Koorai check saree',fibre:'Silk and cotton',spec:'5.5 m, with or without blouse piece',
  note:'Bold woven checks from Tamil Nadu, light enough to wear through the day.',photo:'koorai2'},
 {id:'ilkal',cat:'Sarees',name:"Ilkal style saree",fibre:"Cotton warp with art silk or silk pallu",spec:"5.5 m to 8 m lengths",
  note:"North Karnataka’s own, with a bold red and white pallu joined to the body on the loom.",photo:'ilkal',cap:"Photo: an Ilkal saree being woven"},
 {id:'ikat',cat:'Sarees',name:'Ikat saree',fibre:'Cotton or silk',spec:'5.5 m saree with 0.8 m blouse piece',
  note:'Yarns are tied and dyed before weaving, so every shape has a soft feathered edge.',photo:'ikat'},
 {id:'bandhani',cat:'Sarees',name:'Bandhani saree',fibre:'Art silk, georgette or cotton',spec:'5.5 m saree with 0.8 m blouse piece',
  note:'Fine dots over a saturated ground, framed by a Banarasi style woven border.',photo:'banarasi',tint:["#1c2f9c","#a8a49a"],
  colours:[["Red","#b8141f"],["Green","#0f6a40"],["Magenta","#b51a72"]]},
 {id:'tussar',cat:'Sarees',name:'Golden zari silk saree',fibre:'Silk or art silk with zari',spec:'5.5 m saree with 0.8 m blouse piece',
  note:'Old gold cloth with a deep woven zari band.',photo:'gold'},

 {id:'satin-silk',cat:'Silk',name:'Plain dyed silk yardage',fibre:'Mulberry silk or art silk',spec:'Dress and lining weights, by the metre',size:'w',
  note:'Light, fluid silk for gowns, lehengas, scarves and linings.',photo:'rajshahi',tint:["#e0315c",null],
  colours:[["Lacquer red","#c20f22"],["Emerald","#07714f"],["Saffron","#e07b12"]]},
 {id:'raw-silk',cat:'Silk',name:'Raw silk and dupion',fibre:'Silk or art silk dupion',spec:'By the metre, dyed to shade',
  note:'Crisp slubbed cloth for blouses, sherwanis, jackets and furnishing.',photo:'dupion'},
 {id:'brocade',cat:'Silk',name:'Zari brocade fabric',fibre:'Silk or art silk with metallic yarn',spec:'By the metre',
  note:'All-over lattice for blouses, festive jackets and trims.',photo:'coral',tint:["#c4644c","#a48c58"],
  colours:[["Crimson","#a80f22"],["Navy","#1c2d6e"],["Emerald","#0a6845"]]},
 {id:'stole',cat:'Silk',name:'Silk stoles and dupattas',fibre:'Silk, art silk or silk blend',spec:'70 × 180 cm stole, 2.25 m dupatta',
  note:'Fringed ends, woven borders, ready for retail.',photo:'dupatta'},
 {id:'silk-shawl',cat:'Silk',name:"Handloom silk shawl",fibre:"Silk or eri silk",spec:"About 100 × 200 cm, fringed ends",size:'w',
  note:"Natural cream silk with a bright woven band and hand-knotted fringe.",photo:'silkshawl',cap:"Photo: handloom silk shawl, Dimasa design"},
 {id:'emb-shawl',cat:'Silk',name:"Embroidered shawl",fibre:"Fine wool, silk or a blend",spec:"About 100 × 200 cm, fringed ends",
  note:"Rows of flowering motifs worked in coloured thread on a dark ground.",photo:'embshawl',cap:"Photo: Kashmiri embroidered pashmina"},
 {id:'paisley-shawl',cat:'Silk',name:"Paisley shawl",fibre:"Fine wool, silk or a blend",spec:"About 100 × 200 cm, fringed ends",
  note:"Dense paisley and vine work from edge to edge.",photo:'paisley',cap:"Photo: embroidered pashmina"},
 {id:'himroo',cat:'Silk',name:"Himroo silk shawl",fibre:"Silk and cotton with metallic yarn",spec:"About 100 × 200 cm, fringed ends",
  note:"Deccan brocade in navy and gold, with a pattern on both faces.",photo:'himroo'},

 {id:'quilt',cat:'Blankets',name:"Stitched silk quilt",fibre:"Silk or art silk shell, cotton fill",spec:"Single, double and king",size:'w',
  note:"Fine running stitch draws flowers and medallions across a plain bright shell.",photo:'stitched',cap:"Photo: traditional stitched quilt, Bangladesh",thread:"stitching",
  tint:["#d3128a","#c9a050"],colours:[["Garnet","#a30f28"],["Peacock","#0a6673"],["Violet","#4a2280"]]},
 {id:'throw',cat:'Blankets',name:"Striped fringed throw",fibre:"Wool, cotton or a silk blend",spec:"130 × 170 cm and larger",
  note:"Broad woven stripes with a twisted fringe, for beds and sofas.",photo:'throwred',
  tint:["#b5423f",null],colours:[["Indigo","#26407f"],["Forest","#1d6546"],["Charcoal","#3a3a40"]]},
 {id:'kantha',cat:'Blankets',name:"Kantha bed cover",fibre:"Cotton or silk, hand stitched",spec:"Single, double and king",
  note:"Hand-embroidered figures around a central lotus, in the Bengal tradition.",photo:'kantha',cap:"Photo: museum kantha, West Bengal"},
 {id:'patch',cat:'Blankets',name:"Patchwork quilt",fibre:"Cotton, or silk offcuts",spec:"Single, double and king",
  note:"Pieced stars and triangles, quilted in layers for warmth.",photo:'patch'},
 {id:'bedcover',cat:'Blankets',name:'Jacquard bedcover',fibre:'Art silk or cotton jacquard',spec:'Single, double and king, with shams',
  note:'Large tone-on-tone flowers woven from corner to corner.',photo:'damask',tint:["#8f2540",null],
  colours:[["Forest","#1a5c40"],["Violet","#54308a"],["Old gold","#b98a35"]]},

 {id:'poplin',cat:'Shirting',name:"Striped cotton shirting",fibre:"100% cotton or cotton blend",spec:"58 in / 147 cm wide, by the roll",size:'w',
  note:"Yarn-dyed stripes in many colourways, supplied on the roll.",photo:'rolls'},
 {id:'hand-check',cat:'Shirting',name:"Handloom check cotton",fibre:"100% cotton",spec:"Widths to order, by the metre",
  note:"Thick, open handloom cloth in bold checks.",photo:'karnataka',cap:"Photo: handloom cloth, coastal Karnataka"},
 {id:'gingham',cat:'Shirting',name:'Gingham check shirting',fibre:'100% cotton',spec:'58 in / 147 cm wide, by the roll',size:'w',
  note:'Yarn-dyed checks that stay sharp wash after wash.',photo:'gingham',tint:["#138a58",null],
  colours:[["Red","#bf1427"],["Sky","#3b83c4"],["Lavender","#7758b3"]]},
 {id:'linen',cat:'Shirting',name:'Linen and linen blend',fibre:'Linen or linen cotton',spec:'58 in / 147 cm wide, by the roll',
  note:'Dry, cool cloth with a natural slub for warm-weather shirts.',look:{...F,pat:'plain',sheen:.12},
  colours:[['White','#f3f1ec','#d8d3c8','none'],['Brick','#b04a36','#6e2a1d','none'],['Sage','#93a486','#5e6e53','none'],['Denim blue','#50719c','#2c4568','none']]},

 {id:'worsted',cat:'Suiting',name:'Herringbone suiting',fibre:'Wool blend or poly-viscose',spec:'58 in / 147 cm wide, suit lengths or rolls',size:'w',
  note:'Classic broken zigzag for jackets, trousers and three-piece suits.',photo:'tweed'},
 {id:'pinstripe',cat:'Suiting',name:'Pinstripe suiting',fibre:'Wool blend or poly-viscose',spec:'58 in / 147 cm wide, suit lengths or rolls',
  note:'A fine chalk line on a dark, clean-finished ground.',look:{...F,pat:'pinstripe',sheen:.3},
  colours:[['Navy','#17223f','#d8deea','none'],['Black','#1c1c20','#c9c9cc','none'],['Grey','#565b66','#e4e6ea','none'],['Burgundy','#46121e','#e2b9bd','none']]},
 {id:'houndstooth',cat:'Suiting',name:"Houndstooth jacketing",fibre:"Wool blend or poly-viscose",spec:"58 in / 147 cm wide, suit lengths or rolls",
  note:"Two-tone broken check for sports jackets and skirts.",photo:'hound',
  tint:["#e8305f",null],colours:[["Black","#26262b"],["Navy","#1f3566"],["Brown","#6a432a"]]},
 {id:'glen',cat:'Suiting',name:'Glen check trousering',fibre:'Poly-viscose or wool blend',spec:'58 in / 147 cm wide, by the roll',
  note:'Pant-weight cloth with a crease that holds.',photo:'glen'},
];
})();
