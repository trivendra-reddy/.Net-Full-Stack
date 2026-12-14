//single 
// class Demo{
//      title:string="Demo Super class"
//      display():void{
//         console.log("this is display method function in Demo class (parent class)");
        
//      }
// }

// class Test extends Demo{
//     //function
//     testMethod():void{
//         console.log("this is test method present in sub class");
        
//     }

// }

// let t1=new Test();
// t1.display();
// t1.testMethod()
// console.log(t1.title);

//multilevel
// class Demo{
//     title:string="Demo Super class"
//     display():void{
//         console.log("this is display method function in Demo class (parent class)");
// }
// }

// class Test extends Demo{
//     testMethod():void{
//         console.log("this is subclass of Demo");

//     }
// }

// class Project extends Test{
//     projectProperties():void{
//         let p2 = new Project(); 
//         // this.display();
//         // this.testMethod();
//         p2.display();
//         p2.testMethod();
//         console.log("this is sub class of Test class");
       
        
//     }}
//     let p1=new Project();
//     // p1.display();
//     // p1.testMethod();
//     p1.projectProperties();
//     console.log(p1.title);
    
//multiple
interface PaymentModel{
paymentProcess():void;
// {
//     console.log("Payment process logic present to send and receive payements");
//     }
}

interface StatusModel{
    postStatus():void;
//     {
//         console.log("user post videos and audios,as here status"); 
//     }
 }

interface VoiceModel{
    calling():void;
    // {
    //     console.log("user calling"); 
    // }
    receive():void;
    // {
    //     console.log("user receiving");
    // }
}

interface LocationShareModel{
    liveLocationShare(x:number,y:number):number[];
    // {
    //     return [x,y]     
    // }
    currentocationShare(x:number,y:number):number[];
    // {
    //     return [x,y]     
    // }
}

class StartApplication implements PaymentModel,StatusModel,VoiceModel,LocationShareModel{
    paymentProcess():void{
    console.log("Payment process logic present to send and receive payements");
    }
        postStatus():void{
        console.log("user post videos and audios,as here status"); 
    }
       calling():void{
        console.log("user calling"); 
    }
    receive():void {
        console.log("user receiving");
    }
      liveLocationShare(x:number,y:number):number[]{
        return [x,y]     
    }
    currentocationShare(x:number,y:number):number[]{
        return [x,y]     
    }

    run():void{
        this.paymentProcess();
        this.postStatus();
        this.calling();
        this.receive();
        let currentLocation = this.currentocationShare(522.12,5467.32);
        console.log("currenLocation:",currentLocation);
        let liveLocaton = this.liveLocationShare(4456.45,6675.78);
        console.log("livelocation:",liveLocaton);
    }
}
let r1=new StartApplication();
r1.run();