// zadanie5v8.ts — структура "Кролик" (вариант 8)

class Rabbit {
    private name: string;
    private age: number;
    private weight: number;

    constructor(name: string, age: number, weight: number) {
        this.name = name;
        this.age = age;
        this.weight = weight;
    }

    public getAge(): number {
        return this.age;
    }

    public setAge(newAge: number): void {
        if (newAge >= 0) {
            this.age = newAge;
        } else {
            console.log("Ошибка: возраст не может быть отрицательным");
        }
    }

    public showInfo(): void {
        console.log(`Кролик: ${this.name}, возраст: ${this.age} лет, вес: ${this.weight} кг`);
    }
}

function createRabbit(name: string, age: number, weight: number): Rabbit {
    return new Rabbit(name, age, weight);
}

// Демонстрация
console.log("=== Кролик (вариант 8) ===\n");

const bunny = createRabbit("Муся", 3, 2.5);
bunny.showInfo();

console.log(`Возраст кролика: ${bunny.getAge()} лет`);

bunny.setAge(4);
bunny.showInfo();

bunny.setAge(-1);
bunny.showInfo();

export { createRabbit };