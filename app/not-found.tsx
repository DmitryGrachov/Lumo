'use client'

import { APP_NAME } from '@/lib/constants'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

const NotFoundPage = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <Image
                src="/images/logo.svg"
                alt={`${APP_NAME} logo`}
                width={48}
                height={48}
                priority={true}
            />
            <div className="p-6 w-1/3 rounded-lg shadow-md text-center">
                <h1 className="text-3xl font-bold mb-4">Страница не найдена</h1>
                <p className="text-destructive">
                    Не можем найти запрашиваемую страницу
                </p>
                <Button
                    value="outline"
                    className="mt-4 ml-2"
                    onClick={() => (window.location.href = '/')}
                >
                    Вернуться на главную
                </Button>
            </div>
        </div>
    )
}

export default NotFoundPage
