"use client"
import Link from 'next/link'
import React, { useState } from 'react'

export default function Navbar() {
    const [dark, setDark] = useState(false);

    React.useEffect(() => {
        if (dark) {
            document.body.classList.add('dark');
        } else {
            document.body.classList.remove('dark');
        }
    }, [dark]);

    return (
        <header className="text-gray-600 body-font bg-white dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300">
            <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
                <a className="flex title-font font-medium items-center text-gray-900 dark:text-gray-100 mb-4 md:mb-0">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-10 h-10 text-white p-2 bg-indigo-500 rounded-full" viewBox="0 0 24 24">
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
                    </svg>
                    <span className="ml-3 text-xl">Tailblocks</span>
                </a>
                <nav className="md:ml-auto flex flex-wrap items-center text-base justify-center">
                    <Link href={'./'} className="mr-5 hover:text-gray-900 dark:hover:text-amber-300">Bosh sahifa </Link>
                    <a className="mr-5 hover:text-gray-900 dark:hover:text-amber-300"></a>
                </nav>

                <Link href="/bag">
                  <button className='border rounded-2xl p-2 bg-blue-600 text-white hover:bg-amber-300 cursor-pointer mr-3'>MY BAG</button>
                </Link>
                <button
                  onClick={() => setDark(!dark)}
                  className="border rounded-2xl p-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-300 cursor-pointer"
                >
                  {dark ? 'Light ' : 'Dark '}
                </button>
            </div>
        </header>
    )
}
