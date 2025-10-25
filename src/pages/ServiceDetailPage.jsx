import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import ServiceDetail from '../components/ServiceDetails/ServiceDetail';
import {
    fetchServiceDetailRequest,
    clearCurrentService,
} from '../store/slices/serviceSlice';

function ServiceDetailPage() {
    const dispatch = useDispatch();
    const { id } = useParams();
    const { currentService, loading, error } = useSelector(
        (state) => state.services
    );

    useEffect(() => {
        if (id) {
            dispatch(fetchServiceDetailRequest(id));
        }

        return () => {
            dispatch(clearCurrentService());
        };
    }, [dispatch, id]);

    const handleRetry = () => {
        if (id) {
            dispatch(fetchServiceDetailRequest(id));
        }
    };

    return (
        <div>
            <ServiceDetail
                service={currentService}
                loading={loading}
                error={error}
                onRetry={handleRetry}
            />
        </div>
    );
};

export default ServiceDetailPage;