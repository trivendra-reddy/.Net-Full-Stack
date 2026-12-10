class Amazon{
    order():void{
        console.log("User order something");
    }
}
class Cloths extends Amazon{
    order():void{
        console.log("User buy clothes");
    }
}
class GroceryItems extends Amazon{
    order():void{
        console.log("user buys grocery");
    }
}
class Footwear  extends Amazon{
    order():void{
        console.log("User Buy Footwear")
    }
}
class User{
    static buy(a1:Amazon){
        a1.order()
    }
}

User.buy(new Footwear());
User.buy(new Cloths());
User.buy(new GroceryItems());
User.buy(new Amazon());