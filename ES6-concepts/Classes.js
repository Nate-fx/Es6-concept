class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
  return `${this.name} makes a sound. `;
  }
}

const dog = new Animal("Dog");
console.log(dog.speak());