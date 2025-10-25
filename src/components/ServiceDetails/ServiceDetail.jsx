import { Link } from 'react-router-dom';
import Loading from '../Loading/Loading';
import Error from '../Error/Error';

function ServiceDetail({ service, loading, error, onRetry }) {
    if (loading) {
        return <Loading />;
    }

    if (error) {
        return <Error message={error} onRetry={onRetry} />;
    }

    if (!service) {
        return <p>Услуга не найдена</p>;
    }

    return (
        <div className="service-detail">
            <Link to="/">← Назад к списку</Link>
            <h1>{service.name}</h1>
            <p className="price">Цена: {service.price} ₽</p>
            <p className="description">{service.content}</p>
        </div>
    );
};

export default ServiceDetail;