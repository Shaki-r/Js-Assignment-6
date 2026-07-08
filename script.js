let productPrice=[1200, 500, 800];
let sum=0;
let discountPrice=[];
let totalDiscountprices=0

for (let i=0; i<=2; i++){ 
   discountPrice[i]=productPrice[i]  * 0.03;
   totalDiscountprices+= discountPrice[i];
   sum+=productPrice[i];
}
let finalPrice = sum - totalDiscountprices;
alert("TOTAL SUM OF CART PRODUCTS: " + sum + "\n WITH 3% DISCOUNT: " + finalPrice);