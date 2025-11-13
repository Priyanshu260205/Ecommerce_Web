export default function ProductModal({ product, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-md w-full relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-black text-xl"
        >
          ✕
        </button>

        {/* Product info */}
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-60 object-contain mb-4"
        />
        <h2 className="text-2xl font-semibold mb-2">{product.title}</h2>
        <p className="text-gray-700 mb-2">💰 Price: ${product.price}</p>
        <p className="text-gray-600 mb-2">📦 Category: {product.category}</p>
        <p className="text-gray-500 mb-4">{product.description}</p>
        {product.rating && (
          <p className="text-yellow-500 font-semibold">
            ⭐ {product.rating.rate} / 5 ({product.rating.count} reviews)
          </p>
        )}

        <div className="mt-4 flex justify-end">
          <button
            onClick={onClose}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
