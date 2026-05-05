export default function Card({ children, className = '' }) {
  return (
    <div className={`border border-gray-200 rounded-xl p-6 ${className}`}>
      {children}
    </div>
  );
}