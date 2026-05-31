const customers = [
{
name: "Bob Jones",
email: "Bobjones@email.com",
purchases: ["shoes", "hat", "jacket"]
},
{
name: "Sara Jones",
email: "Sarajones@email.com",
purchases: ["dress", "bag"]
},
{
name: "Mike Jones",
email: "Mikejones@email.com",
purchases: ["watch", "belt", "socks"]
}
];
customers.push({
name: "Lisa Brown",
email: "Lisabrown@email.com",
purchases: ["scarf", "gloves"]
});
customers.shift();
customers[0].email = "sara_updated@email.com";
customers[0].purchases.push("sunglasses");
customers.forEach(function(customer) {
console.log(`Name: ${customer.name}`);
console.log(`Email: ${customer.email}`);
console.log(`Total Purchases: ${customer.purchases.length}`);
});
