import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../Contexts/AuthContext';
import Bids from '../Bids/Bids';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';

const MyBids = () => {

    const { user } = useContext(AuthContext);
    const email = user?.email;
    const [myBids, setMyBids] = useState([]);
    const axiosSecure = useAxiosSecure();

    // console.log(myBids);


    useEffect(() => {
        if (user && email) {
            // fetch(`${import.meta.env.VITE_SERVER_BASE_URL}/bids?email=${email}`,{
            //     headers: {
            //         authorization: `Bearer ${localStorage.getItem('accessToken')}`
            //     }
            // })
            axiosSecure.get(`/bids?email=${email}`)
                // .then(res => res.json())
                .then(data => setMyBids(data.data))
                .catch(err => console.log(err));
        }
    }, [user, email, axiosSecure]);
    // useEffect(() => {
    //     if (user && email) {
    //         fetch(`${import.meta.env.VITE_SERVER_BASE_URL}/bids?email=${email}`,{
    //             headers: {
    //                 authorization: `Bearer ${user.accessToken}`
    //             }
    //         })
    //             .then(res => res.json())
    //             .then(data => setMyBids(data))
    //             .catch(err => console.log(err));
    //     }
    // }, [user, email]);

    const formatPrice = (v) => {
        if (v === null || v === undefined || v === '') return '';
        const n = Number(v);
        if (Number.isNaN(n)) return v;
        return Number.isInteger(n) ? n.toString() : n.toFixed(2);
    };

    const removeBidHandler = (bidId) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`${import.meta.env.VITE_SERVER_BASE_URL}/bids/${bidId}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(() => {
                        setMyBids(myBids.filter(bid => bid._id !== bidId));
                        Swal.fire({
                            title: "Deleted!",
                            text: "Your bid has been deleted.",
                            icon: "success",
                            timer: 1500,
                        });
                    })
                    .catch(err => {
                        console.error("Error removing bid:", err);
                        Swal.fire({
                            title: "Error!",
                            text: "Failed to delete bid.",
                            icon: "error",
                        });
                    });
            }
        });
    }

    return (
        <div className="mt-10 rounded-2xl bg-white p-5 sm:p-6">
            <div className="mb-5 gap-3">
                <h2 className="text-center text-5xl font-bold text-slate-900">
                    My Bids : <span className="text-primary">{myBids.length}</span>
                </h2>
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
                            myBids.map((bid, index) => (
                                <Bids
                                    key={bid._id}
                                    index={index}
                                    bid={bid}
                                    formatPrice={formatPrice}
                                    isSellerView={false}
                                    onRemoveBid={removeBidHandler}
                                />
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyBids;