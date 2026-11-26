
const productName = "Gaming Laptop";
const productPrice = "$1,499.99";
const productDescription = "High-performance gaming laptop with latest graphics and processing power.";

function ProductCard() {
    return (
        <div className="max-w-sm mx-auto mt-8 bg-white rounded-xl shadow-md border p-5">

            <h1 className="text-xl font-bold text-gray-800 mb-3">
                {productName}
            </h1>

            <h2 className="text-2xl font-semibold text-indigo-600 mb-3">
                {productPrice}
            </h2>

            <p className="text-gray-600 text-sm leading-6 mb-4">
                {productDescription}
            </p>

            <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2 rounded-lg transition duration-300">
                Buy Now
            </button>

        </div>
    );
}

export default ProductCard;
