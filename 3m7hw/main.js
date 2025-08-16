class Product {
    constructor(name, price, quantity) {
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }

    getTotalPrice() {
        return this.price * this.quantity;
    }

    info() {
        console.log(
            `Товар: ${this.name}, Цена: ${this.price}, Кол-во: ${this.quantity}, Итого: ${this.getTotalPrice()}`
        );
        return 12;
    };

};


const p1 = new Product("iPhone,11,12,13", 1000, 3);
const p2 = new Product("Samsung 22 Ultra", 13000, 1);

p1.info();
p2.info();


class User {
    constructor(name) {
        this.name = name;

    }


    sayHello() {
        console.log(`Привет, я ${this.name}`);

    }

}


class admin extends User {
    #password;
    sayHello() {
        console.log(`Здравствуйте, я админ ${this.name}`);
    }

    saypassword(password) {
        if (password.leght >= 6) {
            this.#password = password;
            console.log("Пароль успешно установлен");
        } else {
            console.log("Ошибка: пароль слишком короткий!");
        }
    }
}


