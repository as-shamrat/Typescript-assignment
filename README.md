Understanding TypeScript

Interface vs Types

টাইপস্ক্রিপ্টে অব্জেক্ট এর শেইপ ডিফাইন করার জন্যে আমরা Interface এবং Types এর যেকোন একটি ব্যবহার করতে পারি।চলুন দেখা নেওয়া যাক কোনটার কি উপকারিতা আর প্রয়োগের নিয়ম।

Interface:

```ts
interface Person {
  name: string;
  age: number;
}

const john: Person = {
  name: "John",
  age: 30,
};
```

Type

```ts
type PersonType = {
  name: string;
  age: number;
};

const jane: PersonType = {
  name: "Jane",
  age: 25,
};
```

অব্জেক্ট এর শেইপ ইমপ্লিমেন্টেশনে খুব একটা বেশি ডিফারেন্স নেই।তবে Interface দিয়ে চাইলে আমরা সেটাকে এক্সটেন্ড করতে পারি অথবা কোন class এর সাথে ইমপ্লিমেনন্ট করতে পারি।

```ts
interface Employee extends Person {
  employeeId: number;
}

const emp: Employee = {
  name: "Alice",
  age: 28,
  employeeId: 101,
};
```

টাইপ মার্জিং আমাদের সুবিধা দেয় ভিন্ন টাইপের মধ্যে কানেকশন বানানো

```ts
type EmployeeType = PersonType & { employeeId: number };

const emp2: EmployeeType = {
  name: "Bob",
  age: 35,
  employeeId: 102,
};
```

সর্বোপরি আমাদের নিজস্ব প্রয়োজন আর প্রেফারেন্স অনুযায়ী আমরা Interface আর Type যেকোন একটি বেছে নিতে পারি অব্জেক্ট ওরিয়েন্টেড প্রোগ্রামিং এর জন্যে।

keyof Keyword in Typescript

keyof Keyword ব্যবহার করা হয় কোন Type বা Interface এর সকল keys এর union বানানোর জন্যে।

```ts
interface Car {
  brand: string;
  model: string;
  year: number;
}

// 'CarKeys' will be "brand" | "model" | "year"
type CarKeys = keyof Car;

const key1: CarKeys = "brand"; // ✅
const key2: CarKeys = "color"; // ❌
```

keyof এর প্রপার ইউজ বুঝার জন্যে আমরা Generics এর সাহায্য নিতে পারি।

```ts
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const myCar: Car = { brand: "Toyota", model: "Corolla", year: 2020 };

const brandValue = getProperty(myCar, "brand"); // type: string
const yearValue = getProperty(myCar, "year"); // type: number
// const colorValue = getProperty(myCar, "color"); // ❌ Error
```

এখানে K extends keyof T নিশ্চিত করছে আপনি কেবল ঐ কি গুলাই এক্সেপ্ট করবেন যেগুলা অব্জেক্টে এভেইলেবল।

Summary:

- Interface পারফেক্ট যদি অব্জেক্ট শেইপকে বাড়াতে চান বা নতুন কিছু যোগ করতে চান।
- Type দিয়ে অব্জেক্ট এর পাশাপাশি বিভিন্ন Types এর মধ্যে union, intersections এর কাজ করা যায়।
- keyof কিওয়ার্ডটি অবজেক্টের কীসমূহের উপর টাইপ সেফটি দেয় যেনো আপনি কোন অব্জেক্টের এমন কি এক্সেস করতে না পারেন যা অব্জেক্টে নেই।এতে আমরা অনেক এক্সেসজনিত ইরোর থেকে রেহাই পাবো।
