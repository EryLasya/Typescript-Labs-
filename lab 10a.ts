interface User {
    readonly id: number;
    name: string;
    age?: number;
}

const userData: User = {
    id: 56,
    name: "Lasya",
    age: 60
};

console.log(userData.id);
console.log(userData.name);
console.log(userData.age);

userData.name = "Lakshya";
