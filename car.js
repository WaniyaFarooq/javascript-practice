class Car{
    brand;
    model;
    speed;
    isTruckOpen;
    constructor(brand,model){
this.brand = brand;
this.model = model;
this.speed = 0;
    }
    displayInfo(){
        `brand: ${this.brand}
        model: ${this.model}
        speed:${this.speed}km/h`;
    }
    go(){
        if(this.speed<200)
        this.speed+=5;
    }
    brake(){
        if(speed>0)
        this.speed-=5
    }
    openTruck
}
const car1 = new Car('Toyota','Corolla');
