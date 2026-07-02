export{};
interface Product {
    id: number;
    name: string;
    price: number;
}

type Status = "Available" | "Out of Stock";

function showProduct(product: Product, status: Status): void {
    console.log("Product Summary");
    console.log("ID: " + product.id);
    console.log("Name: " + product.name);
    console.log("Price: " + product.price);
    console.log("Status: " + status);
}
let product1: Product = {
    id: 101,
    name: "Laptop",
    price: 25000
};

// Call the function
showProduct(product1, "Available");