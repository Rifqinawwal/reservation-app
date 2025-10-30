{{-- Beri tahu Blade untuk 'memakai' layout buatanmu --}}
@extends('layouts.app')

{{-- Tentukan apa yang akan diisi ke dalam '@yield('content')' --}}
@section('content')

    <div class="py-12">
        <div class="max-w-7xl mx-auto sm:px-6 lg:px-8">
            <div class="bg-green-900 overflow-hidden shadow-sm sm:rounded-lg">
                <div class="p-6 text-gray-900">
                    
                    <h1 class="text-3xl font-bold text-center mb-6">
                        Selamat Datang di Sistem Reservasi Kami! (Versi Kustom)
                    </h1>
                    
                    <p class="text-gray-700 text-center mb-4">
                        Ini adalah halaman yang menggunakan layout buatanmu sendiri.
                    </p>
                    
                </div>
            </div>
        </div>
    </div>

@endsection