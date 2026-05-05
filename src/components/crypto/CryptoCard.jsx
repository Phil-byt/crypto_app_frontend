import Card from '../common/Card';

export default function CryptoCard({ title, value }) {
  return (
    <Card className="hover:shadow-lg transition">
      <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
      <p className="text-2xl font-bold mt-2">{value}</p>
    </Card>
  );
}