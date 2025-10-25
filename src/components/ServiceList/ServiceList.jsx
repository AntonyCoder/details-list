import { Link } from 'react-router-dom';
import Loading from '../Loading/Loading';
import Error from '../Error/Error';

function ServiceList({ services, loading, error, onRetry }) {
    if (loading) {
        return <Loading />;
    }

    if (error) {
        return <Error message={error} onRetry={onRetry} />;
    }

    return (
        <div className="service-list">
            <h1>Список услуг</h1>
            {services.length === 0 ? (
                <p>Услуги не найдены</p>
            ) : (
                <ul>
                    {services.map((service) => (
                        <li key={service.id}>
                            <Link to={`/${service.id}/details`}>
                                {service.name} - {service.price} ₽
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default ServiceList;