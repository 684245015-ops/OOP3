export{};
function calculatePrice (price: number,discountPercent: number):number{
    let afterDisc = price-(price*discountPercent/100);
    if(afterDisc>0){
        return afterDisc;
    }
    else{
        return 0;
    }


}


const price1: number = 200;
let price2: number =500;
console.log(`สินค้าราคา ${price1} บาท ราคาสุทธิหลังหักส่วนลด
    ${calculatePrice(price1,120)} บาท`);
console.log(`สินค้าราคา ${price2} บาท ราคาสุทธิหลังหักส่วนลด
    ${calculatePrice(price2,20)} บาท`);
