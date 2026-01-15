
import React from 'react';
import { AlertTriangle, RefreshCcw, Home } from 'lucide-react';
import Button from '../Atoms/Button';
import Card from '../Atoms/Card';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("ErrorBoundary caught an error", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-slate-950 p-4">
                    <Card className="max-w-md w-full text-center p-8 border-t-4 border-t-red-500">
                        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-900/20">
                            <AlertTriangle size={40} />
                        </div>
                        <h1 className="text-2xl font-black text-gray-900 dark:text-white mb-2">Ops! Terjadi Kesalahan</h1>
                        <p className="text-gray-500 mb-8">
                            Aplikasi mengalami kendala teknis yang tidak terduga. Jangan khawatir, data Anda tetap aman.
                        </p>

                        <div className="grid gap-3">
                            <Button
                                onClick={() => window.location.reload()}
                                icon={RefreshCcw}
                                className="w-full"
                            >
                                Refresh Halaman
                            </Button>
                            <Button
                                variant="secondary"
                                onClick={() => window.location.href = '/'}
                                icon={Home}
                                className="w-full"
                            >
                                Kembali ke Beranda
                            </Button>
                        </div>

                    </Card>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
