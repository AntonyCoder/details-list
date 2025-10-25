function Error({ message, onRetry }) {

    return (
        <div className="error">
            <p>Ошибка: {message}</p>
            {onRetry && (
                <button onClick={onRetry}>Повторить попытку</button>
            )}
        </div>
    )
}

export default Error;