import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { AuthContext } from './AuthContext';
import { auth } from '../Firebase/firebase.init';
import { useEffect, useState } from 'react';

const GoogleProvider = new GoogleAuthProvider();

const AuthProvider = ({children}) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const createUser = (email, password) => {
        setLoading(true); 
        return createUserWithEmailAndPassword(auth, email, password);
    };

    const signInUser = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    };

    const signInWithGoogle = () => {
        setLoading(true);
        return signInWithPopup(auth, GoogleProvider);
    }

    const logOutUser = () => {
        setLoading(true);
        return signOut(auth);
    }

    useEffect( () => {
        const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            console.log("current user : ", currentUser);
            if (currentUser) {
                const loggedUser = { email: currentUser.email };
                fetch(`${import.meta.env.VITE_SERVER_BASE_URL}/getToken`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(loggedUser)
                })
                .then(response => response.json())
                .then(data => {
                    // Handle the token data if needed
                    console.log("after getting token : ", data);
                    const token = data.token;
                    localStorage.setItem('accessToken', token);
                    setLoading(false);
                });
            }
            else {
                localStorage.removeItem('accessToken');
                setLoading(false);
            }
            setLoading(false);
        });
        return () => unSubscribe(); 
    }, []);

    const authInfo = {
        user, loading,
        createUser, 
        signInUser, 
        signInWithGoogle, 
        logOutUser
    };

    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;