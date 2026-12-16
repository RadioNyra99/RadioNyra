import { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: 'Googlebot',
                allow: '/',
                disallow: ['/api/', '/admin/', '/analytics/', '/events/submit/', '/directory/submit/'],
            },
            {
                userAgent: 'Bingbot',
                allow: '/',
                disallow: ['/api/', '/admin/', '/analytics/', '/events/submit/', '/directory/submit/'],
            },
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/api/', '/admin/', '/analytics/', '/events/submit/', '/directory/submit/'],
            },
        ],
        sitemap: 'https://www.radionyra.com/sitemap.xml',
    }
}
