import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ServiceList from '../components/ServiceList/ServiceList';
import { fetchServiceRequest } from '../store/slices/serviceSlice';

function HomePage() {
    const dispatch = useDispatch();
    const { items, loading, error } = useSelector((state) => state.services);

    useEffect(() => {
        dispatch(fetchServiceRequest());
    }, [dispatch]);

    const handleRetry = () => {
        dispatch(fetchServiceRequest());
    };

    return (
        <div>
            <ServiceList
                services={items}
                loading={loading}
                error={error}
                onRetry={handleRetry}
            />
        </div>
    );
};

export default HomePage;