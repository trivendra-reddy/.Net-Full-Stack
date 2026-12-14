// Parent Class
class Amazon {

    order(): void {
        console.log("User order something");
    }
}

// Child Class 1
class Cloths extends Amazon {

    // Method Overriding
    order(): void {
        console.log("User buy clothes");
    }
}

// Child Class 2
class GroceryItems extends Amazon {

    // Method Overriding
    order(): void {
        console.log("User buys grocery");
    }
}

// Child Class 3
class Footwear extends Amazon {

    // Method Overriding
    order(): void {
        console.log("User Buy Footwear");
    }
}

// User Class
class User {

    // Runtime Polymorphism
    static buy(a1: Amazon): void {
        a1.order();
    }
}

// Creating objects and invoking methods
User.buy(new Footwear());
User.buy(new Cloths());
User.buy(new GroceryItems());
User.buy(new Amazon());