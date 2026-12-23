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
 {id:'cotton-plain',cat:'Sarees',name:'Pure cotton handloom saree',fibre:'100% cotton',spec:'5.5 m, with or without blouse piece',
  note:'Breathable everyday cotton with a crisp contrast border and no metal thread.',look:{...S,pat:'plain',bw:.1,pl:.16,sheen:.12,shot:.05},
  colours:[['White and red','#f6f2ea','#b80f22','none'],['Indigo','#26407f','#f0e6d2','none'],['Terracotta','#c4552d','#33211c','none'],['Moss','#6c7a34','#7b1f2c','none']]},
 {id:'cotton-check',cat:'Sarees',name:'Koorai check saree',fibre:'Silk and cotton',spec:'5.5 m, with or without blouse piece',
  note:'Bold woven checks from Tamil Nadu, light enough to wear through the day.',photo:'koorai2'},
 {id:'ilkal',cat:'Sarees',name:'Ilkal style saree',fibre:'Cotton warp with art silk or silk pallu',spec:'5.5 m to 8 m lengths',size:'w',
  note:'North Karnataka’s own: a fine striped body with a strong red pallu.',look:{...S,pat:'pinstripe',bw:.13,pl:.27,sheen:.6,shot:.3},
  colours:[['Indigo and red','#1c2f6b','#b5122a','gold'],['Green and red','#17603f','#b5122a','gold'],['Plum','#5d174f','#c2132f','gold'],['Charcoal','#2c2c33','#b5122a','silver']]},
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

 {id:'quilt',cat:'Blankets',name:'Quilted silk blanket',fibre:'Silk or art silk shell, cotton or silk fill',spec:'Single, double and king',size:'w',
  note:'Diamond-quilted, light and warm. Shell and lining can be different colours.',look:{shape:'throw',pat:'quilt',sheen:1.1,shot:.3},
  colours:[['Garnet','#a30f28','#5d0817','none'],['Snow','#f3f0ec','#d5cdc6','none'],['Peacock','#0a6673','#053740','none'],['Old gold','#c2913a','#7a5216','none']]},
 {id:'throw',cat:'Blankets',name:'Striped silk throw',fibre:'Silk and cotton blend',spec:'130 × 170 cm and larger',
  note:'Wide woven bands for beds and sofas, with a zari line at each edge.',look:{shape:'throw',pat:'band',sheen:.8,shot:.3},
  colours:[['Red and white','#f4efe8','#b5122a','gold'],['Blue and sand','#e6d6b8','#24458c','silver'],['Green and cream','#f1e8d0','#1d6546','gold'],['Plum and rose','#eab8c1','#64173f','silver']]},
 {id:'bedcover',cat:'Blankets',name:'Jacquard bedcover',fibre:'Art silk or cotton jacquard',spec:'Single, double and king, with shams',
  note:'Large tone-on-tone flowers woven from corner to corner.',photo:'damask',tint:["#8f2540",null],
  colours:[["Forest","#1a5c40"],["Violet","#54308a"],["Old gold","#b98a35"]]},

 {id:'poplin',cat:'Shirting',name:'Striped poplin shirting',fibre:'100% cotton or cotton blend',spec:'58 in / 147 cm wide, by the roll',
  note:'Smooth, tight weave in business stripes.',look:{...F,pat:'stripe'},
  colours:[['Red stripe','#f8f7f5','#c21a2c','none'],['Blue stripe','#f8f9fb','#2d63b8','none'],['Navy','#223057','#e9edf5','none'],['Green stripe','#f7f8f4','#2d7a55','none']]},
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
 {id:'houndstooth',cat:'Suiting',name:'Houndstooth jacketing',fibre:'Wool blend or poly-viscose',spec:'58 in / 147 cm wide, suit lengths or rolls',
  note:'Two-tone broken check for sports jackets and skirts.',look:{...F,pat:'houndstooth',sheen:.15},
  colours:[['Black and white','#f1efea','#202025','none'],['Red and black','#b01a2a','#1f1a1e','none'],['Brown','#e2cdaa','#5a3a24','none'],['Blue','#e6ebf2','#254478','none']]},
 {id:'glen',cat:'Suiting',name:'Glen check trousering',fibre:'Poly-viscose or wool blend',spec:'58 in / 147 cm wide, by the roll',
  note:'Pant-weight cloth with a crease that holds.',photo:'glen'},
];
})();
