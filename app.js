// Câu 1
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

// Câu 2
const products = [
    new Product(1, "iPhone 15", 1000, 10, "Electronics", true),
    new Product(2, "Mouse Logitech", 25, 50, "Accessories", true),
    new Product(3, "Macbook M3", 2000, 0, "Electronics", false),
    new Product(4, "Keyboard Akko", 80, 15, "Accessories", true),
    new Product(5, "USB Drive", 15, 5, "Accessories", true)
];
// Câu 3
const simpleProducts = products.map(p => ({ name: p.name, price: p.price }));

// Câu 4
const inStock = products.filter(p => p.quantity > 0);

// Câu 5
const hasExpensiveItem = products.some(p => p.price > 30);

// Câu 6
const isAllAccessoriesAvailable = products
    .filter(p => p.category === "Accessories")
    .every(p => p.isAvailable === true);

// Câu 7
const totalInventoryValue = products.reduce((total, p) => total + (p.price * p.quantity), 0);
console.log("Tổng giá trị kho hàng:", totalInventoryValue);
// Câu 8
console.log("--- Danh sách sản phẩm ---");
for (const p of products) {
    console.log(`${p.name} - ${p.category} - ${p.isAvailable ? "Đang bán" : "Còn hàng"}`);
}

// Câu 9
console.log("--- Thuộc tính của sản phẩm đầu tiên ---");
const firstProd = products[0];
for (const key in firstProd) {
    console.log(`${key}: ${firstProd[key]}`);
}
// Câu 10
const activeInStockNames = products
    .filter(p => p.isAvailable && p.quantity > 0)
    .map(p => p.name);

console.log("Sản phẩm sẵn sàng bán:", activeInStockNames);