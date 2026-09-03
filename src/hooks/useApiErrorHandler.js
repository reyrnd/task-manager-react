import { useNavigate } from "react-router-dom";
import { notify } from "@/utils/notify";
import { logout } from "../utils/auth";

export const useApiErrorHandler = () => {
    const navigate = useNavigate();

    const handleApiError = (error, fallbackMessage) => {
        if (error.isAuthError) {
            logout(navigate);
            notify.error('Sesi kamu telah berakhir. Silahkan login kembali.');
        } else {
            notify.error(fallbackMessage);
        }
    }

    return handleApiError;
}