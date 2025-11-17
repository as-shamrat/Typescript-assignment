function formatValue(
  value: string | number | boolean
): string | number | boolean {
  if (typeof value === "string") return value.toUpperCase();
  else if (typeof value === "number") return value * 10;
  else return !value;
}

function getLength(value: string | (string | number)[]): number {
  if (Array.isArray(value)) return value.length;
  return value.length;
}

class Person {
  public name: string;
  public age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  getDetails(): string {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}

type Item = {
  title: string;
  rating: number;
};

function filterByRating(items: Item[]): Item[] {
  return items.filter((item) => item.rating >= 4);
}

const books = [
  { title: "Book A", rating: 4.5 },
  { title: "Book B", rating: 3.2 },
  { title: "Book C", rating: 5.0 },
];

type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

function filterActiveUsers(users: User[]): User[] {
  return users.filter((user) => user.isActive);
}

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}
function printBookDetails(book: Book): void {
  console.log(
    `Title: ${book.title}, Author: ${book.author}, Published: ${
      book.publishedYear
    }, Available: ${book.isAvailable ? "Yes" : "No"}`
  );
}

type ArrayInput = (string | number)[];
function getUniqueValues(arr1: ArrayInput, arr2: ArrayInput): ArrayInput {
  let newArray: ArrayInput = [...arr1, ...arr2];
  let result: ArrayInput = [];
  for (let val of newArray) {
    let exist = false;
    for (let v of result) {
      if (v === val) {
        exist = true;
        break;
      }
    }
    if (!exist) result.push(val);
  }
  return result;
}

type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};

function calculateTotalPrice(products: Product[]): number {
  if (products.length === 0) return 0;
  return products.reduce(
    (price, prod) =>
      price +
      prod.quantity *
        (prod.discount
          ? prod.price - (prod.price * prod.discount) / 100
          : prod.price),
    0
  );
}
