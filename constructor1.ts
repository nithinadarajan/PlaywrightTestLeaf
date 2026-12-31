
class Payment {

    public user :string //variable creation-->global

    constructor(user:string){ //-->local
    //   this.user = user;
        console.log(user);
    }

}

let paymentObject = new Payment("cash");
console.log(paymentObject.user);