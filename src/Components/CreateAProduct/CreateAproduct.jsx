import { NavLink } from 'react-router';
import Swal from 'sweetalert2';
import useAuth from '../../Hooks/useAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';

const CreateAproduct = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    const handleSubmit = async (e) => {

        e.preventDefault();

        const form = e.target;
        const title = form.title.value;
        const category = form.category.value;
        const price_min = parseInt(form.minPrice.value);
        const price_max = form.maxPrice.value
            ? parseInt(form.maxPrice.value)
            : price_min;
        const condition = form.condition.value.toLowerCase(); // fresh / used
        const usage = form.usageTime.value;
        const image = form.imageUrl.value;
        const seller_name = form.sellerName.value || user?.displayName;
        const email = form.sellerEmail.value || user?.email;
        const seller_contact = form.sellerContact.value;
        const seller_image = form.sellerImageUrl.value || user?.photoURL;
        const location = form.location.value;
        const description = form.description.value;

        const productData = {
            title,
            price_min,
            price_max,
            email,
            category,
            created_at: new Date().toISOString(),
            image,
            status: "pending",
            location,
            seller_image,
            seller_name,
            condition,
            usage,
            description,
            seller_contact,
        };

        console.log(productData);

        // axios.post(`${import.meta.env.VITE_SERVER_BASE_URL}/products`, productData)
        //     .then(data => {
        //         console.log('Product created successfully:', data);
        //         if (data.data.insertedId) {
        //             Swal.fire({
        //                 position: "center",
        //                 icon: "success",
        //                 title: "Product Created Successfully",
        //                 showConfirmButton: false,
        //                 timer: 1500
        //             });
        //         }
        //         form.reset();
        //     })

        axiosSecure.post("/products", productData)
            .then(data => {
                console.log('Product created successfully:', data);
                if (data.data.insertedId) {
                    Swal.fire({
                        position: "center",
                        icon: "success",
                        title: "Product Created Successfully",
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
                form.reset();
            })

    }

    return (
        <div className="min-h-dvh bg-linear-to-br from-slate-50 to-slate-100 px-3 py-6 sm:px-4 sm:py-10 flex items-start sm:items-center justify-center overflow-y-auto">
            <div className="w-full max-w-3xl bg-white rounded-lg shadow-lg p-5 sm:p-8">
                <div className="text-center mb-4 sm:mb-6">
                    <NavLink to="/all-products" className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition">
                        <span>←</span>
                        <span>Back To Products</span>
                    </NavLink>
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-3">
                        Create <span className="text-purple-500">A Product</span>
                    </h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Title</label>
                            <input name="title" required placeholder="e.g. Yamaha Fz Guitar for Sale" className="w-full px-3 sm:px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-slate-50" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                            <select name="category" required className="w-full px-3 sm:px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-slate-50">
                                <option value="">Select a Category</option>
                                <option value="electronics">Electronics</option>
                                <option value="furniture">Furniture</option>
                                <option value="fashion">Fashion</option>
                                <option value="vehicles">Vehicles</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Min Price You want to Sale ($)</label>
                            <input name="minPrice" required placeholder="e.g. 18.5" className="w-full px-3 sm:px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-slate-50" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Max Price You want to Sale ($)</label>
                            <input name="maxPrice" placeholder="Optional (default = Min Price)" className="w-full px-3 sm:px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-slate-50" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Product Condition</label>
                            <div className="flex items-center gap-6 pt-2">
                                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                                    <input type="radio" name="condition"
                                        defaultChecked value="Brand New" className="accent-purple-600" />
                                    <span>Brand New</span>
                                </label>
                                <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                                    <input type="radio" name="condition" value="Used" className="accent-purple-600" />
                                    <span>Used</span>
                                </label>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Product Usage time</label>
                            <input name="usageTime" required placeholder="e.g. 1 year 3 month" className="w-full px-3 sm:px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-slate-50" />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-2">Your Product Image URL</label>
                            <input name="imageUrl" required placeholder="https://..." className="w-full px-3 sm:px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-slate-50" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Seller Name</label>
                            <input name="sellerName" defaultValue={user?.displayName} required placeholder="e.g. Artisan Roasters" className="w-full px-3 sm:px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-slate-50" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Seller Email</label>
                            <input name="sellerEmail" defaultValue={user?.email} required placeholder="seller@email.com" className="w-full px-3 sm:px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-slate-50" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Seller Contact</label>
                            <input name="sellerContact" defaultValue={user?.phoneNumber} required placeholder="e.g. +1-555-1234" className="w-full px-3 sm:px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-slate-50" />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Seller Image URL</label>
                            <input name="sellerImageUrl" defaultValue={user?.photoURL} required placeholder="https://..." className="w-full px-3 sm:px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-slate-50" />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-2">Location</label>
                            <input name="location" required placeholder="City, Country" className="w-full px-3 sm:px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-slate-50" />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-2">Simple Description about your Product</label>
                            <textarea name="description" required placeholder="e.g. I bought this product 3 month ago..." className="w-full px-3 sm:px-4 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-slate-50 min-h-28" rows={5} />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-linear-to-r from-purple-500 to-purple-600 text-white font-semibold py-2 rounded-md hover:from-purple-600 hover:to-purple-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                    >
                        Create A Product
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateAproduct;