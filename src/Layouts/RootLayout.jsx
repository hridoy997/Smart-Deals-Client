import { Outlet } from 'react-router';
import Navbar from '../Components/Navbar/Navbar';
import Footer from '../Components/Footer/Footer';

const RootLayout = () => {
    return (
        <div className="mx-auto max-w-screen-xl">
            <Navbar />
            <Outlet />
            <Footer />
        </div>
    );
};

export default RootLayout;