"use strict";
// Parent Class
class Amazon {
    order() {
        console.log("User order something");
    }
}
// Child Class 1
class Cloths extends Amazon {
    // Method Overriding
    order() {
        console.log("User buy clothes");
    }
}
// Child Class 2
class GroceryItems extends Amazon {
    // Method Overriding
    order() {
        console.log("User buys grocery");
    }
}
// Child Class 3
class Footwear extends Amazon {
    // Method Overriding
    order() {
        console.log("User Buy Footwear");
    }
}
// User Class
class User {
    // Runtime Polymorphism
    static buy(a1) {
        a1.order();
    }
}
// Creating objects and invoking methods
User.buy(new Footwear());
User.buy(new Cloths());
User.buy(new GroceryItems());
User.buy(new Amazon());
