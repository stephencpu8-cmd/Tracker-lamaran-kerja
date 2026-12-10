import React from 'react';
import { JalurSquircleLogo } from './icons/IosIcons';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'Terjadi gangguan saat memuat data.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Jalur ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F2F4F8] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-[#101828]/10 text-center">
            <div className="flex justify-center mb-5">
              <JalurSquircleLogo size={56} />
            </div>
            <h1 className="font-display text-xl text-[#101828] mb-2">
              Koneksi terhenti sejenak
            </h1>
            <p className="text-sm text-[#101828]/70 mb-6 leading-relaxed">
              Terjadi kendala saat menyinkronkan data tiket lamaran Anda. Muat ulang halaman untuk mencoba kembali.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full min-h-[44px] px-5 py-3 rounded-xl bg-[#2338E8] text-white font-semibold text-sm hover:bg-[#192BC2] transition-colors cursor-pointer"
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
