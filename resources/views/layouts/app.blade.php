<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>{{ config('app.name', 'Laravel') }}</title>

    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>

<body class="font-sans antialiased bg-gray-100">
    
    {{-- Nanti navigasi buatanmu bisa ditaruh di sini --}}
    <nav class="bg-white shadow-md">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between h-16">
                
                <div class="flex">
                    <div class="flex-shrink-0 flex items-center">
                        <p class="font-bold">Logo Reservasi</p>
                    </div>
                </div>

                <div class="hidden sm:flex sm:items-center sm:space-x-8">
                    {{-- 
                        - 'hidden' = Sembunyi di HP
                        - 'sm:flex' = Tampil di layar ukuran 'small' ke atas
                        - 'sm:space-x-8' = Memberi jarak antar link
                    --}}
                    
                    {{-- Link Aktif (Home) --}}
                    <a href="#" 
                    class="inline-flex items-center px-1 pt-1 border-b-2 border-indigo-400 text-sm font-medium leading-5 text-gray-900 focus:outline-none focus:border-indigo-700 transition">
                        Home
                    </a>

                    {{-- Link Lainnya (Contoh) --}}
                    <a href="#" 
                    class="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium leading-5 text-gray-500 hover:text-gray-700 hover:border-gray-300 focus:outline-none focus:text-gray-700 focus:border-gray-300 transition">
                        Layanan
                    </a>
                    
                    <a href="#" 
                    class="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium leading-5 text-gray-500 hover:text-gray-700 hover:border-gray-300 focus:outline-none focus:text-gray-700 focus:border-gray-300 transition">
                        Tentang Kami
                    </a>
                </div>

                <div class="flex items-center">
                    <a href="{{ route('login') }}" class="text-sm text-gray-700 underline">Log in</a>
                    <a href="{{ route('register') }}" class="ml-4 text-sm text-gray-700 underline">Register</a>
                </div>

            </div>
        </div>
    </nav>


    <main>
        {{-- @yield('content') adalah 'slot' kosong 
             di mana isi dari halaman lain akan dimasukkan --}}
        @yield('content')
    </main>
    
</body>
</html>