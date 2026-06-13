import { use, useEffect, useRef, useState } from 'react';
import { useLoaderData, NavLink, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../Contexts/AuthContext';
import Swal from 'sweetalert2';
import Bids from '../Bids/Bids';
import axios from 'axios';

const ProductDetails = () => {
    const product = useLoaderData();
    const productId = product._id;
    const [bids, setBids] = useState([]);
    const bidModalRef = useRef(null);
    const { user } = use(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    // console.log(product);



    useEffect(() => {
        axios.get(`${import.meta.env.VITE_SERVER_BASE_URL}/bids-by-product/${productId}`)
        .then(data => {
            console.log("After Axios :", data);
            setBids(data.data);
        })
    }, [productId]);

    // useEffect(() => {
    //     fetch(`${import.meta.env.VITE_SERVER_BASE_URL}/bids-by-product/${productId}`, {
    //         headers: {
    //             authorization: `Bearer ${user?.accessToken}`
    //         }
    //     })
    //         .then(res => res.json())
    //         .then(data => {
    //             setBids(data);
    //             // console.log('Bids for this product:', data);
    //         })
    //         .catch(err => {
    //             console.error('Error fetching bids:', err);
    //         });
    // }, [productId, user]);




    const formatPrice = (v) => {
        if (v === null || v === undefined || v === '') return '';
        const n = Number(v);
        if (Number.isNaN(n)) return v;
        return Number.isInteger(n) ? n.toString() : n.toFixed(2);
    };

    const formatDate = (iso) => {
        if (!iso) return '';
        try {
            const d = new Date(iso);
            return d.toLocaleDateString();
        } catch {
            return iso;
        }
    };

    if (!product || product.message) {
        return (
            <div className="max-w-5xl mx-auto my-12 px-4">
                <NavLink to="/all-products" className="text-sm text-primary">← Back To Products</NavLink>
                <div className="mt-6 rounded-lg border border-base-200 bg-base-100 p-6 text-center">
                    <h2 className="text-2xl font-semibold">Product not found</h2>
                    <p className="mt-2 text-sm text-slate-600">The product you requested was not found or has been removed.</p>
                </div>
            </div>
        );
    }


    const handleBidsModalOpen = () => {
        if (!user) {
            navigate('/login', { state: { from: location }, replace: true });
            return;
        }

        if (bidModalRef.current) {
            bidModalRef.current.showModal();
        }
    }

    const handleBidSubmit = async (event) => {
        event.preventDefault();

        if (!user) {
            bidModalRef.current?.close();
            navigate('/login', { state: { from: location }, replace: true });
            return;
        }

        const form = event.currentTarget;

        const name = event.target.buyerName.value;
        const email = event.target.buyerEmail.value;
        const image = event.target.buyerImage.value;
        const price = event.target.bidPrice.value;
        const contactInfo = event.target.contactInfo.value;

        const newBid = {
            product: productId,
            buyer_image: image,
            buyer_name: name,
            buyer_contact: contactInfo,
            buyer_email: email,
            bid_price: parseInt(price),
            status: 'pending',
        }

        try {
            const response = await fetch(`${import.meta.env.VITE_SERVER_BASE_URL}/bids`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newBid),
            });

            const data = await response.json();

            if (data.insertedId) {
                form.reset();
                bidModalRef.current?.close();
                Swal.fire({
                    position: "center",
                    icon: "success",
                    title: "Bid placed successfully!",
                    showConfirmButton: false,
                    timer: 1500
                });
                newBid._id = data.insertedId;
                const newBids = [...bids, newBid];
                newBids.sort((a, b) => b.bid_price - a.bid_price);
                setBids(newBids);
            } else {
                Swal.fire({
                    icon: "error",
                    title: "Failed to place bid",
                    text: "Please try again.",
                });
            }
        } catch (err) {
            console.error('Error placing bid:', err);
            Swal.fire({
                icon: "error",
                title: "Unable to place bid",
                text: "An error occurred. Please try again later.",
            });
        }
    };

    return (
        <div className="max-w-6xl mx-auto my-12 px-4">
            {/* Product Details */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="col-span-1">
                    <div className="w-full rounded-2xl bg-base-200 h-96 flex items-center justify-center overflow-hidden">
                        <img src={product.image} alt={product.title} className="object-cover w-full h-full" />
                    </div>
                    <div className="mt-4 rounded-2xl border border-base-200 bg-white p-4 shadow-sm">
                        <h3 className="text-lg font-semibold text-slate-900">Product Description</h3>

                        <div className="mt-4 flex items-center justify-between gap-4 border-b border-base-300 pb-3 text-sm">
                            <p>
                                <span className="font-medium text-primary">Condition :</span>{' '}
                                <span className="font-semibold text-slate-900">{product.condition}</span>
                            </p>
                            <p className="text-right">
                                <span className="font-medium text-primary">Usage Time :</span>{' '}
                                <span className="font-semibold text-slate-900">{product.usage}</span>
                            </p>
                        </div>

                        <p className="mt-4 text-sm leading-6 text-slate-500">
                            {product.description}
                        </p>
                    </div>
                </div>

                <div className="col-span-2 space-y-4">
                    <NavLink to="/all-products" className="text-sm text-primary">← Back To Products</NavLink>
                    <div>
                        <h1 className="text-4xl font-bold text-slate-900">{product.title}</h1>
                        <div className="mt-2 flex items-center gap-3">
                            <span className="badge badge-primary">{product.category}</span>
                        </div>
                    </div>

                    <div className="rounded-lg border border-base-200 bg-white p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-2xl font-semibold text-primary">$ {formatPrice(product.price_min)} - {formatPrice(product.price_max)}</p>
                                <p className="text-sm text-slate-500">Price starts from</p>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-lg border border-base-200 bg-white p-6">
                        <h3 className="font-semibold mb-2">Product Details</h3>
                        <div className="mt-4 text-sm text-slate-600">
                            <p className="text-sm text-slate-500">Product ID: {productId}</p>
                            <p className="text-sm text-slate-500">Posted: {formatDate(product.created_at)}</p>
                        </div>
                    </div>

                    <div className="rounded-lg border border-base-200 bg-white p-6">
                        <h3 className="font-semibold mb-3">Seller Information</h3>
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-base-200 overflow-hidden">
                                {product.seller_image ? (
                                    <img src={product.seller_image} alt={product.seller_name} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full bg-slate-300" />
                                )}
                            </div>
                            <div>
                                <div className="font-medium">{product.seller_name}</div>
                                <div className="text-sm text-slate-500">{product.email}</div>
                            </div>
                        </div>

                        <div className="mt-4 text-sm text-slate-600">
                            <div><strong>Location:</strong> {product.location}</div>
                            <div><strong>Contact:</strong> {product.seller_contact}</div>
                            <div className="mt-1"><strong>Status:</strong> <span className="badge badge-outline ml-2 bg-primary text-primary-content">{product.status}</span></div>
                        </div>
                    </div>
                    <div>
                        <button className="btn btn-primary w-full " onClick={handleBidsModalOpen}>I Want Buy This Product</button>
                        <dialog ref={bidModalRef} className="modal modal-bottom sm:modal-middle">
                            <div className="modal-box w-11/12 max-w-md rounded-2xl p-5 sm:p-6">
                                {/* <form method="dialog">
                                    <button className="btn btn-sm btn-circle btn-ghost absolute right-3 top-3">✕</button>
                                </form> */}

                                <h3 className="text-center text-xl font-bold text-slate-900">Give Seller Your Offered Price</h3>

                                <form onSubmit={handleBidSubmit} className="mt-6 space-y-4">
                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <label className="form-control">
                                            <div className="label py-1">
                                                <span className="label-text text-xs font-medium text-slate-600">Buyer Name</span>
                                            </div>
                                            <input type="text" name="buyerName"
                                                defaultValue={user?.displayName} readOnly disabled className="input input-bordered w-full text-sm" />
                                        </label>

                                        <label className="form-control">
                                            <div className="label py-1">
                                                <span className="label-text text-xs font-medium text-slate-600">Buyer Email</span>
                                            </div>
                                            <input type="email" name="buyerEmail"
                                                defaultValue={user?.email} readOnly disabled className="input input-bordered w-full text-sm" />
                                        </label>
                                    </div>

                                    <label className="form-control">
                                        <div className="label py-1">
                                            <span className="label-text text-xs font-medium text-slate-600">Buyer Image URL</span>
                                        </div>
                                        <input type="url" name="buyerImage"
                                            defaultValue={user?.photoURL} readOnly disabled className="input input-bordered w-full text-sm" />
                                    </label>

                                    <label className="form-control">
                                        <div className="label py-1">
                                            <span className="label-text text-xs font-medium text-slate-600">Place your Price</span>
                                        </div>
                                        <input type="text" name="bidPrice" required placeholder="e.g. Artisan Roasters" className="input input-bordered w-full text-sm" />
                                    </label>

                                    <label className="form-control">
                                        <div className="label py-1">
                                            <span className="label-text text-xs font-medium text-slate-600">Contact Info</span>
                                        </div>
                                        <input type="text" name="contactInfo"
                                            defaultValue={user?.phoneNumber} className="input input-bordered w-full text-sm" />
                                    </label>

                                    <div className="flex justify-end gap-3 pt-8">
                                        <button type="button" onClick={() => bidModalRef.current?.close()} className="btn btn-outline btn-primary">Cancel</button>
                                        <button type="submit" className="btn btn-primary text-white">Submit Bid</button>
                                    </div>
                                </form>
                            </div>
                        </dialog>
                    </div>
                </div>
            </div>
            {/* bids for this product  */}
            {bids.length > 0 && (
                <div className="mt-10 rounded-2xl border border-base-200 bg-white p-5 shadow-sm sm:p-6">
                    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-300">Only Visible to Owner</p>
                            <h2 className="text-2xl font-bold text-slate-900">
                                Bids For This Products: <span className="text-primary">{bids.length}</span>
                            </h2>
                        </div>
                    </div>

                    <div className="overflow-x-auto rounded-xl border border-base-200">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>SL No</th>
                                    <th>Product</th>
                                    <th>Seller</th>
                                    <th>Bid Price</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    bids.map((bid, index) => (
                                        <Bids key={bid._id} bid={bid} index={index} formatPrice={formatPrice} isSellerView={true} />
                                    ))
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductDetails;