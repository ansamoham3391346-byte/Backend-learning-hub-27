/*
 * Part 0 - The Buggy JavaScript
function calculateOrderTotal(items, discount){
    let total = 0;
    for(item in items){
        total += item.price * item.quantity;
    }
    return total - (total * discount);
}


let order = {
    customer: "Layla",
    items: [
        { price: "250 EGP", quantity: 2 },
        { price: 100, quantity: 1 }
    ]
}
console.log(calculateOrderTotal(order.items, "50"));
console.log(order.shippingAddress.city);


 */

// ============================================================
// Part 1 - Add Types
// ============================================================

/*
function calculateOrderTotal(
  items: Array<{ price: number; quantity: number }>,
  discount: number,
): number {
  let total = 0;
  for (const item of items) {
    total += item.price * item.quantity;
  }
  return total - (total * discount);
}
*/

// let order = {
//     customer: "Layla",
//     items: [
//         { price: "250 EGP", quantity: 2 },
//         { price: 100, quantity: 1 }
//     ]
// }
// console.log(calculateOrderTotal(order.items, "50"));

// ============================================================
// Part 2 - Order Status
// ============================================================

type OrderStatus = "pending" | "shipped" | "delivered" | "cancelled";
function canCancelOrder(status: OrderStatus): boolean {
  if (status === "pending" || status === "shipped") {
    return true;
  } else {
    return false;
  }
}

console.log(canCancelOrder("pending"));
console.log(canCancelOrder("delivered"));
//console.log(canCancelOrder("refunded"));

// ============================================================
// Part 3 - Warehouse Bins
// ============================================================

type WarehouseBin = [aisle: number, shelf: number];
let binA: WarehouseBin = [4, 12];
console.log(binA);

//let binB: WarehouseBin = [12,'a'];

// ============================================================
// Part 4 - Products and Orders
// ============================================================

// a) Interfaces //

interface Product {
  id: string;
  name: string;
  price: number;
  costPrice: number;
}

interface OrderItem {
  product: Product;
  quantity: number;
}

interface Order {
  id: string;
  customer: string;
  items: OrderItem[];
  status: OrderStatus;
  shippedAt?: string;
  readonly createdAt: string;
}


// b) Create some data //

let product : Product = {
  id: "1",
  name: "Laptop",
  price: 1000,
  costPrice: 800
};

let pendingOrder :Order={
    id : product.id,
    customer : "Layla",
    status:"pending",
    createdAt: new Date().toISOString(),
    items: [{ product, quantity: 10 }]
}

// c) Ship it //

pendingOrder.status = "shipped";
pendingOrder.shippedAt = new Date().toISOString();
console.log(pendingOrder);
//pendingOrder.status ="refunded";

// d) Test `readonly` // 
// pendingOrder.createdAt = "2020-01-01";

// e) Update the total function //

function calculateOrderTotal(items: OrderItem[], discount: number = 0): number{
  let total = 0;
  for (const item of items) {
    total += Number(item.product.price) * item.quantity;
  }
  return total -  discount;
}

console.log(calculateOrderTotal(pendingOrder.items));


// ============================================================
// Part 5 - Type Narrowing
// ============================================================
let products : Product[] =[];
products.push(product);

function findProductById(id: string | number){
  let searchId: string = typeof id === "string" ? id : id.toString();
  let product = products.find((p) => p.id === searchId);
  if (typeof product !== "undefined") {
    return product;
  }else {
    return "not found";
  }
}

console.log(findProductById("101"));
console.log(findProductById(101));


// ============================================================
// Part 6 - Generics
// ============================================================

function getFirst<T>(arr: T[]): T | undefined {
  return arr[0];
}

console.log(getFirst(pendingOrder.items));
console.log(getFirst<string>(["Anas","Ahmad"]));
console.log(getFirst([]));

interface ApiResponse<T> {
  data: T;
  message: string;
}

let orderApi :ApiResponse<Order>= { data: pendingOrder, message: "Order apiResponse" };
let productApi :ApiResponse<Product>= {data : product, message : "Product apiResponse"};
console.log(orderApi);
console.log(productApi);
// orderApi = {data : "Hello", message : "String apiResponse"};

// ============================================================
// Part 7 - Utility Types
// ============================================================


type NewProduct= Omit<Product, "id"> ;
type ProductPreview = Pick<Product, "id"|"name"> ;
type ProductUpdate = Partial<Omit<Product, "id">>;
type PublicProduct = Omit<Product, "costPrice">;

let newProduct :NewProduct = {
  name: "Laptop",
  price: 1000,
  costPrice: 800
};

let productPreview:ProductPreview = {
  id :"2",
  name:"pc"
}

let productUpdate:ProductUpdate = {};

let publicProduct:PublicProduct = {
  id: "3",
  name: "ram",
  price: 1000
};

console.log(newProduct);
console.log(productPreview);
console.log(productUpdate);
console.log(publicProduct);

function createProduct(product: NewProduct): Product {
  return{
    ...product,
    id: Math.random().toString()
  }
}

function updateProduct(product: Product, changes: ProductUpdate): Product { 
  return{
    ...product,
    ...changes
  }
}

console.log(product.price);
console.log(updateProduct(product,{price:2000}).price);



function toPublicProduct(product: Product): PublicProduct{
  return{
    id: product.id,
    name: product.name,
    price: product.price
  }
}

console.log(toPublicProduct(product));
//console.log(toPublicProduct(product).costPrice);
