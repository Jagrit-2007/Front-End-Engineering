/* data.js
   Single source of product data so swapping to an API later is one-line.
   Each product: id, name, price, image, category ('men'|'women'), tag ('trending'|'new'|'editors')
*/
const PRODUCTS = [
  { id:1, name:"Wool Camel Coat", price:"$1,250", image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop", category:"men", tag:"trending" },
  { id:2, name:"Tailored Blazer", price:"$890", image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop&sat=-10", category:"men", tag:"new" },
  { id:3, name:"Cashmere Scarf", price:"$220", image:"https://images.unsplash.com/photo-1514996937319-344454492b37?q=80&w=1200&auto=format&fit=crop", category:"women", tag:"trending" },
  { id:4, name:"Silk Slip Dress", price:"$1,100", image:"https://images.unsplash.com/photo-1520975912773-3f5b6b2d7b2a?q=80&w=1200&auto=format&fit=crop", category:"women", tag:"new" },
  { id:5, name:"Leather Loafers", price:"$420", image:"https://images.unsplash.com/photo-1519741491640-1f6a9f1b8f2b?q=80&w=1200&auto=format&fit=crop", category:"men", tag:"editors" },
  { id:6, name:"Structured Tote", price:"$680", image:"https://images.unsplash.com/photo-1520975912773-3f5b6b2d7b2a?q=80&w=1200&auto=format&fit=crop&sat=-20", category:"women", tag:"editors" },
  { id:7, name:"Wool Trousers", price:"$360", image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop&sat=-5", category:"men", tag:"trending" },
  { id:8, name:"Linen Shirt", price:"$210", image:"https://images.unsplash.com/photo-1514996937319-344454492b37?q=80&w=1200&auto=format&fit=crop&sat=-10", category:"women", tag:"new" },
  { id:9, name:"Quilted Jacket", price:"$540", image:"https://images.unsplash.com/photo-1519741491640-1f6a9f1b8f2b?q=80&w=1200&auto=format&fit=crop&sat=-5", category:"men", tag:"new" },
  { id:10, name:"Pleated Skirt", price:"$320", image:"https://images.unsplash.com/photo-1520975912773-3f5b6b2d7b2a?q=80&w=1200&auto=format&fit=crop&sat=-15", category:"women", tag:"trending" },
  { id:11, name:"Wool Overcoat", price:"$1,450", image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop&sat=-20", category:"men", tag:"editors" },
  { id:12, name:"Hand-stitched Belt", price:"$150", image:"https://images.unsplash.com/photo-1519741491640-1f6a9f1b8f2b?q=80&w=1200&auto=format&fit=crop&sat=-10", category:"women", tag:"editors" }
];

/* Export for later module usage if needed (keeps global for now) */
window.FEEFLOW_DATA = { products: PRODUCTS };
