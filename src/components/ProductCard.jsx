export default function ProductCard({ item, onViewDetails }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition duration-300 p-4 flex flex-col justify-between h-full">
      {/* Top Section: Image and Details */}
      <div className="flex flex-col items-center flex-grow">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-48 object-contain rounded-lg mb-3"
        />
        <h2 className="text-lg font-semibold text-center line-clamp-2 mb-1">
          {item.title}
        </h2>
        <p className="text-gray-500 mb-3">${item.price}</p>
      </div>

      {/* Bottom Section: Buttons (Fixed Alignment) */}
      <div className="flex justify-center gap-3 mt-auto">
        <button className="bg-indigo-600 text-white px-3 py-2 rounded-lg hover:bg-indigo-700 transition text-sm">
          Add to Cart
        </button>
        <button
          onClick={() => onViewDetails(item)}
          className="bg-gray-200 text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-300 transition text-sm"
        >
          View Details
        </button>
      </div>
    </div>
  );
}
