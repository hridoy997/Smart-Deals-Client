import { useEffect, useState } from "react";

const Bids = ({ bid, index, formatPrice, isSellerView = true, onRemoveBid }) => {

    const productsApi = `${import.meta.env.VITE_SERVER_BASE_URL}/products`;

    const [product, setProduct] = useState(null);

    // console.log(product);

    useEffect(() => {
        fetch(`${productsApi}/${bid.product}`)
            .then(res => res.json())
            .then(data => setProduct(data))
    }, [bid, productsApi]);

    return (
        <tr>
            <td>{index + 1}</td>
            <td>
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 overflow-hidden rounded-md">
                        {product?.image ? (
                            <img src={product.image} alt={product?.title || 'Product'} className="w-full h-full object-cover" />
                        ) : (
                            <div className="h-full w-full bg-base-200" />
                        )}
                    </div>
                    <div>
                        <div className="font-medium text-slate-900">{product?.title || 'Product unavailable'}</div>
                        <div className="text-xs text-slate-500">{product ? `$${formatPrice(product.price_min)} - $${formatPrice(product.price_max)}` : 'No price info'}</div>
                    </div>
                </div>
            </td>
            <td>
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10">
                        <img src={bid.buyer_image} alt={bid.buyer_name} className="w-full h-full rounded-full object-cover" />
                    </div>
                    <div>
                        <div className="font-medium text-slate-900">{bid.buyer_name}</div>
                        <div className="text-xs text-slate-500">{bid.buyer_email}</div>
                    </div>
                </div>
            </td>
            <td className="font-semibold text-slate-900">${formatPrice(bid.bid_price)}</td>
            <td>
                <div className="flex flex-wrap gap-2">
                    {isSellerView ? (
                        <>
                            <button type="button" className="btn btn-xs btn-outline btn-success">Accept Offer</button>
                            <button type="button" className="btn btn-xs btn-outline btn-error">Reject Offer</button>
                        </>
                    ) : (
                        <button type="button" className="btn btn-xs btn-outline btn-error" onClick={() => onRemoveBid(bid._id)}>
                            Remove Bid
                        </button>
                    )}
                </div>
            </td>
        </tr>
    );
};

export default Bids;