import { NavLink } from "react-router";

const Product = ({ product }) => {
    const { title, price_max, price_min, image } = product;

    const formatPrice = (value) => {
        if (value === null || value === undefined || value === '') {
            return '';
        }

        const numberValue = Number(value);
        if (Number.isNaN(numberValue)) {
            return value;
        }

        return Number.isInteger(numberValue)
            ? numberValue.toString()
            : numberValue.toFixed(2);
    };

    return (
        <div className="card overflow-hidden rounded-3xl border border-base-200 bg-base-100 shadow-[0_14px_40px_rgba(15,23,42,0.08)] p-2.5">
            <figure className="bg-base-200">
                <img
                    src={image}
                    alt={title}
                    className="h-64 w-full rounded-2xl object-cover"
                />
            </figure>
            <div className="card-body gap-3 px-4 py-5">
                <h2 className="text-2xl leading-tight font-medium text-slate-900">
                    {title}
                </h2>
                <p className="text-2xl font-semibold text-primary">
                    $ {formatPrice(price_min)} - {formatPrice(price_max)}
                </p>
                <div className="card-actions">
                    <NavLink to={`/productDetails/${product._id}`} className="btn btn-outline btn-primary w-full text-base font-semibold">
                        View Details
                    </NavLink>
                </div>
            </div>
        </div>
    );
};

export default Product;