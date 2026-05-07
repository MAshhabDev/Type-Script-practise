interface Dev<T> {
  name: string;
  id: number;
  bike: T;
}

const poor: Dev<{ model: string }> = {
  name: "Mahir",
  id: 1,
  bike: { model: "Honda" },
};

const rich: Dev<{ model: string; cc: number; price: number }> = {
  name: "Mahir",
  id: 1,
  bike: { model: "Honda", cc: 150, price: 25000 },
};

console.log(poor);
console.log(rich);
