"use client";

type Props = {
  price: string;
  setPrice: (value: string) => void;
};

export default function Filters({ price, setPrice }: Props) {
  return (
    <select
      value={price}
      onChange={(e) => setPrice(e.target.value)}
      className="filter-select"
    >
      <option value="">All Prices</option>
      <option value="low">Below ₹5000</option>
      <option value="mid">₹5000 - ₹20000</option>
      <option value="high">Above ₹20000</option>
    </select>
  );
}
