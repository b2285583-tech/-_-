let me = {
    name: "Александр",
    age: 14,
    city: "Ош",
    hobbies: ["Музыка", "Игры", "Программирование"],
    school: {
        name: "Школа №1",
        class: "8 класс"
    }
};

for (let key in me) {
    console.log(key + ": ", me[key]);
}

console.log("Название школы: " + me.school.name);


let car = {
    brand: "BMW",
    speed: 0,

    accelerate: function() {
        this.speed += 10;
    },

    brake: function() {
        this.speed -= 10;

        if (this.speed < 0) {
            this.speed = 0;
        }
    },

    info: function() {
        console.log("Марка: " + this.brand);
        console.log("Скорость: " + this.speed);
    }
};

car.accelerate();
car.accelerate();
car.accelerate();
car.info();

car.brake();
car.info();


let account = {
    balance: 1000,

    deposit: function(sum) {
        this.balance += sum;
    },

    withdraw: function(sum) {
        if (sum > this.balance) {
            console.log("Недостаточно средств");
        } else {
            this.balance -= sum;
        }
    },

    show: function() {
        console.log("Баланс: " + this.balance);
    }
};

account.show();
account.deposit(500);
account.show();
account.withdraw(200);
account.show();
account.withdraw(2000);



let rect = {
    width: 10,
    height: 5,

    area: function() {
        return this.width * this.height;
    },

    perimeter: function() {
        return 2 * (this.width + this.height);
    }
};

console.log("Площадь: " + rect.area());
console.log("Периметр: " + rect.perimeter());

let hero = {
    name: "Рыцарь",
    damage: 10,
    used: false,

    superHit: function() {
        if (this.used === false) {
            console.log("Суперудар! Урон: " + this.damage * 2);
            this.used = true;
        } else {
            console.log("Суперудар уже использован!");
        }
    }
};

hero.superHit();
hero.superHit();