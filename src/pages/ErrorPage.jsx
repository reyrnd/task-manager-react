import { useRouteError, Link } from "react-router-dom";

const ErrorPage = () => {
    const error = useRouteError();
    return (
        <div className="empty-state">
            <h1>Oops, ada yang salah.</h1>
            <p>{error?.statusText || error?.message}</p>
            <Link to="/tasks">Kembali ke Tasks</Link>
        </div>
    );

}

export default ErrorPage