
type ValueType = number | string | boolean;

function formatValue(value: ValueType): ValueType {
    if (typeof value === 'number') {
        return value * 10;
    } else if (typeof value === 'string') {
        return value.toUpperCase();
    } else if (typeof value === 'boolean') {
        return !value;
    } else {
        return `Unsupported data type, type must be number, string, or boolean.`;
    }
}

type LengthType = number | string | number[];

function getLength(input: LengthType): LengthType {
    if (typeof input === 'string') {
        return input.length;
    } else if (Array.isArray(input)) {
        return input.length;
    } else {
        return `Unsupported data type, type must be string or array of numbers.`;
    }
}


class Person {
    name: string;
    age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    getDetails(): string {
        if (typeof this.name !== 'string' || typeof this.age !== 'number') {
            return `Name and age must be provided.`;
        }
        return `Name: ${this.name}, Age: ${this.age}`;
    }
}


type BookType = {
    title: string;
    rating: number;
};

function filterByRating(books: BookType[]): BookType[] {
    return books.filter(book => book.rating >= 4.0);

}


type UserType = {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
};

function filterActiveUsers(users: UserType[]): UserType[] {
    return users.filter(user => user.isActive);
}

interface Book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
};


function printBookDetails(book: Book): void {
    if (typeof book.title !== 'string' || typeof book.author !== 'string' || typeof book.publishedYear !== 'number' || typeof book.isAvailable !== 'boolean') {
        console.log(`All book details must be provided with correct types and inputs must bd a valid object.`);
        return;
    }
    const availability = book.isAvailable ? 'Yes' : 'No';
    console.log(`Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`);
}


type PrimitiveInput = string | number;

function getUniqueValues(arr1: PrimitiveInput[], arr2: PrimitiveInput[]): PrimitiveInput[] | string {

    if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
        return `Both inputs must be arrays.`;
    }
    const uniqueValues: PrimitiveInput[] = [];
    for (let i = 0; i < arr1.length; i++) {
        if (!uniqueValues.includes(arr1[i])) {
            uniqueValues.push(arr1[i]);
        }
    }
    for (let j = 0; j < arr2.length; j++) {
        if (!uniqueValues.includes(arr2[j])) {
            uniqueValues.push(arr2[j]);
        }
    }
    return uniqueValues;
}


type Product = {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
};
function calculateTotalPrice(products: Product[]): number {
    return products.reduce((total, product) => {
        if (Array.isArray(product) || typeof product.name !== 'string' || typeof product.price !== 'number' || typeof product.quantity !== 'number' || (product.discount !== undefined && typeof product.discount !== 'number')) {
            throw new Error(`Invalid product data.`);
        }
        const discount = product.discount ? (product.price * product.discount) / 100 : 0;
        const finalPrice = product.price - discount;
        return total + finalPrice * product.quantity;
    }, 0);
}

