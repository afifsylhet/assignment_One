### What are some differences between interfaces and types in Typescript?

TypeScript এ অবজেক্টের কাঠামো তৈরি করতে interface এবং type—দুটোই ব্যবহার করা যায়। তবে এই দুটির মধ্যে যথেষ্ট পার্থক্য রয়েছে।  এবং সবচেয়ে প্রধান পার্থক্য হলো interface কে বড় বা একসটেন্ড করা যায় যা type কে করা যায় না। 

Interface-এ declaration merging সাপোর্ট করে—মানে একই নামে একাধিক interface লিখলে TypeScript সেগুলোকে একত্রে মিশিয়ে নেয়,  কিন্তু type- declaration merging সাপোর্ট করে না এবং type দিয়ে একই কাজ করতে গেলে সরাসরি error দেখাবে।

আরেকটি গুরুত্বপূর্ণ বিষয় হলো flexibility। Type অনেক বেশি শক্তিশালী—এটি union, primitive, function signature, tuple ইত্যাদি প্রকাশ করতে পারে। Interface মূলত অবজেক্ট বা ক্লাসের গঠনের জন্য ব্যবহার করা হয়। 


## What is the use of the keyof keyword in TypeScript? Provide an example.
TypeScript-এ keyof একটি খুবই গুরুত্বপূর্ণ অপারেটর, যা কোনো অবজেক্ট টাইপের সবগুলো property নামকে (keys) একটি union type হিসেবে রিটার্ন করে। অর্থাৎ keyof কোনো টাইপের key-গুলোর লিস্ট বের করার জন্য ব্যবহার করা হয়।
কেন keyof দরকার হয়?
এটি ব্যবহার করে আমরা এমন ফাংশন বা টাইপ তৈরি করতে পারেন যা কোনো অবজেক্টের নির্দিষ্ট key-গুলোকে নিরাপদভাবে (type-safely) অ্যাক্সেস করতে সাহায্য করে যার ফলে  ভুল key ব্যবহারের সম্ভাবনা কমে যায়।

উদাহরণসরূপ : 
ধরুন একটি interface আছে:
interface Person {
  name: string;
  age: number;
  isAdmin: boolean;
}
এখন,
type PersonKeys = keyof Person;
এখানে PersonKeys হবে: "name" | "age" | "isAdmin"

