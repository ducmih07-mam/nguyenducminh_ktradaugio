
let orders = ["Đơn hàng A", "Đơn hàng B", "Đơn hàng C", "Đơn hàng D", "Đơn hàng E"];
let revenues = [1500, 2800, 1200, -500, 3200];


let hasNegative = revennues.some(revennue => revenue < 0);
console.log("có đơn hàng âm",hasNegative)

let allAbove500 = revenue.every(revenue => revenue > 500);
console.log("tất cả trên 500k",allAbove500)



let netProfits = revenues.map(revenue => revenue * 0.9);

console.log("Lợi nhuận sau thuế:", netProfits);


let totalProfit = netProfits.reduce((sum, value) => sum + value, 0);
console.log("Tổng lợi nhuận sau thuế:", totalProfit);


orders.forEach((order, index) => {
console.log(`${order} - Doanh thu: ${revenues[index]} - Lợi nhuận: ${netProfits[index]}`);
});
