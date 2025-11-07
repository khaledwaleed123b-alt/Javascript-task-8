
/////////////////products array/////////////////

const products = [
  { name: "iPhone 14", brand: "Apple", category: "Mobile", price: 37000, inStock: true, rating: 4.8 },
  { name: "Galaxy S24", brand: "Samsung", category: "Mobile", price: 33000, inStock: false, rating: 4.6 },
  { name: "MacBook Air", brand: "Apple", category: "Laptop", price: 52000, inStock: true, rating: 4.9 },
  { name: "HP Pavilion", brand: "HP", category: "Laptop", price: 27000, inStock: true, rating: 4.3 },
  { name: "Dell XPS", brand: "Dell", category: "Laptop", price: 45000, inStock: false, rating: 4.5 },
  { name: "AirPods Pro", brand: "Apple", category: "Accessories", price: 8000, inStock: true, rating: 4.7 },
  { name: "Galaxy Buds", brand: "Samsung", category: "Accessories", price: 6000, inStock: true, rating: 4.4 },
  { name: "Apple Watch", brand: "Apple", category: "Smart Watch", price: 18000, inStock: false, rating: 4.8 },
  { name: "Fitbit Charge 6", brand: "Fitbit", category: "Smart Watch", price: 9000, inStock: true, rating: 4.2 },
];

/////////////////filter products/////////////////


const filterProductsLaptopRating = products.filter(product => (product.category === "Laptop") && product.rating >= 4.5);

function logFilteredProductsLaptopRating(title,items) {
    console.log(title);
    items.forEach(item => console.log(`- ${item.name}, Rating: ${item.rating}`));
}

logFilteredProductsLaptopRating("Laptops with rating 4.5 and above:", filterProductsLaptopRating);

//////////////////////////////////////////////////////////



const filterProductsAppleInStock = products.filter(product => (product.brand === "Apple") && product.inStock);

function logFilteredProductsAppleInStock(title,items) {
    console.log(title);
    items.forEach(item => console.log(`- ${item.name}, In Stock: ${item.inStock}`));
}
logFilteredProductsAppleInStock("Apple products that are in stock:", filterProductsAppleInStock);

//////////////////////////////////////////////////////////


const filterProductslowPrice = products.filter(product => product.price < 10000);


function logFilteredProductslowPrice(title,items) {
    console.log(title);
    items.forEach(item => console.log(`- ${item.name}, Price: ${item.price}`));
}
logFilteredProductslowPrice("Products with price less than $10,000:", filterProductslowPrice);

//////////////////////////////////////////////////////////


/////////////////reduce products total price/////////////////



const totalPriceInStock = products
  .filter(product => product.inStock)
  .reduce((total, product) => total + product.price, 0);

console.log(`Total price of products inStock = ${totalPriceInStock}`);




////////////////reduce products by rating/////////////////
const reducedByhighestRating = products.reduce((max, product) => {
return product.rating > max.rating ? product : max;});

console.log("Highest Rating Product :")
console.log( reducedByhighestRating);



////////////////////////////////////map///////////////////////////


         const displayBymap= products.filter(product => product.inStock)
                                .map(product => product.name);
          console.log("Dsiplay By Map :")
          console.log(displayBymap)

