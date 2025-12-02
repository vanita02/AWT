class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    // Method
    display() {
        console.log("name : "+this.name);
        console.log("age : "+this.age);
    }
}

var p1 = new Person("Vanita", 19);

p1.display();
